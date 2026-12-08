import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Clock,
  TrendingDown,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { NewtonCoolingLab } from './NewtonCoolingLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function NewtonCoolingDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const renderMath = (latex: string, isBlock = true) => {
    try {
      return katex.renderToString(latex, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<code class="font-mono text-amber-300">{"${latex}"}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL STATEMENT ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Statement &amp; Domain of Validity
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Newton&apos;s Law of Cooling: Rate Proportional to Temperature Excess
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1701, Sir Isaac Newton published an empirical law governing the thermal relaxation of a warm body in cooler surroundings: <strong>the rate of loss of heat by a body is directly proportional to the difference in temperature between the body and its surroundings</strong>.
        </p>

        {/* Master Differential Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Newton&apos;s Law of Cooling (Differential Form)
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{dQ}{dt} = -k\' (T - T_s) \\iff \\frac{dT}{dt} = -k (T - T_s)')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <span className="font-mono text-amber-300">T</span> is instantaneous body temperature, <span className="font-mono text-amber-300">T_s</span> is constant surroundings temperature, and <span className="font-mono text-amber-300"><InlineMath math="k = \frac{k'}{mc}" /></span> is the cooling constant (s⁻¹).
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 font-sans text-xs space-y-1">
          <span className="font-bold text-amber-300 font-mono text-sm block">Strict Physical Conditions for Validity:</span>
          <ul className="list-disc list-inside space-y-1 text-white/80 pl-1">
            <li><strong>Small Temperature Difference:</strong> The excess temperature must be small compared to absolute ambient temperature (<span className="font-mono text-amber-300"><InlineMath math="T - T_s \ll T_s" /></span>, typically <span className="font-mono text-amber-300"><InlineMath math="\Delta T \lesssim 30^\circ\text{C}" /></span>).</li>
            <li><strong>Pure Convection &amp; Linear Radiation:</strong> Heat loss occurs primarily by natural convection in stagnant air along with linearized thermal radiation.</li>
            <li><strong>Lumped Capacitance:</strong> The body has high internal thermal conductivity (low Biot number <span className="font-mono text-amber-300"><InlineMath math="Bi \ll 0.1" /></span>) so that its internal temperature remains spatially uniform throughout.</li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 02: DERIVATION FROM STEFAN-BOLTZMANN ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Derivation from the Stefan-Boltzmann Radiation Law
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Newton&apos;s Linear Law Emerges from T⁴ Radiation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a body of surface area <span className="font-mono text-amber-300">A</span>, mass <span className="font-mono text-amber-300">m</span>, and specific heat <span className="font-mono text-amber-300">c</span> at absolute temperature <span className="font-mono text-amber-300">T</span> enclosed in surroundings at <span className="font-mono text-amber-300">T_s</span>. According to Stefan-Boltzmann radiation:
        </p>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Mathematical Taylor Expansion Proof
          </span>
          <p className="text-white/70">
            Let <span className="font-mono text-amber-300"><InlineMath math="\Delta T = T - T_s" /></span>, where <span className="font-mono text-amber-300"><InlineMath math="\Delta T \ll T_s" /></span>. Then <span className="font-mono text-amber-300"><InlineMath math="T = T_s + \Delta T = T_s\left(1 + \frac{\Delta T}{T_s}\right)" /></span>:
          </p>
          <div
            className="overflow-x-auto py-1 text-amber-300 font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('T^4 = T_s^4 \\left(1 + \\frac{\\Delta T}{T_s}\\right)^4 \\approx T_s^4 \\left(1 + 4\\frac{\\Delta T}{T_s}\\right) = T_s^4 + 4 T_s^3 \\Delta T')
            }}
          />
          <p className="text-white/70">
            Substituting into the net radiation equation <span className="font-mono text-amber-300"><InlineMath math="P_{\text{net}} = \varepsilon \sigma A (T^4 - T_s^4)" /></span>:
          </p>
          <div
            className="overflow-x-auto py-1 text-cyan-300 font-mono text-center font-bold text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('P_{\\text{net}} = \\epsilon \\sigma A \\left[(T_s^4 + 4 T_s^3 \\Delta T) - T_s^4\\right] = (4 \\epsilon \\sigma A T_s^3)(T - T_s)')
            }}
          />
          <p className="text-white/70">
            Since <span className="font-mono text-amber-300"><InlineMath math="dQ/dt = -P_{\text{net}} = mc \frac{dT}{dt}" /></span>:
          </p>
          <div
            className="py-1 text-emerald-300 font-mono text-center font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{dT}{dt} = -\\left(\\frac{4 \\epsilon \\sigma A T_s^3}{m c}\\right)(T - T_s) = -k (T - T_s)')
            }}
          />
          <p className="text-white/80 font-bold">
            Newton&apos;s law of cooling is thus mathematically proven to be the first-order linear Taylor expansion of the Stefan-Boltzmann law!
          </p>
        </div>
      </section>

      {/* ── SECTION 03: INTEGRATION & EXPONENTIAL DECAY ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Calculus Integration: The Exact Exponential Solution
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Analytical Temperature Decay &amp; Half-Life
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Separating variables in the differential equation:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Exact Exponential Solution
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\int_{T_0}^{T(t)} \\frac{dT}{T - T_s} = -k \\int_0^t dt \\implies \\ln\\left(\\frac{T(t) - T_s}{T_0 - T_s}\\right) = -k t')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-cyan-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('T(t) = T_s + (T_0 - T_s) e^{-k t}')
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-amber-400 font-bold font-sans block">Thermal Time Constant (τ)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\tau = \\frac{1}{k}') }} />
            <p className="text-white/50 text-[11px] font-sans">Time required for excess temperature (T - T_s) to drop by 1 - 1/e ≈ 63.2%.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold font-sans block">Thermal Half-Life (t₁/₂)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}') }} />
            <p className="text-white/50 text-[11px] font-sans">Time required for excess temperature to halve. After n half-lives, excess is (T₀ - T_s)/2ⁿ.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: NCERT AVERAGE APPROXIMATION ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • The Standard NCERT Average Rate Approximation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Algebraic Shortcut for Exam Problems
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In NCERT textbook problems and IISER IAT questions, calculating logarithmic values without a scientific calculator can be time-consuming. When cooling occurs over a small interval from <span className="font-mono text-amber-300">T_1</span> to <span className="font-mono text-amber-300">T_2</span> in time <span className="font-mono text-amber-300">\Delta t</span>, the instantaneous rate <span className="font-mono text-amber-300">dT/dt</span> is approximated by the average slope, and the temperature <span className="font-mono text-amber-300">T</span> is approximated by the arithmetic mean:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            NCERT Average Rate Formulation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{T_1 - T_2}{\\Delta t} = K \\left( \\frac{T_1 + T_2}{2} - T_s \\right)')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            Valid when the temperature drop <span className="font-mono text-cyan-300">T₁ - T₂</span> is relatively small (typically <span className="font-mono text-cyan-300">≤ 10°C</span>). For large drops, use the exact exponential formula!
          </p>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LAB ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Newton&apos;s Law of Cooling Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Adjust starting temperatures, ambient surroundings, and cooling constants. Watch the exponential decay curve plot in real time and inspect instantaneous cooling rates.
        </p>

        <NewtonCoolingLab />
      </section>

      {/* ── SECTION 06: SOLVED EXAMPLES ────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Worked Instructional Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions (IISER IAT Standards)
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Classic Cooling Interval Comparison
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              NCERT Standard
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A bowl of soup cools from 80.0°C to 70.0°C in 5.0 minutes in a room maintained at 20.0°C. Assuming Newton&apos;s law of cooling applies, calculate how much additional time it will take to cool from 70.0°C down to 60.0°C.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Apply NCERT average formula to first interval (80°C → 70°C in 5 min)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{T_1 - T_2}{\\Delta t_1} = K \\left( \\frac{T_1 + T_2}{2} - T_s \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{80.0 - 70.0}{5.0} = K \\left( \\frac{80.0 + 70.0}{2} - 20.0 \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{10.0}{5.0} = K (75.0 - 20.0) \\implies 2.0 = 55.0 K \\implies K = \\frac{2}{55}\\text{ min}^{-1}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply formula to second interval (70°C → 60°C in time Δt₂)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{70.0 - 60.0}{\\Delta t_2} = K \\left( \\frac{70.0 + 60.0}{2} - 20.0 \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{10.0}{\\Delta t_2} = K (65.0 - 20.0) = 45.0 K') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Substitute K and solve for Δt₂</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{10.0}{\\Delta t_2} = 45.0 \\times \\left( \\frac{2}{55} \\right) = \\frac{18}{11}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta t_2 = \\frac{10.0 \\times 11}{18} = \\frac{55}{9} \\approx \\mathbf{6.11\\text{ minutes}} \\quad (\\mathbf{6\\text{ min } 7\\text{ s}})') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Because the average temperature excess dropped from 55°C to 45°C, the cooling rate decreased from 2.0°C/min to 1.64°C/min, requiring 1.11 minutes longer for the same 10°C drop.
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Exact Exponential Law &amp; Half-Life
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Analytical Method
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A hot metal sphere cools from 90.0°C to 50.0°C in 10.0 minutes in ambient air at 10.0°C. Using the exact exponential cooling formula: (a) find the thermal half-life <span className="font-mono text-amber-300">t₁/₂</span>, and (b) determine the temperature of the sphere after a total of 30.0 minutes.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute initial and intermediate temperature excesses</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\theta_0 = T_0 - T_s = 90.0 - 10.0 = 80.0\\text{ K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\theta(10\\text{ min}) = T(10) - T_s = 50.0 - 10.0 = 40.0\\text{ K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Recognize the half-life relation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{\\theta(10)}{\\theta_0} = \\frac{40.0}{80.0} = \\frac{1}{2} = 0.50 \\implies \\mathbf{t_{1/2} = 10.0\\text{ minutes}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Evaluate temperature after 30.0 minutes (3 half-lives)</span>
            <p>n = 30.0 min / 10.0 min = 3 half-lives</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\theta(30) = \\frac{\\theta_0}{2^3} = \\frac{80.0}{8} = 10.0\\text{ K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T(30) = T_s + \\theta(30) = 10.0^\\circ\\text{C} + 10.0^\\circ\\text{C} = \\mathbf{20.00^\\circ\\text{C}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Determining Surroundings Temperature T_s
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Simultaneous Equations
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A liquid cools from 70.0°C to 60.0°C in 5.0 minutes, and from 60.0°C to 52.0°C in the next 5.0 minutes. Determine the temperature of the surrounding room <span className="font-mono text-amber-300">T_s</span>.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Write NCERT equation for first 5 minutes</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{70.0 - 60.0}{5.0} = K \\left( \\frac{70.0 + 60.0}{2} - T_s \\right) \\implies 2.0 = K (65.0 - T_s) \\quad \\text{--- (Eq 1)}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Write NCERT equation for second 5 minutes</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{60.0 - 52.0}{5.0} = K \\left( \\frac{60.0 + 52.0}{2} - T_s \\right) \\implies 1.6 = K (56.0 - T_s) \\quad \\text{--- (Eq 2)}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Divide (Eq 1) by (Eq 2) to eliminate K</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{2.0}{1.6} = \\frac{65.0 - T_s}{56.0 - T_s} \\implies 1.25 = \\frac{65.0 - T_s}{56.0 - T_s}') }} />
            <p>5(56.0 - T_s) = 4(65.0 - T_s) ⟹ 280.0 - 5 T_s = 260.0 - 4 T_s</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('280.0 - 260.0 = 5 T_s - 4 T_s \\implies \\mathbf{T_s = 20.00^\\circ\\text{C}}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 07: MISCONCEPTIONS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Common Misconceptions &amp; IISER IAT Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Exam Traps in Newton&apos;s Law of Cooling
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Assuming a Body Reaches Ambient in Finite Time</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Because the exponential function <span className="font-mono text-cyan-300">{'e^{-kt}'}</span> approaches zero asymptotically as <span className="font-mono text-cyan-300">t → ∞</span>, classical Newton cooling predicts it takes infinite time to reach <span className="font-mono text-amber-300">T = T_s</span> exactly. In practical experiments, ambient fluctuations bring the body to thermal equilibrium within ~5 to 7 time constants (<span className="font-mono text-amber-300">5τ</span>).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Applying Newton&apos;s Law to Red-Hot Objects</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              If an object is glowing at 800°C in a 25°C room, <span className="font-mono text-red-300">T - T_s = 775 K</span>, which is vastly larger than <span className="font-mono text-amber-300">T_s = 298 K</span>! Under these conditions, <span className="font-mono text-red-300">T⁴</span> radiation dominates completely and Newton&apos;s linear approximation fails by hundreds of percent! Use Stefan-Boltzmann <span className="font-mono text-cyan-300">{'P = \\epsilon \\sigma A(T^4 - T_s^4)'}</span> instead.
            </p>
          </div>
        </div>
      </section>

      {/* ── NAVIGATION & COMPLETION FOOTER ─────────────────────────────────── */}
      <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-heading">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleComplete}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Module 09 Completed' : 'Mark Module 09 Complete'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold border border-white/10 transition-all cursor-pointer"
            >
              Previous Module
            </button>
          )}
          <button
            onClick={() => {
              if (onToggleComplete && !isCompleted) onToggleComplete();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <span>Finish Chapter 10 Detailed Read</span>
            <CheckCircle2 className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </article>
  );
}
