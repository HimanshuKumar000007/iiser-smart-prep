import { useState } from 'react';
import {
  RotateCw,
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
import { CircularMotionWidget } from './CircularMotionWidget';

interface CircularMotionDetailedReadProps {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function CircularMotionDetailedRead({
  isCompleted = false,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept = false,
  hasPrevConcept = true,
}: CircularMotionDetailedReadProps) {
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
              Module 09 • Rotational & Orbital Kinematics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium font-mono text-white/60 bg-white/5 border border-white/10">
              NCERT Section 4.10 • 20 Mins Read
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Uniform Circular Motion (UCM)
          </h1>

          <p className="text-xs sm:text-base text-white/70 font-heading leading-relaxed max-w-3xl">
            Understand the central paradox of rotational mechanics: motion with strictly constant speed that is nevertheless continuously accelerated. Derive centripetal acceleration vectorially, master angular frequency relationships, and explore circular dynamics.
          </p>
        </div>
      </div>

      {/* ── SECTION 01: MOTIVATION & THE UCM PARADOX ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Motivation & The Central Paradox of UCM
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Can an Object Accelerate with Constant Speed?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          When an object moves in a circle at a <strong>constant scalar speed</strong> <span className="font-mono text-cyan-300">v</span>, its speedometer reading never wavers by even 0.01 km/h. Yet, according to Newton's First Law, any object with zero acceleration must travel in an unchanging straight line.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-500/30 space-y-2">
          <span className="text-amber-300 font-bold block font-heading">
            ⭐ The Fundamental Resolution
          </span>
          <p className="text-white/80 leading-relaxed font-heading text-xs sm:text-sm">
            Acceleration is defined as the time rate of change of the <strong>velocity vector</strong> (<span className="font-mono text-amber-300">a = dv/dt</span>), not merely speed. Although the magnitude <span className="font-mono">|v|</span> remains constant, the <strong>direction of v is continuously rotating</strong> at every microsecond to remain tangent to the circle. Therefore, <strong>uniform circular motion is fundamentally accelerated motion</strong>!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: KINEMATIC ANGULAR VARIABLES ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Core Kinematic Angular Variables
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Angular Velocity, Period, Frequency, and Linear Speed
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">1. Angular Speed (ω)</span>
            <div className="text-xs sm:text-sm font-mono text-white py-1" dangerouslySetInnerHTML={{ __html: renderMath('\\omega = \\frac{d\\theta}{dt} = \\frac{2\\pi}{T}') }} />
            <p className="text-[11px] text-white/50">Units: rad/s</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">2. Time Period (T)</span>
            <div className="text-xs sm:text-sm font-mono text-white py-1" dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2\\pi r}{v} = \\frac{2\\pi}{\\omega}') }} />
            <p className="text-[11px] text-white/50">Time per 1 revolution (s)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">3. Frequency (ν or f)</span>
            <div className="text-xs sm:text-sm font-mono text-white py-1" dangerouslySetInnerHTML={{ __html: renderMath('\\nu = \\frac{1}{T} = \\frac{\\omega}{2\\pi}') }} />
            <p className="text-[11px] text-white/50">Revolutions per second (Hz)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">4. Linear Speed (v)</span>
            <div className="text-xs sm:text-sm font-mono text-white py-1" dangerouslySetInnerHTML={{ __html: renderMath('v = \\omega r, \\quad \\vec{v} = \\vec{\\omega} \\times \\vec{r}') }} />
            <p className="text-[11px] text-white/50">Tangential speed (m/s)</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: DERIVATION OF CENTRIPETAL ACCELERATION ────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Derivation of Centripetal Acceleration
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Geometric & Calculus Derivation of a_c
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Let a particle move counterclockwise in a circle of radius <span className="font-mono text-cyan-300">r</span> centered at origin. At time <span className="font-mono">t</span> with angular position <span className="font-mono">θ = ω t</span>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <div className="space-y-1 text-xs sm:text-sm font-mono text-white/90">
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r}(t) = r\\cos(\\omega t)\\hat{i} + r\\sin(\\omega t)\\hat{j}') }} />
            <p className="text-white/60 text-xs py-1">Differentiating with respect to time:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{v}(t) = \\frac{d\\vec{r}}{dt} = -r\\omega\\sin(\\omega t)\\hat{i} + r\\omega\\cos(\\omega t)\\hat{j}') }} />
            <p className="text-white/60 text-xs py-1">Differentiating once more to find acceleration:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\vec{a}(t) = \\frac{d\\vec{v}}{dt} = -r\\omega^2\\cos(\\omega t)\\hat{i} - r\\omega^2\\sin(\\omega t)\\hat{j} = -\\omega^2\\vec{r}(t)', true) }} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs sm:text-sm space-y-2">
          <span className="text-amber-300 font-bold block font-heading">
            ⭐ Physical Meaning of a = -ω^2r
          </span>
          <p className="text-white/80 leading-relaxed font-heading">
            The minus sign proves that <span className="font-mono text-amber-300">a</span> points in the diametrically opposite direction to the position vector <span className="font-mono">r</span>—meaning it is directed <strong>radially inward toward the center of rotation</strong> at every single instant. This is why it is called <strong>centripetal ("center-seeking") acceleration</strong>.
          </p>
        </div>
      </section>

      {/* ── SECTION 04: CONSTANT MAGNITUDE VS NON-CONSTANT VECTOR ────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Constant Magnitude vs Non-Constant Vector
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Centripetal Acceleration Is NOT Constant
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          This is one of the most frequently tested concept traps in competitive physics:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2 text-xs">
            <span className="text-emerald-400 font-bold block font-mono">Scalar Magnitude is Strictly Constant:</span>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-emerald-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('a_c = |\\vec{a}_c| = \\omega^2 r = \\frac{v^2}{r} = v\\omega = \\text{constant}') }} />
            <p className="text-white/70">The numerical value of acceleration in m/s² does not change with time.</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2 text-xs">
            <span className="text-rose-400 font-bold block font-mono">The Acceleration Vector is NOT Constant:</span>
            <div className="p-2.5 rounded-lg bg-[#040611] text-center text-xs sm:text-sm text-rose-300 font-mono" dangerouslySetInnerHTML={{ __html: renderMath('\\vec{a}_c(t) = -\\omega^2 r \\hat{r}(t) \\ne \\text{constant}') }} />
            <p className="text-white/70">Because <span className="font-mono">r(t)</span> continuously rotates, the spatial orientation of <span className="font-mono">a_c</span> changes continuously. Hence, UCM has <strong>variable acceleration</strong>!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE CIRCULAR MOTION LAB ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Circular Motion Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dynamic Orbital Kinematics Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          Adjust the radius <span className="font-mono">r</span> and angular speed <span className="font-mono">ω</span>. Watch how the green velocity vector remains tangent to the orbit, while the yellow centripetal acceleration vector perpetually points directly toward the central origin.
        </p>
        <CircularMotionWidget />
      </section>

      {/* ── SECTION 06: CENTRIPETAL FORCE DYNAMICS ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Physical Origins of Centripetal Force
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Real Forces Act as the Centripetal Agent?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-[1.8] font-heading">
          By Newton's Second Law (<span className="font-mono">F = ma</span>), any particle undergoing centripetal acceleration must experience a real net inward force of magnitude <span className="font-mono text-amber-300">F_c = m v^2 / r = m ω^2 r</span>. "Centripetal force" is NOT a new mysterious force of nature; it is simply the geometric role played by one or more physical forces:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-cyan-400 font-bold block font-mono">Whirling Stone on a String</span>
            <p className="text-white/70">Tension <span className="font-mono">T</span> in the string acts as the centripetal force pulling inward.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-amber-400 font-bold block font-mono">Car Turning a Level Curve</span>
            <p className="text-white/70">Static friction <span className="font-mono">f_s</span> between tires and road prevents the car from skidding outward.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-xs">
            <span className="text-emerald-400 font-bold block font-mono">Planets and Satellites</span>
            <p className="text-white/70">Universal Gravitation <span className="font-mono">G M m / r^2</span> provides the inward centripetal acceleration.</p>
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
                  Example 9.1 • Whirling Stone Acceleration (NCERT Classic)
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Calculating Acceleration from Revolution Count and Time
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A stone tied to the end of a string 80 cm long is whirled in a horizontal circle with a constant speed. If the stone makes 14 revolutions in 25 seconds, what is the magnitude and direction of its acceleration? (Take <span className="font-mono">π = 22/7</span>).
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Frequency and Angular Velocity</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\nu = \\frac{14\\text{ rev}}{25\\text{ s}} = 0.56\\text{ rev/s (or Hz)}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\omega = 2\\pi\\nu = 2 \\times \\frac{22}{7} \\times \\frac{14}{25} = \\frac{44 \\times 2}{25} = \\frac{88}{25} = 3.52\\text{ rad/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Radius in SI Units</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('r = 80\\text{ cm} = 0.80\\text{ m}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Calculate Centripetal Acceleration</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_c = \\omega^2 r = (3.52)^2 \\times 0.80 = 12.3904 \\times 0.80 \\approx 9.91\\text{ m/s}^2', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The acceleration has magnitude ≈ 9.91 m/s² and is directed radially inward along the string toward the center of the circle.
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
                  Example 9.2 • Speed Change vs Velocity Change Across Half Orbit
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Distinguishing Scalar Difference Δ|v| from Vector Difference |Δv|
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A racing car completes half a lap on a circular track of radius <span className="font-mono text-cyan-300">R</span> at constant speed <span className="font-mono text-amber-300">v</span>. Determine: (a) the change in its speed, (b) the magnitude of the change in its velocity vector, and (c) its average acceleration over this half lap.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Change in Scalar Speed</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta |\\vec{v}| = v_{\\text{final}} - v_{\\text{initial}} = v - v = 0', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Change in Vector Velocity |Δv|</span>
                  <p>At the bottom moving right: <span className="font-mono">v_i = vî</span>. At the top moving left: <span className="font-mono">v_f = -vî</span>.</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i = (-v\\hat{i}) - (v\\hat{i}) = -2v\\hat{i}', true) }} />
                  <div dangerouslySetInnerHTML={{ __html: renderMath('|\\Delta\\vec{v}| = 2v', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Average Acceleration Vector</span>
                  <p>Time for half a lap is <span className="font-mono">Δt = π R / v</span>:</p>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_{\\text{avg}} = \\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{2v}{\\pi R / v} = \\frac{2v^2}{\\pi R}', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Change in speed is exactly 0, but change in velocity is 2v. Average acceleration is 2v² / (πR).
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
                  Example 9.3 • Geostationary Orbital Kinematics
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Orbital Speed and Centripetal Acceleration of a Communication Satellite
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A geostationary satellite orbits Earth at orbital radius <span className="font-mono text-cyan-300">r = 4.22 × 10^7 m</span> with an orbital period of exactly 1 sidereal day (<span className="font-mono text-amber-300">T = 86400 s</span>). Find its orbital speed and its centripetal acceleration.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Orbital Speed</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('v = \\frac{2\\pi r}{T} = \\frac{2 \\times 3.1416 \\times 4.22 \\times 10^7\\text{ m}}{86400\\text{ s}} \\approx 3069\\text{ m/s} \\approx 3.07\\text{ km/s}', true) }} />

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Centripetal Acceleration</span>
                  <div dangerouslySetInnerHTML={{ __html: renderMath('a_c = \\frac{v^2}{r} = \\frac{(3069)^2}{4.22 \\times 10^7} \\approx \\frac{9.419 \\times 10^6}{4.22 \\times 10^7} \\approx 0.223\\text{ m/s}^2', true) }} />

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The satellite cruises at 3.07 km/s with an inward centripetal acceleration of 0.223 m/s² provided entirely by Earth's gravity at that altitude.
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
              Section 08 • Common Traps in Uniform Circular Motion
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Since speed is constant, acceleration is zero."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Speed is constant, but velocity is continuously rotating. Centripetal acceleration <span className="font-mono">a_c = v^2/r ≠ 0</span> is always present in circular motion.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Centripetal acceleration is a constant vector."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                While its magnitude <span className="font-mono">v^2/r</span> is constant, its direction continuously rotates to always point toward the center. Because its direction changes, <span className="font-mono">a_c</span> is NOT a constant vector.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#120F08] to-[#080C1F] border border-amber-500/30 shadow-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">
            <Award className="w-4 h-4" />
            <span>Module 09 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Kinematic Links:</strong> <span className="font-mono text-cyan-300">ω = 2π/T = 2πν</span>, and linear speed <span className="font-mono text-amber-300">v = ω r</span>.
            </p>
            <p>
              • <strong>Centripetal Acceleration:</strong> <span className="font-mono text-amber-300">a_c = v² / r = ω^2 r = vω</span>. Vector form: <span className="font-mono text-emerald-300">a_c = -ω^2r</span> (directed radially inward).
            </p>
            <p>
              • <strong>Vector vs Scalar:</strong> Speed is constant, but velocity vector and acceleration vector continuously rotate.
            </p>
            <p>
              • <strong>Over Half Lap:</strong> Speed change is <span className="font-mono text-amber-300">Δv = 0</span>, but velocity vector change is <span className="font-mono text-rose-300">|Δv| = 2v</span>.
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
                  {isCompleted ? 'Module Completed — Chapter 3 Detailed Read Finished!' : "You've finished Module 09."}
                </h4>
                <p className="text-[12px] sm:text-[12.5px] text-white/70">
                  {isCompleted
                    ? 'All 9 modules completed! Proceed to Chapter 3 IMP Questions and Formulas.'
                    : "Mark this final module complete to finalize your reading progress."}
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
                <span>Previous: Module 08 • Projectile Motion</span>
              </button>
            ) : (
              <div />
            )}

            {hasNextConcept && onNextConcept ? (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-[13px] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Next Module</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>All 9 Modules Ready for Practice</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
