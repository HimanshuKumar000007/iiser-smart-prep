import { useState } from 'react';
import {
  Calculator,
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
import { VectorResolutionWidget } from './VectorResolutionWidget';

interface VectorResolutionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function VectorResolutionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: VectorResolutionDetailedReadProps) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);
  const [show3DExtension, setShow3DExtension] = useState(false);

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
              Module 04 • Orthogonal Decomposition
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.5 • 18 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Resolution of Vectors in a Plane
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Understand how any planar vector can be split into mutually perpendicular rectangular components. Master horizontal and vertical projections, rotated coordinate frames on inclined planes, 4-quadrant atan2 trigonometry, and 3D direction cosines.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & DECOMPOSITION ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Physical Principle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Break a Vector into Components?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          When pulling a roller suitcase with a handle tilted at 45°, part of your effort lifts the suitcase vertically (reducing contact friction), while the remaining part accelerates it forward horizontally. 
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          <strong>Resolution of a vector</strong> is the process of replacing a single vector by two or more component vectors along chosen directions such that their combined vector sum equals the original vector. When these directions are mutually perpendicular, they are called <strong>rectangular (or orthogonal) components</strong>.
        </p>
      </section>

      {/* ── SECTION 02: 2D CARTESIAN RESOLUTION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • 2D Cartesian Resolution Formulations
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Splitting Along the X and Y Coordinate Axes
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Let vector <span className="font-mono text-cyan-300">A</span> have magnitude <span className="font-mono text-amber-300">A</span> and make an angle <span className="font-mono">θ</span> with the positive x-axis. Using orthogonal unit vectors <span className="font-mono">î</span> (along +x) and <span className="font-mono">ĵ</span> (along +y):
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 text-center my-3">
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{A} = A_x\\hat{i} + A_y\\hat{j}', true) }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">Forward Projections (Angle θ from +X)</span>
            <div className="p-3 rounded-lg bg-[#040611] space-y-1.5 text-xs text-white font-mono">
              <div dangerouslySetInnerHTML={{ __html: renderMath('A_x = A \\cos\\theta \\quad (\\text{Horizontal Component})') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('A_y = A \\sin\\theta \\quad (\\text{Vertical Component})') }} />
            </div>
            <p className="text-[11.5px] text-white/60">
              The side <em>adjacent</em> to the angle receives the cosine factor; the side <em>opposite</em> receives the sine factor.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <span className="text-xs font-mono font-bold text-cyan-300 uppercase">Reconstructing Magnitude and Angle</span>
            <div className="p-3 rounded-lg bg-[#040611] space-y-1.5 text-xs text-white font-mono">
              <div dangerouslySetInnerHTML={{ __html: renderMath('A = |\\vec{A}| = \\sqrt{A_x^2 + A_y^2} \\ge 0') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\theta = \\operatorname{atan2}(A_y, A_x)') }} />
            </div>
            <p className="text-[11.5px] text-white/60">
              Magnitude is always non-negative. Using <span className="font-mono">atan2(y, x)</span> correctly places the angle into the true quadrant (I, II, III, or IV).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ROTATED COORDINATE FRAMES (INCLINED PLANES) ──────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Rotated Coordinate Frames (Inclined Planes)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Aligning Coordinates with the Motion
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Components do not have to be horizontal and vertical. In Physics, coordinate axes are chosen to simplify equations. On an inclined plane with inclination angle <span className="font-mono">θ</span>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 text-xs sm:text-sm text-white/80 font-heading">
              <span className="text-cyan-300 font-bold block font-mono">Parallel to the Incline (x\')</span>
              <p>
                Points along the surface. The component of weight pulling the mass downhill is:
              </p>
              <div className="p-2 rounded-lg bg-[#040611] text-center text-cyan-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('W_\\parallel = mg\\sin\\theta') }} />
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-white/80 font-heading">
              <span className="text-amber-300 font-bold block font-mono">Perpendicular to Incline (y\')</span>
              <p>
                Presses directly into the surface, balanced by normal reaction <span className="font-mono">N</span>:
              </p>
              <div className="p-2 rounded-lg bg-[#040611] text-center text-amber-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('W_\\perp = mg\\cos\\theta') }} />
            </div>
          </div>
          <p className="text-[12px] text-white/60 pt-1">
            ⚠️ Notice that here the angle with the normal is <span className="font-mono">θ</span>, so <span className="font-mono">cos θ</span> goes with the perpendicular component, and <span className="font-mono">sin θ</span> with the parallel component!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: 4-QUADRANT ATAN2 RESOLUTION ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • 4-Quadrant Angle Determination (atan2)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Avoiding the arctan Quadrant Ambiguity
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          The simple ratio <span className="font-mono">tan θ = A_y / A_x</span> loses sign information: for example, <span className="font-mono">(+3)/(+4) = 0.75</span> and <span className="font-mono">(-3)/(-4) = 0.75</span>. A calculator returning <span className="font-mono">arctan(0.75) = 36.9°</span> gives the wrong quadrant for a vector in Quadrant III!
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-xs font-mono font-bold text-emerald-400">Quadrant I</span>
            <p className="text-[11px] text-white/70 font-mono">Ax &gt; 0, Ay &gt; 0</p>
            <p className="text-[12px] text-white font-mono">θ = arctan(Ay/Ax)</p>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400">Quadrant II</span>
            <p className="text-[11px] text-white/70 font-mono">Ax &lt; 0, Ay &gt; 0</p>
            <p className="text-[12px] text-white font-mono">θ = 180° - α</p>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400">Quadrant III</span>
            <p className="text-[11px] text-white/70 font-mono">Ax &lt; 0, Ay &lt; 0</p>
            <p className="text-[12px] text-white font-mono">θ = 180° + α</p>
          </div>
          <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-xs font-mono font-bold text-rose-400">Quadrant IV</span>
            <p className="text-[11px] text-white/70 font-mono">Ax &gt; 0, Ay &lt; 0</p>
            <p className="text-[12px] text-white font-mono">θ = 360° - α</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE RESOLUTION LAB ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Vector Resolution Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dynamic Component Projection Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Drag the vector around the unit circle to adjust magnitude and angle. Observe how the horizontal projection (<span className="font-mono text-cyan-300">A_x</span>) and vertical projection (<span className="font-mono text-amber-300">A_y</span>) contract, expand, and flip signs in real time.
        </p>
        <VectorResolutionWidget />
      </section>

      {/* ── SECTION 06: ADVANCED EXTENSION (3D DIRECTION COSINES) ────────── */}
      <section className="space-y-4">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-indigo-500/20 shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                <Compass className="w-4 h-4" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white font-heading">
                Advanced Reference • Extension to Three Dimensions & Direction Cosines
              </h3>
            </div>
            <button
              onClick={() => setShow3DExtension(!show3DExtension)}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 px-3 py-1 rounded-lg bg-white/5 border border-white/10 cursor-pointer"
            >
              {show3DExtension ? 'Hide Section' : 'Expand Section'}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
            In 3D space, any vector is resolved along three mutually orthogonal axes: <span className="font-mono text-amber-300">A = A_xî + A_yĵ + A_zk</span>, with magnitude <span className="font-mono">A = \sqrt{'{'}A_x^2 + A_y^2 + A_z^2{'}'}</span>.
          </p>

          {show3DExtension && (
            <div className="space-y-3 pt-2 text-xs sm:text-sm text-white/80 font-heading border-t border-white/5">
              <p>
                If <span className="font-mono">α, β, γ</span> are the angles that <span className="font-mono">A</span> makes with the positive x, y, and z axes respectively, the <strong>direction cosines</strong> are:
              </p>
              <div className="p-3 rounded-xl bg-[#040611] text-center text-indigo-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\cos\\alpha = \\frac{A_x}{A}, \\quad \\cos\\beta = \\frac{A_y}{A}, \\quad \\cos\\gamma = \\frac{A_z}{A}', true) }} />
              <p>
                Squaring and summing the direction cosines yields the universal spatial identity:
              </p>
              <div className="p-3 rounded-xl bg-[#040611] text-center text-amber-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\iff \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2', true) }} />
            </div>
          )}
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
                  Example 4.1 • Cartesian Resolution & 4-Quadrant Angle
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding Components and Reconstructing Angle in Quadrant II
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A velocity vector has magnitude <span className="font-mono text-cyan-300">v = 20.0 m/s</span> and is directed at an angle of <span className="font-mono text-amber-300">150.0°</span> with the positive x-axis. Find its horizontal and vertical components, and verify its magnitude.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Horizontal Component</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_x = v\\cos(150^\°) = 20.0 \\times \\left(-\\frac{\\sqrt{3}}{2}\\right) = -10\\sqrt{3} \\approx -17.32\\text{ m/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Vertical Component</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_y = v\\sin(150^\°) = 20.0 \\times \\left(\\frac{1}{2}\\right) = +10.00\\text{ m/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Verification of Magnitude and Quadrant</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{v}| = \\sqrt{(-17.32)^2 + (10.00)^2} = \\sqrt{300 + 100} = \\sqrt{400} = 20.0\\text{ m/s}', true) }} />
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: v = (-17.32 î + 10.00 ĵ) m/s. The negative x and positive y components confirm location in Quadrant II.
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
                  Example 4.2 • Incline Mechanics Benchmark
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Resolving Weight on a 30° Inclined Ramp
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass <span className="font-mono text-cyan-300">m = 5.0 kg</span> rests on a smooth frictionless incline tilted at <span className="font-mono text-amber-300">θ = 30.0°</span> above horizontal. Taking <span className="font-mono">g = 9.80 m/s²</span>, resolve the weight vector along and perpendicular to the incline.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Calculate Total Weight Magnitude</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('W = mg = 5.0\\text{ kg} \\times 9.80\\text{ m/s}^2 = 49.0\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Component Parallel to Incline (Downhill Driving Force)</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('W_\\parallel = mg\\sin(30^\°) = 49.0 \\times 0.50 = 24.5\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Component Perpendicular to Incline (Surface Pressure)</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('W_\\perp = mg\\cos(30^\°) = 49.0 \\times \\frac{\\sqrt{3}}{2} \\approx 49.0 \\times 0.8660 = 42.44\\text{ N}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Downhill force is 24.5 N; normal force balancing the surface is 42.4 N.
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
                  Example 4.3 • 3D Direction Cosine Calculation
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding Angles Made with Coordinate Axes in Space
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A force vector is given by <span className="font-mono text-cyan-300">F = (2î + 3ĵ + 6k) N</span>. Find its magnitude and the angles it makes with the x, y, and z axes.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Calculate 3D Magnitude</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{F}| = \\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7\\text{ N}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Direction Cosines and Angles</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\cos\\alpha = \\frac{2}{7} \\approx 0.2857 \\implies \\alpha = \\arccos(0.2857) \\approx 73.4^\°', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\cos\\beta = \\frac{3}{7} \\approx 0.4286 \\implies \\beta = \\arccos(0.4286) \\approx 64.6^\°', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\cos\\gamma = \\frac{6}{7} \\approx 0.8571 \\implies \\gamma = \\arccos(0.8571) \\approx 31.0^\°', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Check: (2/7)² + (3/7)² + (6/7)² = (4 + 9 + 36) / 49 = 49 / 49 = 1.0 (Exact).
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
              Section 08 • Common Traps in Vector Resolution
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Horizontal is always cos θ, vertical is always sin θ."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                This holds ONLY when <span className="font-mono">θ</span> is measured from the horizontal axis. If <span className="font-mono">θ</span> is given with respect to the vertical (as in pendulum problems or inclined planes), the vertical component becomes <span className="font-mono">Acos θ</span> and the horizontal becomes <span className="font-mono">Asin θ</span>. Always pair <span className="font-mono">cos</span> with the adjacent side.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Using θ = arctan(Ay/Ax) without checking sign."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                If <span className="font-mono">Ax = -3, Ay = -4</span>, <span className="font-mono">arctan(-4/-3) = 53°</span>, which is in Quadrant I! The true vector lies in Quadrant III at <span className="font-mono">180° + 53° = 233°</span>. Always use signs to place the angle correctly.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 04 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Orthogonal 2D Form:</strong> <span className="font-mono text-amber-300">A = A_xî + A_yĵ</span>, where <span className="font-mono">A_x = Acos θ, A_y = Asin θ</span> for angle <span className="font-mono">θ</span> from +x.
            </p>
            <p>
              • <strong>Magnitude:</strong> <span className="font-mono text-cyan-300">A = √(A_x² + A_y²) ≥ 0</span> (non-negative).
            </p>
            <p>
              • <strong>Incline Decomposition:</strong> <span className="font-mono text-amber-300">W_\parallel = mgsin θ</span> (parallel downhill) and <span className="font-mono text-emerald-300">W_\perp = mgcos θ</span> (pressing normally into the ramp).
            </p>
            <p>
              • <strong>3D Direction Cosines:</strong> <span className="font-mono text-rose-300">cos^2α + cos^2β + cos^2γ = 1</span>.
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
                    ? 'Module 04 progress saved. Proceed to Analytical Vector Addition.'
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
                <span>Previous: Module 03 • Graphical Addition</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 05 • Analytical Addition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
