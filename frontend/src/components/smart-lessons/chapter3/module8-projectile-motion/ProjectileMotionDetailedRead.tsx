import { useState } from 'react';
import {
  Target,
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
import { ProjectileSimulatorWidget } from './ProjectileSimulatorWidget';

interface ProjectileMotionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ProjectileMotionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = true,
}: ProjectileMotionDetailedReadProps) {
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
              Module 08 • Ballistics & Free Fall Geometry
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.9 • 22 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Projectile Motion
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Explore the parabolic path of an object thrown under constant gravity. Master orthogonal velocity splitting, exact flight conditions, apex height, horizontal range, the trajectory equation in terms of range, complementary launch angles, and elevated cliff releases.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & IDEALIZED PHYSICAL MODEL ────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & Physical Model Assumptions
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Anatomy of a Thrown Object
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          A projectile is any object that is given an initial velocity and subsequently allowed to move freely under the sole influence of gravity. In introductory physics and standard competitive exams (NCERT / IISER IAT), we operate under three key physical assumptions:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">1. Negligible Air Resistance</span>
            <p className="text-[11.5px] text-white/70 leading-relaxed">
              Aerodynamic drag and crosswinds are neglected; the motion takes place in an idealized vacuum.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">2. Constant Uniform Field</span>
            <p className="text-[11.5px] text-white/70 leading-relaxed">
              Gravitational acceleration is strictly uniform: <span className="font-mono">g = -gĵ</span> (magnitude <span className="font-mono">g = 9.80 m/s²</span> directed vertically downward).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">3. Flat Ground Approximation</span>
            <p className="text-[11.5px] text-white/70 leading-relaxed">
              The spatial flight range is much smaller than the Earth's radius (<span className="font-mono">R_E ≈ 6400 km</span>); planetary curvature and Coriolis rotation are negligible.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: ORTHOGONAL KINEMATIC DECOMPOSITION ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Orthogonal Velocity Decomposition
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Splitting Initial Velocity u at Angle θ
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Suppose a projectile is launched from the origin <span className="font-mono">(0, 0)</span> with initial speed <span className="font-mono text-cyan-300">u</span> at launch angle <span className="font-mono text-amber-300">θ</span> above the horizontal (<span className="font-mono">0 &lt; θ &lt; 90°</span>):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-300 uppercase">Horizontal Axis (X-Direction)</span>
            <p className="text-xs text-white/70">Zero acceleration (<span className="font-mono">a_x = 0</span>); uniform horizontal speed:</p>
            <div className="p-3 rounded-lg bg-[#040611] space-y-1 text-xs text-cyan-300 font-mono">
              <div dangerouslySetInnerHTML={{ __html: renderMath('u_x = u\\cos\\theta = \\text{constant}') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('x(t) = (u\\cos\\theta)t') }} />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-300 uppercase">Vertical Axis (Y-Direction)</span>
            <p className="text-xs text-white/70">Constant downward acceleration (<span className="font-mono">a_y = -g</span>); 1D free fall:</p>
            <div className="p-3 rounded-lg bg-[#040611] space-y-1 text-xs text-amber-300 font-mono">
              <div dangerouslySetInnerHTML={{ __html: renderMath('v_y(t) = u\\sin\\theta - gt') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('y(t) = (u\\sin\\theta)t - \\frac{1}{2}gt^2') }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: THE THREE STANDARD LEVEL-GROUND FORMULAS ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Three Standard Formulas (Level Ground Assumptions)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Time of Flight, Maximum Height, and Horizontal Range
        </h2>

        <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200">
          ⚠️ <strong>Mandatory Level-Ground Condition:</strong> The three classical formulas below hold <em>strictly</em> when the projectile lands at the exact same horizontal elevation from which it was launched (<span className="font-mono text-white">y_0 = y_f = 0</span>).
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Time of Flight */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">1. Time of Flight (T)</span>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2u\\sin\\theta}{g}') }} />
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Set <span className="font-mono">y(T) = 0 ⟹ (usin θ)T - ½gT^2 = 0</span>. Time to ascend to apex equals time to descend: <span className="font-mono">t_{'{'}up{'}'} = t_{'{'}down{'}'} = T/2</span>.
            </p>
          </div>

          {/* Maximum Height */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">2. Maximum Height (H)</span>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('H = \\frac{u^2\\sin^2\\theta}{2g}') }} />
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              At the peak, vertical velocity momentarily vanishes (<span className="font-mono">v_y = 0</span>). Net speed at apex is solely horizontal: <span className="font-mono">v_apex = ucos θ</span>.
            </p>
          </div>

          {/* Horizontal Range */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">3. Horizontal Range (R)</span>
            <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-white font-mono" dangerouslySetInnerHTML={{ __html: renderMath('R = u_x T = \\frac{u^2\\sin 2\\theta}{g}') }} />
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Maximum level range occurs when <span className="font-mono">sin 2θ = 1 ⟹ θ = 45°</span>, giving <span className="font-mono text-emerald-300">R_max = u^2/g = 2H_max</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: TRAJECTORY EQUATION & RANGE IDENTITIES ────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Trajectory Equation & Key Identities
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Parabolic Equation and Useful Shortcuts
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Eliminating <span className="font-mono">t = x / (ucos θ)</span> (defined for <span className="font-mono">x ≥ 0, u_x ≠ 0</span>):
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <div className="text-center font-mono text-xs sm:text-sm text-amber-300" dangerouslySetInnerHTML={{ __html: renderMath('y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)', true) }} />
          <p className="text-xs text-white/70 leading-relaxed font-heading text-center">
            The second form <span className="font-mono text-white">y = xtan θ(1 - x/R)</span> is extremely useful in IAT / JEE whenever horizontal range <span className="font-mono">R</span> is known or required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <span className="text-amber-400 font-bold block font-mono">1. Relation Between Range and Maximum Height</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-amber-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('R = \\frac{4H}{\\tan\\theta} \\iff \\tan\\theta = \\frac{4H}{R}') }} />
            <p className="text-white/70">If a projectile has <span className="font-mono">R = 4H</span>, its launch angle is exactly <span className="font-mono">θ = 45°</span>.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <span className="text-cyan-400 font-bold block font-mono">2. Complementary Angle Theorem (θ and 90° - θ)</span>
            <div className="p-2 rounded-lg bg-[#040611] text-center text-cyan-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('R(\\theta) = R(90^\° - \\theta), \\quad R = 4\\sqrt{H_1 H_2}') }} />
            <p className="text-white/70">Two launch angles with the same initial speed produce identical level range, with <span className="font-mono">T_1 T_2 = 2R/g</span>.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE PROJECTILE SIMULATOR ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Ballistics Simulator
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Trajectory Lab with Real-Time Physics Engine
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Adjust launch speed, angle, and release height <span className="font-mono">h_0</span>. Observe the parabolic trajectory curve, real-time kinetic-potential energy exchange, and the velocity vector components at every point of flight.
        </p>
        <ProjectileSimulatorWidget />
      </section>

      {/* ── SECTION 06: ELEVATED CLIFF LAUNCHES (h_0 > 0) ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Elevated Releases & Horizontal Projection
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Projectiles Launched from a Height h_0
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          When launched from a cliff or tower of height <span className="font-mono text-amber-300">h_0</span>, the landing level is below the launch point (<span className="font-mono">y_f = -h_0</span>). The simple level formulas <span className="font-mono">T = 2usin θ/g</span> DO NOT APPLY!
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">General Quadratic Flight Time:</span>
          <div className="p-3 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-emerald-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('-h_0 = (u\\sin\\theta)t - \\frac{1}{2}gt^2 \\implies t = \\frac{u\\sin\\theta + \\sqrt{u^2\\sin^2\\theta + 2gh_0}}{g}') }} />
          <p className="text-xs text-white/70 leading-relaxed font-heading">
            Special Case — <strong>Horizontal Launch (θ = 0°):</strong> Initial vertical velocity is zero (<span className="font-mono">u_y = 0</span>). Flight time simplifies to <span className="font-mono text-cyan-300">t = \sqrt{'{'}2h_0/g{'}'}</span>, and horizontal range is <span className="font-mono text-amber-300">R = u\sqrt{'{'}2h_0/g{'}'}</span>.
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
                  Example 8.1 • Classic Level Ground Ballistics
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Calculating T, H, R, and Landing Velocity
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A soccer ball is kicked from ground level with speed <span className="font-mono text-cyan-300">u = 28.0 m/s</span> at an angle of <span className="font-mono text-amber-300">θ = 30.0°</span> above horizontal. Taking <span className="font-mono">g = 9.80 m/s²</span>, find: (a) maximum height, (b) time of flight, and (c) horizontal range.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Initial Orthogonal Velocity Components</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('u_x = 28.0\\cos(30^\°) = 28.0 \\times \\frac{\\sqrt{3}}{2} \\approx 24.25\\text{ m/s}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('u_y = 28.0\\sin(30^\°) = 28.0 \\times 0.50 = 14.00\\text{ m/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Maximum Apex Height</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('H = \\frac{u_y^2}{2g} = \\frac{14.0^2}{2(9.80)} = \\frac{196.0}{19.60} = 10.0\\text{ m}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Total Time of Flight</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2u_y}{g} = \\frac{2(14.0)}{9.80} = \\frac{28.0}{9.80} \\approx 2.86\\text{ s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 4: Horizontal Range</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R = u_x T = 24.25 \\times 2.857 \\approx 69.28\\text{ m} \\quad \\left(\\text{or } \\frac{28.0^2\\sin(60^\°)}{9.80} \\approx 69.28\\text{ m}\\right)', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Apex height is 10.0 m, flight time is 2.86 s, and range is 69.3 m.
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
                  Example 8.2 • Complementary Angles Range Theorem
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Proving Equal Range for θ and (90° - θ)
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A projectile has the same horizontal range <span className="font-mono text-cyan-300">R = 80.0 m</span> for two different angles of projection when launched with the same speed <span className="font-mono">u</span>. If <span className="font-mono">H_1</span> and <span className="font-mono">H_2</span> are the maximum heights attained in the two paths, prove that <span className="font-mono">R = 4\sqrt{'{'}H_1 H_2{'}'}</span>, and compute this numerical product if <span className="font-mono">θ_1 = 30°</span> and <span className="font-mono">θ_2 = 60°</span>.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Write Heights for Complementary Angles</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('H_1 = \\frac{u^2\\sin^2\\theta}{2g}, \\quad H_2 = \\frac{u^2\\sin^2(90^\°-\\theta)}{2g} = \\frac{u^2\\cos^2\\theta}{2g}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Multiply the Two Heights</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('H_1 H_2 = \\frac{u^4 \\sin^2\\theta \\cos^2\\theta}{4 g^2} = \\frac{(u^2 \\cdot 2\\sin\\theta\\cos\\theta)^2}{16 g^2} = \\frac{(u^2\\sin 2\\theta)^2}{16 g^2} = \\frac{R^2}{16}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Solve for R</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R^2 = 16 H_1 H_2 \\implies R = 4\\sqrt{H_1 H_2}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: For any complementary angle pair, the geometric mean of apex heights scaled by 4 yields the exact level range!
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
                  Example 8.3 • Elevated Cliff Release (h_0 &gt; 0)
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Horizontal Projection from a 490 m High Cliff
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A rescue aircraft flying horizontally at an altitude of <span className="font-mono text-cyan-300">490 m</span> with a speed of <span className="font-mono text-amber-300">100.0 m/s</span> drops an emergency relief packet to stranded survivors on flat ground below. Taking <span className="font-mono">g = 9.80 m/s²</span>: (a) How long does the packet take to reach the ground? (b) How far horizontally from the drop point does it land? (c) What is its landing speed?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Time of Fall (Vertical 1D Motion)</span>
                  <p>Initial vertical velocity is zero (<span className="font-mono">u_y = 0</span>):</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('h_0 = \\frac{1}{2}g t^2 \\implies t = \\sqrt{\\frac{2h_0}{g}} = \\sqrt{\\frac{2 \\times 490}{9.80}} = \\sqrt{100} = 10.0\\text{ s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Horizontal Range</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('R = u_x t = 100.0\\text{ m/s} \\times 10.0\\text{ s} = 1000.0\\text{ m} = 1.0\\text{ km}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate Landing Velocity and Speed</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v_x = 100.0\\text{ m/s}, \\quad v_y = -gt = -9.80 \\times 10.0 = -98.0\\text{ m/s}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{100.0^2 + (-98.0)^2} = \\sqrt{10000 + 9604} = \\sqrt{19604} \\approx 140.0\\text{ m/s}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The packet lands 1000 m ahead after 10.0 s with a speed of approximately 140.0 m/s at 44.4° below the horizontal.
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
              Section 08 • Common Traps in Projectile Motion
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Speed at apex is zero."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                At the apex, ONLY the vertical velocity component is zero (<span className="font-mono">v_y = 0</span>). The horizontal velocity component remains unchanged: <span className="font-mono">v_apex = ucos θ ≠ 0</span> (unless launched purely vertically at 90°).
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Using R = u^2sin 2θ/g for cliff releases."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                This formula holds ONLY when launch and landing heights are identical (<span className="font-mono">y_0 = y_f = 0</span>). If launching from an elevation, you must solve the full quadratic equation for flight time.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 08 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Velocity Components:</strong> <span className="font-mono text-cyan-300">u_x = ucos θ = \text{'{'}const{'}'}</span> and <span className="font-mono text-amber-300">v_y(t) = usin θ - gt</span>.
            </p>
            <p>
              • <strong>Level Ground Formulas:</strong> <span className="font-mono text-amber-300">T = (2u sin θ) / g</span>, <span className="font-mono text-cyan-300">H = (u² sin² θ) / (2g)</span>, <span className="font-mono text-emerald-300">R = (u² sin 2θ) / g</span>.
            </p>
            <p>
              • <strong>Trajectory Range Form:</strong> <span className="font-mono text-amber-300">y = xtan θ≤ft(1 - \frac{'{'}x{'}'}{'{'}R{'}'}\right)</span>.
            </p>
            <p>
              • <strong>Key Identities:</strong> <span className="font-mono text-rose-300">tan θ = 4H / R</span>, and for complementary angles <span className="font-mono text-cyan-300">R = 4\sqrt{'{'}H_1 H_2{'}'}</span>.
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
                    ? 'Module 08 progress saved. Proceed to Uniform Circular Motion.'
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
                <span>Previous: Module 07 • Constant Acceleration 2D</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next: Module 09 • Uniform Circular Motion</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
