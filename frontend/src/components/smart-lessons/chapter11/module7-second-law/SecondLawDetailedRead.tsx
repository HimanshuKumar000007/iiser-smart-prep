import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Snowflake,
  ShieldAlert,
  ArrowDownRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { HeatEngineLab } from './HeatEngineLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SecondLawDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL MOTIVATION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Motivation: The Arrow of Time
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Can't Heat Spontaneously Flow Backwards?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The First Law of Thermodynamics is a statement of strict energy conservation: <span className="font-mono text-amber-300"><InlineMath math="\Delta U = Q - W" /></span>. However, the First Law is completely blind to the <strong>direction</strong> of natural processes.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a hot cup of coffee cooling down to room temperature. Energy is conserved as heat radiates into the surrounding air. But would the coffee ever spontaneously extract thermal energy from the cooler room air and heat itself back to boiling? The First Law would not object—energy would remain conserved! Yet in billions of years of cosmic history, such an event has never occurred.
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 font-sans text-xs sm:text-sm text-amber-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <ShieldAlert className="w-4 h-4" />
            <span>The Fundamental Deficiency of the First Law</span>
          </div>
          <p className="text-white/80 leading-relaxed">
            The First Law permits any process where <span className="font-mono text-amber-300"><InlineMath math="\Delta E_{\text{universe}} = 0" /></span>. It cannot explain why spontaneous processes are irreversibly unidirectional. We require an entirely new, foundational principle: <strong>The Second Law of Thermodynamics</strong>.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: THE TWO CLASSICAL STATEMENTS ────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Formal Axioms: Kelvin-Planck & Clausius
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Two Formulations of the Same Universal Truth
        </h2>

        {/* Kelvin-Planck Statement */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-amber-400 font-heading">Kelvin-Planck Formulation (Engine Focus)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Work & Heat</span>
          </div>
          <blockquote className="border-l-2 border-amber-400 pl-4 py-1 italic text-white/90 text-xs sm:text-sm">
            "It is impossible to construct a heat engine operating in a cycle whose sole result is the absorption of heat from a single thermal reservoir and the complete conversion of this heat into an equivalent amount of mechanical work."
          </blockquote>
          <p className="text-xs text-white/70 leading-relaxed">
            <strong>Physical Meaning:</strong> No heat engine can have <span className="font-mono text-amber-300"><InlineMath math="\eta = 100\%" /></span>. Every cyclic engine <em>must</em> dump a finite amount of waste heat (<span className="font-mono text-rose-400">Q_C &gt; 0</span>) into a lower-temperature sink. A machine that converts all absorbed heat to work without rejection is called a <strong>Perpetual Motion Machine of the Second Kind (PMM2)</strong>, and is strictly physically impossible.
          </p>
        </div>

        {/* Clausius Statement */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-cyan-400 font-heading">Clausius Formulation (Refrigerator Focus)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Thermal Flow</span>
          </div>
          <blockquote className="border-l-2 border-cyan-400 pl-4 py-1 italic text-white/90 text-xs sm:text-sm">
            &quot;It is impossible to construct a cyclical device whose sole result is the transfer of heat from a cooler body to a hotter body.&quot;
          </blockquote>
          <p className="text-xs text-white/70 leading-relaxed">
            <strong>Physical Meaning:</strong> Heat cannot spontaneously climb uphill against a temperature gradient. To pump heat from a cold interior to a warmer exterior (as in an air conditioner or refrigerator), you must continuously supply external mechanical/electrical work (<span className="font-mono text-cyan-300"><InlineMath math="W_{\text{in}} > 0" /></span>).
          </p>
        </div>

        {/* Proof of Equivalence */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-purple-500/20 font-sans space-y-3">
          <h4 className="text-sm font-bold text-purple-400 uppercase tracking-wider font-mono">
            IISER Proof: Equivalence of Kelvin-Planck and Clausius
          </h4>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Although framed differently, the Kelvin-Planck and Clausius statements are mathematically and logically <strong>identical</strong>. A violation of either one immediately violates the other:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="font-bold text-amber-300">Violating Clausius implies violating Kelvin-Planck:</span>
              <p className="text-white/70">
                Suppose a perfect refrigerator transfers heat <span className="font-mono text-amber-300">Q_C</span> from cold to hot with <span className="font-mono text-amber-300">W = 0</span>. Couple this with a normal heat engine drawing <span className="font-mono text-amber-300">Q_H</span> from hot, producing <span className="font-mono text-amber-300">W</span>, and dumping <span className="font-mono text-amber-300">Q_C</span> to cold. The net composite machine extracts <span className="font-mono text-amber-300">Q_H - Q_C</span> from a single hot reservoir and delivers net work <span className="font-mono text-amber-300">W = Q_H - Q_C</span> with zero heat rejected anywhere—violating Kelvin-Planck!
              </p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="font-bold text-cyan-300">Violating Kelvin-Planck implies violating Clausius:</span>
              <p className="text-white/70">
                Suppose a 100% efficient engine extracts <span className="font-mono text-cyan-300">Q_H</span> from a hot reservoir and produces <span className="font-mono text-cyan-300">W = Q_H</span> with zero rejection. Use this work output <span className="font-mono text-cyan-300">W</span> to drive an ordinary refrigerator that extracts <span className="font-mono text-cyan-300">Q_C</span> from a cold body and delivers <span className="font-mono text-cyan-300">Q_H' = Q_C + W</span> to the hot body. The net combined device extracts <span className="font-mono text-cyan-300">Q_C</span> from the cold body and transfers it to the hot body with zero net external work—violating Clausius!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: HEAT ENGINES & THERMAL EFFICIENCY ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Mechanics of Heat Engines: Energy Flow & Efficiency
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Extracting Useful Work From Temperature Gradients
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A <strong>heat engine</strong> is any cyclic thermodynamic device that absorbs thermal energy <span className="font-mono text-amber-300">Q_H</span> from a high-temperature source at <span className="font-mono text-amber-300">T_H</span>, performs mechanical work <span className="font-mono text-emerald-400">W</span>, and discharges waste heat <span className="font-mono text-cyan-300">Q_C</span> into a low-temperature sink at <span className="font-mono text-cyan-300">T_C</span>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. First Law Energy Balance</span>
            <p className="text-white/70 leading-relaxed">
              Because the working substance returns to its initial thermodynamic state after completing one full cycle, its internal energy change is strictly zero (<span className="font-mono text-amber-300"><InlineMath math="\Delta U_{\text{cycle}} = 0" /></span>):
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = Q_{\\text{net}} = Q_H - Q_C') }} />
            <p className="text-white/60">Work generated equals heat absorbed minus heat discarded.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Thermal Efficiency (\eta)</span>
            <p className="text-white/70 leading-relaxed">
              Efficiency measures what fraction of the purchased thermal energy (<span className="font-mono text-amber-300">Q_H</span>) is converted into desired mechanical output (<span className="font-mono text-emerald-300">W</span>):
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta = \\frac{\\text{Work Output}}{\\text{Heat Input}} = \\frac{W}{Q_H} = \\frac{Q_H - Q_C}{Q_H} = 1 - \\frac{Q_C}{Q_H}') }} />
            <p className="text-rose-400 font-bold">Because Q_C &gt; 0 by the Second Law, \eta is strictly less than 1 (100%).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: REFRIGERATORS & HEAT PUMPS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Refrigerators & Heat Pumps (Reversed Cycles)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Pumping Heat Uphill: Coefficient of Performance (COP)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When an engine cycle is operated in reverse, external work <span className="font-mono text-cyan-300">W</span> is supplied to pump heat <span className="font-mono text-cyan-300">Q_C</span> out of a cold space and exhaust <span className="font-mono text-amber-300">Q_H = Q_C + W</span> into a warmer environment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          {/* Refrigerator */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono text-sm">
              <Snowflake className="w-4 h-4" />
              <span>Refrigerator / Air Conditioner (COP <InlineMath math="\beta" />)</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              The goal is cooling: extracting heat <span className="font-mono text-cyan-300">Q_C</span> from the cold refrigerated space.
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\beta = \\text{COP}_{\\text{ref}} = \\frac{\\text{Cooling Extracted}}{\\text{Work Input}} = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C}') }} />
            <p className="text-cyan-300">For residential refrigerators, <InlineMath math="\beta" /> typically ranges between 2.5 and 5.0 (can exceed 1!).</p>
          </div>

          {/* Heat Pump */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
              <Flame className="w-4 h-4" />
              <span>Heat Pump (COP <InlineMath math="\alpha" />)</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              The goal is space heating: delivering heat <span className="font-mono text-amber-300">Q_H</span> into a warm room from cold outdoors.
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\alpha = \\text{COP}_{\\text{hp}} = \\frac{\\text{Heat Delivered}}{\\text{Work Input}} = \\frac{Q_H}{W} = \\frac{Q_H}{Q_H - Q_C}') }} />
            <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-[11px]" dangerouslySetInnerHTML={{ __html: renderMath('\\alpha = \\frac{Q_C + W}{W} = \\beta + 1') }} />
            <p className="text-white/60">A heat pump always has a COP exactly 1 unit higher than when running as an AC!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Heat Engine & Refrigerator Thermodynamics Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Adjust reservoir temperatures <span className="font-mono text-amber-300">T_H</span> and <span className="font-mono text-cyan-300">T_C</span>, switch between Engine and Heat Pump modes, and observe the live energy Sankey flow and Carnot efficiency ceiling:
        </p>

        <HeatEngineLab />
      </section>

      {/* ── SECTION 06: SOLVED IISER IAT EXAMPLES ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Fully Solved IISER IAT Benchmark Problems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Second Law Calculations & Efficiency Bounds
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Two Heat Engines in Series</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Classic</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Two reversible engines <span className="font-mono text-amber-300">A</span> and <span className="font-mono text-cyan-300">B</span> operate in series. Engine A absorbs heat from a reservoir at <span className="font-mono text-amber-300">T_1 = 900 K</span> and rejects heat into an intermediate reservoir at <span className="font-mono text-purple-300">T_2</span>. Engine B absorbs the heat rejected by Engine A and exhausts into a cold sink at <span className="font-mono text-cyan-300">T_3 = 400 K</span>. Calculate <span className="font-mono text-purple-300">T_2</span> if: (a) Both engines produce equal work (<span className="font-mono text-amber-300"><InlineMath math="W_A = W_B" /></span>), (b) Both engines operate at equal thermal efficiency (<span className="font-mono text-amber-300"><InlineMath math="\eta_A = \eta_B" /></span>).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Case (a): Equal Work Output (<span className="font-mono text-amber-300"><InlineMath math="W_A = W_B" /></span>):</strong></p>
            <p>For reversible engines, <span className="font-mono text-amber-300"><InlineMath math="W \propto (T_{\text{hot}} - T_{\text{cold}})" /></span> when normalized to entropy flow:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_1 - T_2 = T_2 - T_3 \\implies 2 T_2 = T_1 + T_3 \\implies T_2 = \\frac{900 + 400}{2} = 650\\text{ K}') }} />
            <p>2. <strong>Case (b): Equal Efficiencies (<span className="font-mono text-cyan-300"><InlineMath math="\eta_A = \eta_B" /></span>):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('1 - \\frac{T_2}{T_1} = 1 - \\frac{T_3}{T_2} \\implies \\frac{T_2}{T_1} = \\frac{T_3}{T_2} \\implies T_2^2 = T_1 T_3') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_2 = \\sqrt{T_1 T_3} = \\sqrt{900 \\times 400} = \\sqrt{360,000} = 600\\text{ K}') }} />
            <span className="text-emerald-400 font-bold block">Final Result: (a) Equal work: T_2 = 650 K (Arithmetic Mean); (b) Equal efficiency: T_2 = 600 K (Geometric Mean).</span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Refrigerator Freezing Ice</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Practical Calorimetry Link</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A refrigerator with a coefficient of performance <span className="font-mono text-cyan-300"><InlineMath math="\beta = 5.0" /></span> converts <span className="font-mono text-amber-300">2.0 kg</span> of water at <span className="font-mono text-amber-300">20°C</span> into ice at <span className="font-mono text-cyan-300">-10°C</span> in <span className="font-mono text-purple-300">1 hour</span>. Given specific heat of water <span className="font-mono text-white/70"><InlineMath math="c_w = 4200\text{ J/(kg}\cdot\text{K)}" /></span>, latent heat of fusion <span className="font-mono text-white/70"><InlineMath math="L_f = 3.36 \times 10^5\text{ J/kg}" /></span>, and specific heat of ice <span className="font-mono text-white/70"><InlineMath math="c_i = 2100\text{ J/(kg}\cdot\text{K)}" /></span>, calculate the mechanical power of the compressor motor in Watts.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Total Heat Removed from Water (<span className="font-mono text-cyan-300">Q_C</span>):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_1 = m c_w \\Delta T_1 = 2.0 \\times 4200 \\times 20 = 1.68 \\times 10^5\\text{ J}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_2 = m L_f = 2.0 \\times 3.36 \\times 10^5 = 6.72 \\times 10^5\\text{ J}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_3 = m c_i \\Delta T_2 = 2.0 \\times 2100 \\times 10 = 0.42 \\times 10^5\\text{ J}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_C = Q_1 + Q_2 + Q_3 = (1.68 + 6.72 + 0.42) \\times 10^5 = 8.82 \\times 10^5\\text{ J}') }} />
            <p>2. <strong>Work Required:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\frac{Q_C}{\\beta} = \\frac{8.82 \\times 10^5\\text{ J}}{5.0} = 1.764 \\times 10^5\\text{ J}') }} />
            <p>3. <strong>Average Electric Power:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P = \\frac{W}{t} = \\frac{1.764 \\times 10^5\\text{ J}}{3600\\text{ s}} = 49.0\\text{ W}') }} />
            <span className="text-emerald-400 font-bold block">Final Result: Required electrical compressor power = 49.0 Watts.</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • IISER Trap Alerts & Conceptual Pitfalls
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Dangerous Misconceptions in Second Law Logic
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: "Leaving refrigerator door open cools the room"
            </span>
            <p className="text-white/70 leading-relaxed">
              Disastrous intuition! The refrigerator extracts <span className="font-mono text-cyan-300">Q_C</span> from the room, consumes electrical work <span className="font-mono text-amber-300">W</span> from the wall outlet, and exhausts <span className="font-mono text-rose-400">Q_H = Q_C + W</span> into the coils at the back. Because <span className="font-mono text-rose-400">Q_H &gt; Q_C</span>, the room <strong>heats up</strong> over time!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: "Frictionless engines can achieve 100% efficiency"
            </span>
            <p className="text-white/70 leading-relaxed">
              Completely incorrect. Even if all friction, turbulence, and heat conduction are eliminated completely, the Second Law dictates that <span className="font-mono text-rose-400">Q_C / Q_H = T_C / T_H &gt; 0</span> for any physical heat engine operating between finite reservoirs. 100% efficiency requires <span className="font-mono text-amber-300">T_C = 0 K</span>, which is unattainable.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 07 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            The Second Law of Thermodynamics dictates the directional flow of natural processes. Heat can never spontaneously flow from a colder to a hotter body (Clausius), and no cyclic engine can convert 100% of absorbed heat into mechanical work without exhausting waste heat (Kelvin-Planck). Thermal efficiency is defined by <span className="font-mono text-amber-300"><InlineMath math="\eta = 1 - Q_C/Q_H" /></span>, while refrigerators and heat pumps operate in reverse with coefficients of performance <span className="font-mono text-cyan-300"><InlineMath math="\beta = Q_C/W" /></span> and <span className="font-mono text-amber-300"><InlineMath math="\alpha = \beta + 1" /></span>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10"
            >
              ← Previous: Thermodynamic Processes & P–V Diagrams
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`px-5 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            )}
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-sans text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
              >
                Next: Reversible & Irreversible Processes
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
