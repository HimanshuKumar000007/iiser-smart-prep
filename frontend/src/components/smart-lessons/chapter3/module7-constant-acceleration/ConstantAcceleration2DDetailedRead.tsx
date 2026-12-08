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
import { ConstantAcceleration2DWidget } from './ConstantAcceleration2DWidget';

interface ConstantAcceleration2DDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ConstantAcceleration2DDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: ConstantAcceleration2DDetailedReadProps) {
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
              Module 07 • 2D Kinematics with Uniform Acceleration
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.8 • 18 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Motion in a Plane with Constant Acceleration
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Master the profound Principle of Independence of Perpendicular Motions. Learn how two-dimensional acceleration problems decouple into two simultaneous, completely independent 1D kinematic equations linked solely by the common scalar parameter of time.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & ORTHOGONAL INDEPENDENCE ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Superposition Principle
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Magic of Decoupled Orthogonal Coordinates
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          If a hunter shoots an arrow horizontally from a cliff at the exact same millisecond that another arrow is dropped from rest, which arrow strikes the level ground first?
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Counter-intuitively, <strong>both hit the ground at the exact same instant</strong>! Why? Because gravity acts strictly downward along the vertical axis, exerting zero acceleration in the horizontal direction. The horizontal forward velocity of the shot arrow has absolutely zero influence on its vertical fall.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
          <span className="text-amber-300 font-bold block font-heading">
            ⭐ The Principle of Independence of Perpendicular Motions
          </span>
          <p className="text-white/80 leading-relaxed font-heading text-xs sm:text-sm">
            Any two-dimensional motion with constant acceleration can be analyzed as <strong>two completely independent, simultaneous one-dimensional motions</strong> taking place along two mutually perpendicular axes (x and y). Motion along x has zero influence on y, and vice versa.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: 2D VECTOR KINEMATIC EQUATIONS ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Master Vector Kinematic Equations
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Derivation from Constant Acceleration a
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Let a particle have constant acceleration vector <span className="font-mono text-amber-300">a = a_xî + a_yĵ</span>, initial velocity <span className="font-mono text-cyan-300">v_0 = v_0xî + v_0yĵ</span>, and initial position <span className="font-mono text-emerald-300">r_0 = x_0î + y_0ĵ</span>. Integrating over time <span className="font-mono">t</span> yields:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-300 uppercase">1. Velocity Vector Equation</span>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}(t) = \\vec{v}_0 + \\vec{a}t') }} />
            <div className="p-2.5 rounded-lg bg-white/[0.02] space-y-1 text-xs text-white/70 font-mono">
              <p>v_x(t) = v_0x + a_x t</p>
              <p>v_y(t) = v_0y + a_y t</p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">2. Position Vector Equation</span>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2}\\vec{a}t^2') }} />
            <div className="p-2.5 rounded-lg bg-white/[0.02] space-y-1 text-xs text-white/70 font-mono">
              <p>x(t) = x_0 + v_0x t + ½ a_x t^2</p>
              <p>y(t) = y_0 + v_0y t + ½ a_y t^2</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: THE TIME LINKAGE MATRIX ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Time Linkage Matrix
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How Time Connects the Decoupled Dimensions
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Because the coordinates decouple completely, the canonical strategy for solving any 2D constant acceleration problem is:
        </p>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs border border-white/10 rounded-xl overflow-hidden font-heading">
            <thead className="bg-white/5 text-white/60 font-mono uppercase text-[10px]">
              <tr>
                <th className="p-3 border-b border-white/10">Kinematic Variable</th>
                <th className="p-3 border-b border-white/10">X-Axis Motion (1D)</th>
                <th className="p-3 border-b border-white/10">Y-Axis Motion (1D)</th>
                <th className="p-3 border-b border-white/10">2D Vector Synthesis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-bold text-amber-300">Acceleration</td>
                <td className="p-3 font-mono">a_x = const</td>
                <td className="p-3 font-mono">a_y = const</td>
                <td className="p-3 font-mono text-cyan-300">a = a_xî + a_yĵ</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300">Initial Velocity</td>
                <td className="p-3 font-mono">v_0x</td>
                <td className="p-3 font-mono">v_0y</td>
                <td className="p-3 font-mono text-cyan-300">v_0 = v_0xî + v_0yĵ</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300">Velocity at Time t</td>
                <td className="p-3 font-mono">v_x = v_0x + a_x t</td>
                <td className="p-3 font-mono">v_y = v_0y + a_y t</td>
                <td className="p-3 font-mono text-cyan-300">v = √(v_x² + v_y²)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300">Displacement at Time t</td>
                <td className="p-3 font-mono">Δx = v_0xt + ½a_x t^2</td>
                <td className="p-3 font-mono">Δy = v_0yt + ½a_y t^2</td>
                <td className="p-3 font-mono text-cyan-300">Δr = √(Δx² + Δy²)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs space-y-1">
          <span className="text-cyan-300 font-bold block font-mono">The Universal Solving Heuristic:</span>
          <p className="text-white/80 leading-relaxed font-heading">
            Solve along whichever axis provides enough boundary conditions to determine the scalar elapsed time <span className="font-mono text-amber-300">t</span>. Then substitute that value of <span className="font-mono text-amber-300">t</span> into the other coordinate equation to find the unknown position or velocity component!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: CONSTANT VS VARIABLE ACCELERATION ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Critical Boundary Condition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          When Are These Equations Valid?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          These kinematic formulas are valid <strong>only when the acceleration vector is strictly constant in both magnitude and spatial direction</strong> throughout the time interval of interest.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          If acceleration depends on velocity (such as quadratic aerodynamic drag <span className="font-mono">F_{'{'}drag{'}'} ∝ -v^2v</span>) or on position (such as planetary gravitation <span className="font-mono">F ∝ -1/r^2r</span>), the motion equations couple non-linearly and cannot be integrated by simple algebra. Calculus integration or numerical methods are required.
        </p>
      </section>

