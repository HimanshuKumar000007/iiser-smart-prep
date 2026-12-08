import { useState } from 'react';
import {
  Activity,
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
  Compass,
  Layers
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { PlaneTrajectoryWidget } from './PlaneTrajectoryWidget';

interface PlaneMotionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function PlaneMotionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: PlaneMotionDetailedReadProps) {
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
              Module 06 • General Planar Kinematics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.7 • 20 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Motion in a Plane — General Kinematics
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Explore 2D curved trajectories, parametric position vectors, velocity tangency conditions, and the orthogonal decomposition of acceleration into tangential and normal curvature components.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & 2D PARAMETRIC DESCRIPTION ────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Parametric Trajectory
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Describing Arbitrary Paths in Two Dimensions
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          When an aircraft maneuvers, a bird soars, or a satellite orbits, the object does not stay on a single 1D axis. Its position coordinates change continuously with time: <span className="font-mono text-amber-300">x = x(t)</span> and <span className="font-mono text-cyan-300">y = y(t)</span>.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          The instantaneous spatial position of the particle at time <span className="font-mono">t</span> is defined by the <strong>parametric position vector</strong>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center my-3">
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}', true) }} />
        </div>
      </section>

      {/* ── SECTION 02: VELOCITY TANGENCY & STATIONARY POINTS ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Instantaneous Velocity & Path Tangency
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Tangent Vector along the Trajectory
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          The instantaneous velocity vector is the time derivative of the position vector:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 text-center my-3">
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\vec{r}}{\\Delta t} = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt}\\hat{i} + \\frac{dy}{dt}\\hat{j} = v_x\\hat{i} + v_y\\hat{j}', true) }} />
        </div>

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs sm:text-sm space-y-2">
          <span className="text-amber-300 font-bold block font-heading">
            ⭐ Crucial Qualification: Tangency and Stationary Points
          </span>
          <p className="text-white/80 leading-relaxed font-heading">
            The velocity vector <span className="font-mono text-cyan-300">v(t)</span> is directed tangent to the path <strong>only when v(t) ≠ 0</strong>. If a particle momentarily stops at a turnaround point or instantaneous stationary cusp (<span className="font-mono text-rose-300">v = 0</span>), the speed is zero and the direction of velocity is <strong>strictly undefined</strong>. Instantaneous speed is the scalar magnitude: <span className="font-mono text-amber-300">v = |v| = √(v_x² + v_y²) ≥ 0</span>.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: 2D ACCELERATION DECOMPOSITION (TANGENTIAL & NORMAL) ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Acceleration Decomposition (Tangential & Normal)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Acceleration Does NOT Have to Be Tangent
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Unlike velocity, the acceleration vector <span className="font-mono text-amber-300">a = \frac{'{'}dv{'}'}{'{'}dt{'}'}</span> generally points <strong>away from the tangent line</strong> towards the concave side of the trajectory curve. It resolves into two natural geometric components:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-300 uppercase">1. Tangential Acceleration (a_t)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">Speed Modifier</span>
            </div>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs text-amber-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('a_t = \\frac{dv}{dt} = \\frac{d}{dt}|\\vec{v}|') }} />
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Measures the rate of change of <em>speed</em> (magnitude). If speed is increasing, <span className="font-mono">a_t &gt; 0</span> (points along <span className="font-mono">v</span>); if braking, <span className="font-mono">a_t &lt; 0</span>.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase">2. Normal Acceleration (a_n)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300">Direction Modifier</span>
            </div>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs text-cyan-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('a_n = \\frac{v^2}{\ρ}') }} />
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Measures the rate of change of <em>direction</em>. Points perpendicular to velocity towards the center of curvature (where <span className="font-mono">ρ</span> is the local radius of curvature).
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2 text-xs sm:text-sm text-white/80 font-heading">
          <p>
            The total acceleration magnitude is the Pythagorean sum: <span className="font-mono text-emerald-400">a = \sqrt{'{'}a_t^2 + a_n^2{'}'}</span>.
          </p>
          <p className="text-amber-200">
            💡 <strong>Deep Concept Check:</strong> Acceleration is strictly tangent to the path when <span className="font-mono">a_n = 0</span>. This occurs in rectilinear (straight-line) motion, but ALSO at <strong>inflection points</strong> on a curved path where the trajectory changes curvature (<span className="font-mono">ρ → ∞</span>).
          </p>
        </div>
      </section>

      {/* ── SECTION 04: CALCULATING TRAJECTORY EQUATION y = f(x) ──────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Eliminating Time: The Trajectory Equation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Converting Parametric Form into Cartesian Geometry
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          To find the geometric curve carved through space by the particle, we eliminate the parameter <span className="font-mono text-amber-300">time t</span> between <span className="font-mono">x(t)</span> and <span className="font-mono">y(t)</span>. The resulting equation <span className="font-mono text-cyan-300">y = f(x)</span> defines the <strong>path (or trajectory) curve</strong>.
        </p>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          The slope of the trajectory curve at any coordinate <span className="font-mono">(x, y)</span> equals the ratio of the velocity components:
        </p>

        <div className="p-4 sm:p-5 rounded-xl bg-[#080C1F] border border-white/10 text-center my-2 font-mono text-xs sm:text-sm">
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{v_y}{v_x} = \\tan\\theta', true) }} />
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE 2D TRAJECTORY LAB ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Planar Trajectory Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Visualizing Velocity Tangency and Acceleration Curvature
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Simulate a particle moving along a planar trajectory. Watch how the green velocity vector remains tangent to the curve, while the red acceleration vector splits into tangential and normal components pointing toward the center of curvature.
        </p>
        <PlaneTrajectoryWidget />
      </section>

      {/* ── SECTION 06: PHYSICAL SCENARIOS & INFLECTION GEOMETRY ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Real-World Curvature Scenarios
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Turning Vehicles, Rollercoasters, and Projectiles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-amber-400 font-bold block font-mono">Highway Curve</span>
            <p className="text-white/70 leading-relaxed font-heading">
              A car rounding a circular exit ramp at steady 60 km/h has <span className="font-mono">a_t = 0</span>, but experiences normal acceleration <span className="font-mono">a_n = v^2 / R</span> supplied by road friction and banking.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-cyan-400 font-bold block font-mono">Inflection Transition</span>
            <p className="text-white/70 leading-relaxed font-heading">
              When a bobsled switches from a left curve to a right curve (S-bend), it crosses an inflection point where curvature vanishes (<span className="font-mono">a_n = 0</span>). Here, acceleration is momentarily purely tangential!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-emerald-400 font-bold block font-mono">Parabolic Projectile</span>
            <p className="text-white/70 leading-relaxed font-heading">
              A stone in free fall has constant downward acceleration <span className="font-mono">g</span>. At the peak, <span className="font-mono">v</span> is horizontal, making <span className="font-mono">g</span> purely normal (<span className="font-mono">a_n = g, a_t = 0</span>).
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
                  Example 6.1 • Parametric Differentiation in 2D
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Finding Velocity and Acceleration Vectors from Position Functions
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> The position coordinates of a particle moving in the xy-plane are given by <span className="font-mono text-cyan-300">x(t) = 3t^2 - 6t</span> meters and <span className="font-mono text-amber-300">y(t) = t^3 - 3t</span> meters. (a) Find the velocity and acceleration vectors at <span className="font-mono">t = 2.0 s</span>. (b) Find the instant when the velocity is momentarily zero (stationary point).
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Differentiate to Obtain Velocity Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_x(t) = \\frac{dx}{dt} = 6t - 6, \\quad v_y(t) = \\frac{dy}{dt} = 3t^2 - 3', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}(t) = (6t - 6)\\hat{i} + (3t^2 - 3)\\hat{j}\\text{ m/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Differentiate to Obtain Acceleration Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_x(t) = \\frac{dv_x}{dt} = 6, \\quad a_y(t) = \\frac{dv_y}{dt} = 6t', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{a}(t) = 6\\hat{i} + 6t\\hat{j}\\text{ m/s}^2', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Evaluate at t = 2.0 s</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}(2.0) = (12 - 6)\\hat{i} + (12 - 3)\\hat{j} = 6\\hat{i} + 9\\hat{j}\\text{ m/s}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{v}| = \\sqrt{6^2 + 9^2} = \\sqrt{36 + 81} = \\sqrt{117} \\approx 10.82\\text{ m/s}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{a}(2.0) = 6\\hat{i} + 12\\hat{j}\\text{ m/s}^2, \\quad |\\vec{a}| = \\sqrt{36 + 144} = \\sqrt{180} \\approx 13.42\\text{ m/s}^2', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 4: Stationary Point Investigation</span>
                  <p>For velocity to be zero: <span className="font-mono">v_x = 0 ⟹ 6t - 6 = 0 ⟹ t = 1.0 s</span>.</p>
                  <p>Check y-component at <span className="font-mono">t = 1.0 s</span>: <span className="font-mono">v_y = 3(1)^2 - 3 = 0</span>.</p>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: At t = 1.0 s, both vx = 0 and vy = 0. The particle is at rest; its direction of motion is undefined.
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
                  Example 6.2 • Parabolic Trajectory Equation
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Deriving Cartesian Equation y = f(x) and Slope Angle
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A particle has position vector <span className="font-mono text-cyan-300">r(t) = (4t)î + (16t - 5t^2)ĵ</span> meters. (a) Derive the Cartesian trajectory equation <span className="font-mono">y(x)</span>. (b) Find the trajectory slope <span className="font-mono">dy/dx</span> at <span className="font-mono">x = 8.0 m</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Eliminate Time Parameter t</span>
                  <p>From <span className="font-mono">x = 4t ⟹ t = x / 4</span>.</p>
                  <p>Substitute into <span className="font-mono">y(t)</span>:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('y(x) = 16\\left(\\frac{x}{4}\\right) - 5\\left(\\frac{x}{4}\\right)^2 = 4x - \\frac{5}{16}x^2', true) }} />
                  <p>This is a downward-opening parabola, matching projectile motion.</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Differentiate with Respect to x</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{dy}{dx} = 4 - \\frac{5}{8}x', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Evaluate at x = 8.0 m</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\left.\\frac{dy}{dx}\\right|_{x=8.0} = 4 - \\frac{5}{8}(8.0) = 4 - 5 = -1.0', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\tan\\theta = -1.0 \\implies \\theta = -45^\\circ', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: At x = 8.0 m, the trajectory has slope -1.0, meaning the velocity points at 45° below horizontal.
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
                  Example 6.3 • Tangential vs Normal Acceleration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Decomposing Acceleration along and Perpendicular to Velocity
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> At an instant, a particle in 2D motion has velocity <span className="font-mono text-cyan-300">v = (3î + 4ĵ) m/s</span> and acceleration <span className="font-mono text-amber-300">a = (2î + 1ĵ) m/s²</span>. Calculate: (a) the tangential acceleration <span className="font-mono">a_t</span>, (b) the normal acceleration <span className="font-mono">a_n</span>, and (c) the local radius of curvature <span className="font-mono">ρ</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Calculate Speed and Unit Tangent Vector</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v = |\\vec{v}| = \\sqrt{3^2 + 4^2} = 5\\text{ m/s}, \\quad \\hat{t} = \\frac{\\vec{v}}{v} = 0.6\\hat{i} + 0.8\\hat{j}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Tangential Acceleration via Projection</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_t = \\vec{a} \\cdot \\hat{t} = (2)(0.6) + (1)(0.8) = 1.2 + 0.8 = 2.0\\text{ m/s}^2', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Normal Acceleration via Pythagorean Theorem</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\vec{a}|^2 = 2^2 + 1^2 = 5\\text{ (m/s}^2)^2', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_n = \\sqrt{|\\vec{a}|^2 - a_t^2} = \\sqrt{5 - 2^2} = \\sqrt{5 - 4} = 1.0\\text{ m/s}^2', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 4: Local Radius of Curvature</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_n = \\frac{v^2}{\ρ} \\implies \ρ = \\frac{v^2}{a_n} = \\frac{5^2}{1.0} = 25.0\\text{ m}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Tangential acceleration is 2.0 m/s² (speed is increasing), normal acceleration is 1.0 m/s², and local radius of curvature is 25.0 m.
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
              Section 08 • Common Traps in Planar Kinematics
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "The acceleration vector is always tangent to the trajectory."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Only the velocity vector is tangent. The acceleration vector has a normal component <span className="font-mono">a_n = v^2/ρ</span> pointing toward the inside curve. Acceleration is tangent only in straight motion OR at inflection points where curvature is zero.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Tangency applies even when speed is zero."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                If <span className="font-mono">v = 0</span>, the vector collapses into a point with zero magnitude and <strong>undefined direction</strong>. Tangency requires a non-zero velocity vector (<span className="font-mono">v ≠ 0</span>).
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 06 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Position Vector:</strong> <span className="font-mono text-amber-300">r(t) = x(t)î + y(t)ĵ</span>.
            </p>
            <p>
              • <strong>Velocity:</strong> <span className="font-mono text-cyan-300">v(t) = \frac{'{'}dx{'}'}{'{'}dt{'}'}î + \frac{'{'}dy{'}'}{'{'}dt{'}'}ĵ</span>. Tangent to the path whenever <span className="font-mono">v ≠ 0</span>.
            </p>
            <p>
              • <strong>Acceleration Decomposition:</strong> <span className="font-mono text-amber-300">a = a_tt + a_nn</span>, where <span className="font-mono">a_t = \frac{'{'}dv{'}'}{'{'}dt{'}'}</span> (speed change) and <span className="font-mono">a_n = \frac{'{'}v^2{'}'}{'{\ρ}'}</span> (direction change, toward center of curvature).
            </p>
            <p>
              • <strong>Trajectory Slope:</strong> <span className="font-mono text-emerald-300">\frac{'{'}dy{'}'}{'{'}dx{'}'} = \frac{'{'}v_y{'}'}{'{'}v_x{'}'} = tan θ</span>.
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
                    ? 'Module 06 progress saved. Proceed to Motion with Constant Acceleration.'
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
                <span>Previous: Module 05 • Analytical Addition</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 07 • Constant Acceleration 2D</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
