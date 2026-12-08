import { useState } from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  AlertTriangle,
  Lightbulb,
  FileCheck,
  Table,
  Sparkles,
  BookOpen,
  Eye,
  Activity,
  Layers,
  CheckCircle2
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { PositionTimeGraphWidget } from './PositionTimeGraphWidget';
import { VelocitySolvedExamplesAccordion } from './VelocitySolvedExamplesAccordion';
import { VELOCITY_REVISION_SUMMARY } from './velocityDetailedReadData';

interface VelocityDetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function VelocityDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = true,
  hasPrevConcept = false,
}: VelocityDetailedReadProps) {
  const [activeNumberLinePos, setActiveNumberLinePos] = useState<number>(4);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-16 animate-in fade-in duration-300">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 01 • Foundational Kinematics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2026 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Instantaneous Velocity and Speed
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From coordinate reference frames and the scalar–vector divide to the differential limit <span className="font-mono text-cyan-300">v = dx/dt</span> and position–time tangent slopes.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              1D Reference Frame & Origin
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-cyan-400" />
              Distance vs Displacement
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-cyan-400" />
              Instantaneous Derivative & x-t Slope
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — UNDERSTANDING MOTION IN ONE DIMENSION                  */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-01" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Kinematic Foundations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Describing Motion Along a Straight Line
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            An object is said to be in <strong>motion</strong> if its position changes relative to an observer over time. When an object is constrained to move along a straight line (such as a vehicle on a straight highway or an elevator in a vertical shaft), its motion is described as <strong>rectilinear</strong> or <strong>one-dimensional (1D)</strong>.
          </p>

          <p>
            To quantitatively specify where an object is at any moment, we set up a <strong>frame of reference</strong>:
          </p>

          <ul className="space-y-2 list-disc pl-5 text-[14.5px]">
            <li>
              <strong>Reference Point (Origin O):</strong> A fixed physical landmark designated as <span className="font-mono text-cyan-300">x = 0</span>.
            </li>
            <li>
              <strong>Coordinate Axis:</strong> A single continuous line passing through the origin.
            </li>
            <li>
              <strong>Direction Convention:</strong> One side of the origin is chosen as positive (<span className="font-mono text-emerald-400">+x</span>, typically rightward or upward), and the opposite side as negative (<span className="font-mono text-rose-400">-x</span>, typically leftward or downward).
            </li>
            <li>
              <strong>Position Function <span className="font-mono text-cyan-300">x(t)</span>:</strong> A mathematical function giving the exact coordinate of the body as time evolves.
            </li>
          </ul>
        </div>

        {/* Clean Interactive Horizontal Number Line Diagram */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-wider text-cyan-300 font-heading">
              Interactive 1D Coordinate Axis (Position Demonstration)
            </span>
            <span className="text-[11px] font-mono text-white/50">Tap coordinate marks</span>
          </div>

          <div className="relative py-6 px-3 overflow-x-auto touch-pan-x no-scrollbar -mx-2 sm:mx-0">
            {/* Number line bar */}
            <div className="h-1.5 min-w-[420px] w-full bg-white/20 rounded-full relative flex items-center justify-between">
              {[-6, -4, -2, 0, 2, 4, 6, 8].map((coord) => {
                const isSelected = activeNumberLinePos === coord;
                const isOrigin = coord === 0;
                return (
                  <div
                    key={coord}
                    onClick={() => setActiveNumberLinePos(coord)}
                    className="flex flex-col items-center cursor-pointer group -translate-y-2 px-1"
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full transition-all ${
                        isSelected
                          ? 'bg-cyan-400 ring-4 ring-cyan-400/30 scale-125'
                          : isOrigin
                          ? 'bg-amber-400'
                          : 'bg-white/40 group-hover:bg-white/80'
                      }`}
                    />
                    <span
                      className={`text-[11px] font-mono mt-2 transition-colors ${
                        isSelected
                          ? 'text-cyan-300 font-bold'
                          : isOrigin
                          ? 'text-amber-300 font-bold'
                          : 'text-white/50 group-hover:text-white'
                      }`}
                    >
                      {coord > 0 ? `+${coord}` : coord} m
                    </span>
                    {isOrigin && (
                      <span className="text-[9px] uppercase tracking-wider text-amber-400 font-bold">
                        Origin (O)
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#050711] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 text-xs sm:text-sm">
            <span className="text-white/70">
              Selected Vehicle Position:
            </span>
            <span className="font-mono font-bold text-cyan-300">
              x = {activeNumberLinePos > 0 ? `+${activeNumberLinePos}` : activeNumberLinePos} m{' '}
              <span className="text-white/40 font-normal">
                ({activeNumberLinePos > 0 ? `${activeNumberLinePos} m to the right of O` : activeNumberLinePos < 0 ? `${Math.abs(activeNumberLinePos)} m to the left of O` : 'at the reference origin'})
              </span>
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[13px] text-cyan-200/90 leading-relaxed">
          <strong className="text-cyan-300 font-heading">Fundamental Physical Distinction:</strong> Position <span className="font-mono text-white">x</span> specifies <em>where an object is located</em> at a particular time relative to the origin. Distance specifies <em>how much ground the object has covered</em> over an interval of time. Position can be negative or zero, but distance can never be negative.
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — DISTANCE AND DISPLACEMENT                              */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-02" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Distance vs Displacement
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How Far Did It Travel, and Where Did It End?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            When a body moves from an initial position to a final position, physics distinguishes between two fundamentally different quantities:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-[14.5px] font-heading">
                <Compass className="w-4 h-4" />
                <span>Distance (Total Path Length, d)</span>
              </div>
              <p className="text-[13px] text-white/70 leading-relaxed">
                The actual total length of the continuous path traversed by the body during motion.
              </p>
              <ul className="space-y-1 text-[12.5px] text-white/80 list-disc pl-4">
                <li>Strictly a scalar quantity (has magnitude only).</li>
                <li>Always non-negative (<span className="font-mono text-cyan-300">d ≥ 0</span>).</li>
                <li>Never decreases over time for a moving object.</li>
                <li>Depends on the actual trajectory followed.</li>
              </ul>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-violet-500/20 space-y-2">
              <div className="flex items-center gap-2 text-violet-400 font-bold text-[14.5px] font-heading">
                <ArrowRight className="w-4 h-4" />
                <span>Displacement (Change in Position, Δx)</span>
              </div>
              <p className="text-[13px] text-white/70 leading-relaxed">
                The shortest directed straight-line vector pointing from the initial coordinate to the final coordinate.
              </p>
              <ul className="space-y-1 text-[12.5px] text-white/80 list-disc pl-4">
                <li>Vector quantity (carries sign + or - in 1D).</li>
                <li>Formula: <span className="font-mono text-violet-300">Δx = x₂ - x₁</span>.</li>
                <li>Can be positive, negative, or zero.</li>
                <li>Independent of path; depends strictly on endpoints.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Master Inequality Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0C1226] border border-white/10 space-y-2 text-center">
          <div
            className="text-[20px] sm:text-[24px] font-mono font-bold text-cyan-300"
            dangerouslySetInnerHTML={{ __html: renderMath('|\\Delta x| \\le d \\quad (\\text{Magnitude of Displacement} \\le \\text{Distance Travelled})', true) }}
          />
          <p className="text-[13px] text-white/70 max-w-2xl mx-auto">
            Equality <span className="font-mono text-emerald-300">|Δx| = d</span> holds <strong>if and only if</strong> the particle moves along a straight line in a constant, unwavering direction without reversing! If the particle reverses its direction at any instant, <span className="font-mono text-cyan-300">d &gt; |Δx|</span>.
          </p>
        </div>

        {/* Fully Solved Foundational Example Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090D1E] border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-[13px] uppercase tracking-wider font-heading">
            <CheckCircle2 className="w-4 h-4" />
            <span>Fully Solved Instructional Example</span>
          </div>

          <p className="text-[14px] text-white/90 leading-relaxed">
            <strong>Problem:</strong> A particle travels along the x-axis from <span className="font-mono text-cyan-300">x₁ = +2.0 m</span> to <span className="font-mono text-cyan-300">x₂ = +10.0 m</span>, and then reverses direction to end at <span className="font-mono text-cyan-300">x₃ = +6.0 m</span>. Find its total distance and net displacement.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[13px] font-mono">
            <div className="p-3 rounded-xl bg-[#050813] border border-white/5 space-y-1">
              <span className="text-white/50 block font-sans text-xs">Total Distance (Scalar Sum):</span>
              <div className="text-cyan-300 font-bold">
                d = |10 - 2| + |6 - 10| = 8 + 4 = 12.0 m
              </div>
            </div>
            <div className="p-3 rounded-xl bg-[#050813] border border-white/5 space-y-1">
              <span className="text-white/50 block font-sans text-xs">Net Displacement (Vector Difference):</span>
              <div className="text-emerald-400 font-bold">
                Δx = x_final - x_initial = 6.0 - 2.0 = +4.0 m
              </div>
            </div>
          </div>
          <p className="text-[12.5px] text-white/60">
            <strong>Conclusion:</strong> Although the particle covered 12 metres of travel, its net progress from start to finish is only +4 metres in the positive direction.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — AVERAGE SPEED AND AVERAGE VELOCITY                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-03" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Rates Over Finite Time
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Two Different Ways to Describe Motion
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            When an object covers a journey over a finite duration <span className="font-mono text-cyan-300">Δt = t₂ - t₁</span>, we define two distinct overall rates of motion:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-cyan-400 font-bold text-[14px] font-heading block">
                Average Speed (Scalar)
              </span>
              <div
                className="py-1 text-cyan-300 font-mono text-[15px]"
                dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg,speed}} = \\frac{\\text{Total Distance}}{\\text{Total Time}} = \\frac{d_{\\text{total}}}{\\Delta t}', true) }}
              />
              <p className="text-[12.5px] text-white/70 leading-relaxed">
                Represents the rate of covering distance. Always non-negative (<span className="font-mono">≥ 0</span>) and carries no directional information.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <span className="text-violet-400 font-bold text-[14px] font-heading block">
                Average Velocity (Vector)
              </span>
              <div
                className="py-1 text-violet-300 font-mono text-[15px]"
                dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{avg}} = \\frac{\\text{Net Displacement}}{\\text{Total Time}} = \\frac{\\Delta x}{\\Delta t} = \\frac{x_2 - x_1}{t_2 - t_1}', true) }}
              />
              <p className="text-[12.5px] text-white/70 leading-relaxed">
                Represents the rate of change of position. Carries a sign (+ or -) pointing in the direction of net displacement.
              </p>
            </div>
          </div>
        </div>

        {/* Crucial Physical Trap Callout */}
        <div className="p-4 sm:p-5 rounded-xl bg-amber-950/20 border-l-4 border-l-amber-500 border border-amber-500/25 space-y-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
              Exam Insight: Closed Loop Trips
            </span>
          </div>
          <p className="text-[13.5px] text-white/90 leading-relaxed">
            If an athlete runs one full lap around a 400 m track in 50 seconds:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px] font-mono pt-1">
            <div className="p-2 rounded bg-[#060914] text-cyan-300">
              Average Speed = 400 m / 50 s = <strong>8.0 m/s</strong>
            </div>
            <div className="p-2 rounded bg-[#060914] text-amber-400">
              Average Velocity = 0 m / 50 s = <strong>0.0 m/s</strong> (x_final = x_initial!)
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — INSTANTANEOUS VELOCITY                                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-04" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • The Differential Limit
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Velocity at One Particular Instant
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            Average velocity tells us what occurred across a whole interval, but tells us nothing about how fast the body was travelling at <span className="font-mono text-cyan-300">t = 2.45 s</span>. An automobile's speedometer does not register the average speed for the past hour; it registers the speed at <em>that exact split-second</em>.
          </p>

          <p>
            To find the velocity at an exact instant <span className="font-mono text-white">t</span>, we measure the displacement <span className="font-mono text-cyan-300">Δx</span> over an increasingly tiny time interval <span className="font-mono text-cyan-300">Δt</span>. As <span className="font-mono text-white">Δt</span> shrinks toward zero (<span className="font-mono text-cyan-300">Δt → 0</span>), the ratio <span className="font-mono text-white">Δx/Δt</span> approaches a precise limiting value:
          </p>
        </div>

        {/* Master Definition Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#0E1528] border border-cyan-500/30 text-center space-y-3 shadow-xl">
          <div
            className="text-[22px] sm:text-[26px] font-mono font-bold text-cyan-200"
            dangerouslySetInnerHTML={{ __html: renderMath('v(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta x}{\\Delta t} = \\frac{dx}{dt}', true) }}
          />
          <p className="text-[13px] text-white/70 max-w-2xl mx-auto">
            <strong>Instantaneous velocity</strong> <span className="font-mono text-cyan-300">v(t)</span> is the first time derivative of position <span className="font-mono text-white">x(t)</span>. Geometrically, it is the exact slope of the tangent to the <span className="font-mono text-white">x-t</span> graph at time <span className="font-mono text-white">t</span>.
          </p>
        </div>

        {/* Gentle Differentiation Reminder & Derivation Example */}
        <div className="p-5 sm:p-6 rounded-2xl bg-[#090E22] border border-white/10 space-y-3">
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            Gentle Calculus Primer: The Power Rule
          </span>
          <p className="text-[13.5px] text-white/80 leading-relaxed">
            In introductory mechanics, whenever position is a polynomial <span className="font-mono text-cyan-300">x(t) = c · tⁿ</span>, its time derivative is computed by multiplying by the power <span className="font-mono text-white">n</span> and reducing the exponent by 1:
          </p>
          <div
            className="py-1 text-center font-mono text-[15px] text-cyan-300"
            dangerouslySetInnerHTML={{ __html: renderMath('\\frac{d}{dt}(t^n) = n t^{n-1}, \\quad \\frac{d}{dt}(\\text{constant}) = 0', true) }}
          />

          <div className="p-3.5 rounded-xl bg-[#060914] border border-white/5 space-y-1.5 text-[13px]">
            <strong className="text-emerald-400 font-heading">Worked Derivation:</strong>
            <p className="text-white/80">
              Suppose a particle moves along the x-axis according to <span className="font-mono text-cyan-300">x(t) = 3t² + 2t + 1</span> (x in m, t in s). Differentiating term by term:
            </p>
            <div
              className="py-1 text-center font-mono text-[14px] text-emerald-300"
              dangerouslySetInnerHTML={{ __html: renderMath('v(t) = \\frac{dx}{dt} = 3(2t^{2-1}) + 2(1t^{1-1}) + 0 = 6t + 2 \\text{ m/s}', true) }}
            />
            <p className="text-white/70 text-xs">
              At <span className="font-mono">t = 0 s</span>: <span className="font-mono text-white">v(0) = +2 m/s</span>. At <span className="font-mono">t = 2 s</span>: <span className="font-mono text-white">v(2) = 6(2) + 2 = +14 m/s</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INSTANTANEOUS SPEED                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-05" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 05 • Magnitude of Velocity
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How Fast Is the Object Moving Right Now?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] font-normal">
          <p>
            In physics, <strong>instantaneous speed</strong> is strictly defined as the <strong>magnitude of the instantaneous velocity vector</strong>:
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#090D1E] border border-white/10 text-center space-y-2">
            <div
              className="text-[20px] sm:text-[23px] font-mono font-bold text-cyan-300"
              dangerouslySetInnerHTML={{ __html: renderMath('\\text{Instantaneous Speed} = |v(t)| = \\left|\\frac{dx}{dt}\\right|', true) }}
            />
            <p className="text-[13px] text-white/70 max-w-xl mx-auto">
              While average speed is generally <em>not</em> equal to the magnitude of average velocity over a finite time interval, at any single exact instant <span className="font-mono text-cyan-300">t</span>, instantaneous speed is identically the absolute value of the instantaneous velocity.
            </p>
          </div>

          <p className="text-[14px] text-white/80 leading-relaxed">
            Instantaneous velocity specifies both the magnitude of the rate of motion and its directional orientation along the axis (<span className="font-mono text-white">+</span> or <span className="font-mono text-white">-</span>). Instantaneous speed strips away the direction and quantifies only how fast the object is moving.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[13px] font-mono">
            <div className="p-3.5 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-emerald-400 font-bold block font-sans text-xs">Positive Direction Motion:</span>
              <p className="text-white/80 font-mono">
                If <span className="text-cyan-300 font-bold">v = +8.0 m/s</span> ⟹ Speed = <span className="text-emerald-300 font-bold">8.0 m/s</span>
              </p>
              <span className="text-white/40 block font-sans text-[11px]">Moving rightward at 8 m/s</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#070A18] border border-white/5 space-y-1">
              <span className="text-rose-400 font-bold block font-sans text-xs">Negative Direction Motion:</span>
              <p className="text-white/80 font-mono">
                If <span className="text-rose-400 font-bold">v = -8.0 m/s</span> ⟹ Speed = <span className="text-emerald-300 font-bold">8.0 m/s</span>
              </p>
              <span className="text-white/40 block font-sans text-[11px]">Moving leftward at 8 m/s</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — POSITION–TIME GRAPHS                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-06" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 06 • Graph Interpretation
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Reading Motion From a Position–Time (x–t) Graph
          </h3>
          <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
            The fundamental geometric rule of position-time graphs: <strong>The slope of the curve at any point equals the instantaneous velocity.</strong>
          </p>
        </div>

        {/* 5 Slope Rules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-[13px]">
          <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
            <span className="text-emerald-400 font-bold block font-heading text-xs uppercase">1. Upward Slope (↗)</span>
            <span className="font-mono text-cyan-300 font-bold">v &gt; 0 (Positive)</span>
            <p className="text-white/70 text-xs">Velocity points strictly in the positive x-direction (dx/dt &gt; 0).</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
            <span className="text-rose-400 font-bold block font-heading text-xs uppercase">2. Downward Slope (↘)</span>
            <span className="font-mono text-rose-300 font-bold">v &lt; 0 (Negative)</span>
            <p className="text-white/70 text-xs">Velocity points strictly in the negative x-direction (dx/dt &lt; 0).</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
            <span className="text-amber-400 font-bold block font-heading text-xs uppercase">3. Zero Tangent (→)</span>
            <span className="font-mono text-amber-300 font-bold">v = 0 (Instantaneous)</span>
            <p className="text-white/70 text-xs">At an instant where tangent is horizontal, instantaneous velocity is zero.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
            <span className="text-sky-400 font-bold block font-heading text-xs uppercase">4. Horizontal Interval</span>
            <span className="font-mono text-sky-300 font-bold">At Rest (Interval)</span>
            <p className="text-white/70 text-xs">Position remains constant throughout that interval; particle is stationary.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/5 space-y-1">
            <span className="text-violet-400 font-bold block font-heading text-xs uppercase">5. Curved Graph</span>
            <span className="font-mono text-violet-300 font-bold">Changing Slope</span>
            <p className="text-white/70 text-xs">Slope changes continually; velocity changes over time (accelerated motion).</p>
          </div>
        </div>

        {/* Critical Physical Caveat: Toward vs Away from Origin */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-heading text-[13px] uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Crucial Physical Insight: Moving Toward vs Away from the Origin</span>
          </div>
          <p className="text-[13.5px] text-white/90 leading-relaxed">
            Never equate a positive slope with "moving away from the origin" or a negative slope with "moving toward the origin"! <strong>Whether a particle is moving toward or away from the origin depends simultaneously on both its current position coordinate (<span className="font-mono text-cyan-300">x</span>) and its velocity (<span className="font-mono text-cyan-300">v</span>):</strong>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px] pt-1 font-mono">
            <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 space-y-1">
              <span className="text-cyan-300 font-bold block font-sans">Positive Region (x &gt; 0):</span>
              <p className="text-white/80">• <span className="text-emerald-400 font-bold">v &gt; 0</span>: Moving away from the origin (e.g. at x = +5 m, v = +2 m/s ⟶ x increases).</p>
              <p className="text-white/80">• <span className="text-amber-400 font-bold">v &lt; 0</span>: Moving toward the origin (e.g. at x = +5 m, v = -2 m/s ⟶ x approaches 0).</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 space-y-1">
              <span className="text-rose-300 font-bold block font-sans">Negative Region (x &lt; 0):</span>
              <p className="text-white/80">• <span className="text-emerald-400 font-bold">v &gt; 0</span>: <strong>Moving toward the origin!</strong> (e.g. at x = -5 m, v = +2 m/s moves toward x = 0!).</p>
              <p className="text-white/80">• <span className="text-amber-400 font-bold">v &lt; 0</span>: Moving away from the origin deeper into the negative region (e.g. x = -5 m ⟶ -7 m).</p>
            </div>
          </div>
        </div>

        {/* Embedded Interactive Educational Graph Widget */}
        <PositionTimeGraphWidget />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — FULLY SOLVED INSTRUCTIONAL EXAMPLES                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-07" className="space-y-6 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 07 • Fully Solved Instructional Examples
          </h2>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            Mastering 1D Velocity Calculations
          </h3>
          <p className="text-[14px] sm:text-[15px] text-white/80 leading-relaxed">
            Study these fully solved instructional examples. Each example rigorously demonstrates physical assumptions, formula selection, step-by-step calculus or arithmetic, final answers with SI units, and common exam traps.
          </p>
        </div>

        {/* Solved Examples Accordion */}
        <VelocitySolvedExamplesAccordion />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — FINAL REVISION SHEET                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section id="vel-sec-08" className="space-y-8 scroll-mt-24">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 08 • Final Revision Summary
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
              Module 01 Synthesis: Velocity & Speed
            </h3>
            <p className="text-[13.5px] sm:text-[14px] text-white/70 leading-relaxed">
              Consolidate your mastery of 1D kinematics foundations before advancing to Acceleration in Module 02.
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VELOCITY_REVISION_SUMMARY.keyTakeaways.map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-[#070A16] border border-white/5 space-y-1.5">
                <h4 className="text-[13.5px] font-bold text-cyan-300 font-heading">
                  {item.title}
                </h4>
                <p className="text-[12.5px] text-white/70 leading-relaxed">
                  {item.content}
                </p>
              </div>
            ))}
          </div>

          {/* Rapid Decision Table */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-white font-bold text-[13.5px] font-heading">
              <Table className="w-4 h-4 text-cyan-400" />
              <span>Rapid Comparison & Definitions Table</span>
            </div>
            <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/10 bg-[#070A16] touch-pan-x">
              <table className="w-full text-left border-collapse text-[12px] sm:text-[12.5px] min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 text-white/70">
                    <th className="p-3 font-semibold font-heading">Quantity</th>
                    <th className="p-3 font-semibold font-heading">Symbol</th>
                    <th className="p-3 font-semibold font-heading">Type</th>
                    <th className="p-3 font-semibold font-heading">Mathematical Formulation</th>
                    <th className="p-3 font-semibold font-heading">SI Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  {VELOCITY_REVISION_SUMMARY.rapidCheatSheet.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-3 font-medium text-cyan-300">{row.quantity}</td>
                      <td className="p-3 font-mono text-white/90">{row.symbol}</td>
                      <td className="p-3 text-white/60">{row.type}</td>
                      <td className="p-3 font-mono text-[12px]">{row.formula}</td>
                      <td className="p-3 font-mono text-cyan-200">{row.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Completion Action Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-violet-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-2xl border flex items-center justify-center shrink-0 ${
                isCompleted
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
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
                    ? 'Module 01 progress saved. Proceed to Module 02 whenever you are ready.'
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
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                <span>Next: Module 02 • Acceleration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