      {/* ── SECTION 05: INTERACTIVE 2D CONSTANT ACCELERATION LAB ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Constant Acceleration Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Simulating Orthogonal Coupling in Real Time
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Adjust the initial velocity components <span className="font-mono">(v_0x, v_0y)</span> and acceleration components <span className="font-mono">(a_x, a_y)</span>. Notice how the resulting path forms a parabola whose symmetry axis aligns along the net acceleration vector <span className="font-mono">a</span>.
        </p>
        <ConstantAcceleration2DWidget />
      </section>

      {/* ── SECTION 06: REAL-WORLD APPLICATIONS ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Physical Scenarios & Applications
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Where Constant 2D Acceleration Manifests in Nature
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <span className="text-amber-400 font-bold block font-mono">1. Electron Beam in Cathode Ray Tubes (CRT)</span>
            <p className="text-white/70 leading-relaxed font-heading">
              An electron enters a uniform electric field between deflection plates with horizontal velocity <span className="font-mono">v_x = const</span>. The constant vertical electric force creates <span className="font-mono">a_y = eE/m = const</span>, tracing an exact parabolic trajectory that steers the beam onto the display screen.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <span className="text-cyan-400 font-bold block font-mono">2. Terrestrial Projectile Free Fall</span>
            <p className="text-white/70 leading-relaxed font-heading">
              A kicked ball experiences zero horizontal acceleration (<span className="font-mono">a_x = 0</span>) and constant downward gravitational acceleration (<span className="font-mono">a_y = -g = -9.80 m/s²</span>). It is the prime exemplar of 2D decoupled motion.
            </p>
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
                  Example 7.1 • NCERT Benchmark / Classic IAT Question
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Solving Time Along One Axis to Determine the Other Coordinate
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A particle starts from the origin at <span className="font-mono">t = 0</span> with an initial velocity <span className="font-mono text-cyan-300">v₀ = 5.0î m/s</span> and moves in the xy-plane under a constant acceleration <span className="font-mono text-amber-300">a = (3.0î + 2.0ĵ) m/s²</span>. (a) At what instant is the x-coordinate of the particle 84 m? (b) What is the y-coordinate of the particle at that instant? (c) What is the speed of the particle at that instant?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Solve Along the x-Direction for Time t</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('x(t) = v_{0x}t + \\frac{1}{2}a_x t^2 \\implies 84 = 5.0 t + \\frac{1}{2}(3.0)t^2', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('1.5 t^2 + 5.0 t - 84 = 0 \\implies 3 t^2 + 10 t - 168 = 0', true) }} />
                  <p>Solving the quadratic equation:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('t = \\frac{-10 \\pm \\sqrt{10^2 - 4(3)(-168)}}{2(3)} = \\frac{-10 \\pm \\sqrt{100 + 2016}}{6} = \\frac{-10 \\pm 46}{6}', true) }} />
                  <p>Rejecting the unphysical negative root (<span className="font-mono">t &lt; 0</span>):</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('t = \\frac{36}{6} = 6.0\ s', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Evaluate the y-Coordinate at t = 6.0 s</span>
                  <p>Since <span className="font-mono">v₀y = 0</span> and <span className="font-mono">a_y = 2.0 m/s²</span>:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('y(6.0) = v_{0y}t + \\frac{1}{2}a_y t^2 = 0 + \\frac{1}{2}(2.0)(6.0)^2 = 36.0\ m', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate Instantaneous Speed at t = 6.0 s</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_x = v_{0x} + a_x t = 5.0 + 3.0(6.0) = 23.0\ m/s', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_y = v_{0y} + a_y t = 0 + 2.0(6.0) = 12.0\ m/s', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{23.0^2 + 12.0^2} = \\sqrt{529 + 144} = \\sqrt{673} \\approx 25.94\ m/s', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: At t = 6.0 s, the particle is at (84.0 m, 36.0 m) with a speed of approximately 25.9 m/s.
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
                  Example 7.2 • Deflection of Charged Particle in Electric Field
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Uniform Transverse Acceleration across Deflection Plates
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A proton enters horizontally into the region between two parallel plates of length <span className="font-mono text-cyan-300">L = 10.0 cm</span> with speed <span className="font-mono text-amber-300">v₀ = 2.0 × 10⁵ m/s</span>. Inside the plates, a vertical electric field produces a constant downward acceleration <span className="font-mono">a_y = 4.0 × 10¹¹ m/s²</span> (while <span className="font-mono">a_x = 0</span>). Find the vertical deflection <span className="font-mono">y</span> of the proton as it emerges from the plates.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Transit Time Through Plates</span>
                  <p>Because <span className="font-mono">a_x = 0</span>, the horizontal velocity remains strictly constant:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('t = \\frac{L}{v_0} = \\frac{0.10\ m}{2.0 \\times 10^5\ m/s} = 5.0 \\times 10^{-7}\ s', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Calculate Vertical Deflection</span>
                  <p>Initial vertical velocity is zero (<span className="font-mono">v_0y = 0</span>):</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('y = \\frac{1}{2}a_y t^2 = \\frac{1}{2}(4.0 \\times 10^{11})(5.0 \\times 10^{-7})^2 = 2.0 \\times 10^{11} \\times 25.0 \\times 10^{-14} = 0.050\ m = 5.0\ cm', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The proton emerges deflected downward by 5.0 cm. Notice how the horizontal transit time governed the vertical deflection!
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
                  Example 7.3 • Crosswind Drone Acceleration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Simultaneous Acceleration Along Both Coordinate Axes
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A survey drone takes off from origin with initial velocity <span className="font-mono text-cyan-300">v₀ = (4î + 2ĵ) m/s</span>. Its thrusters and wind generate a constant acceleration <span className="font-mono text-amber-300">a = (1.5î - 0.5ĵ) m/s²</span>. Find the drone's position vector and displacement after <span className="font-mono">t = 8.0 s</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute X-Displacement</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('x(8) = v_{0x}t + \\frac{1}{2}a_x t^2 = 4(8) + \\frac{1}{2}(1.5)(8)^2 = 32 + 48 = 80\ m', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Y-Displacement</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('y(8) = v_{0y}t + \\frac{1}{2}a_y t^2 = 2(8) + \\frac{1}{2}(-0.5)(8)^2 = 16 - 16 = 0\ m', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Synthesize Net Position Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}(8) = 80\\hat{i} + 0\\hat{j}\ m = 80\\hat{i}\ m', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: At t = 8.0 s, the drone has crossed back over the x-axis, located at (80 m, 0 m).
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
              Section 08 • Common Traps in 2D Constant Acceleration
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Mixing x and y quantities in 1D scalar formulas."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Never write <span className="font-mono">v^2 = u^2 + 2as</span> with cross components (like <span className="font-mono">v_x</span> with <span className="font-mono">a_y</span>). The scalar equations apply strictly within the same coordinate axis: <span className="font-mono">v_x^2 = v_0x^2 + 2a_x Δx</span> and <span className="font-mono">v_y^2 = v_0y^2 + 2a_y Δy</span>.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Assuming motion is straight if acceleration is constant."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                A constant acceleration produces straight-line motion ONLY if <span className="font-mono">v_0</span> is parallel or antiparallel to <span className="font-mono">a</span> (or if <span className="font-mono">v_0 = 0</span>). If <span className="font-mono">v_0</span> makes any non-zero angle with <span className="font-mono">a</span>, the trajectory is strictly a <strong>parabola</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 07 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Orthogonal Independence:</strong> 2D motion with constant <span className="font-mono">a</span> decouples into independent 1D motions along x and y.
            </p>
            <p>
              • <strong>Velocity:</strong> <span className="font-mono text-cyan-300">v(t) = (v_0x + a_x t)î + (v_0y + a_y t)ĵ</span>.
            </p>
            <p>
              • <strong>Position:</strong> <span className="font-mono text-amber-300">r(t) = ≤ft(x_0 + v_0xt + ½a_x t^2\right)î + ≤ft(y_0 + v_0yt + ½a_y t^2\right)ĵ</span>.
            </p>
            <p>
              • <strong>Common Parameter:</strong> Elapsed time <span className="font-mono text-emerald-400">t</span> is the sole scalar connecting the two spatial dimensions.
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
                    ? 'Module 07 progress saved. Proceed to Projectile Motion.'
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
                <span>Previous: Module 06 • Motion in a Plane</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 08 • Projectile Motion</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
