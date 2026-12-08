import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Award,
  Crown,
  Flame,
  Snowflake,
  TrendingUp,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Cpu
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { CarnotCycleLab } from './CarnotCycleLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function CarnotEngineDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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

  const FAQS = [
    {
      q: 'Why can never any real engine achieve the Carnot efficiency?',
      a: 'A real engine involves finite piston speed (generating turbulence and shockwaves), mechanical friction between rings and cylinder walls, and finite temperature gradients across heat exchangers. Every one of these irreversible mechanisms creates entropy, reducing work output below the Carnot ceiling.'
    },
    {
      q: 'Does Carnot efficiency depend on the working substance (e.g. ideal gas vs steam vs refrigerant)?',
      a: 'Strictly NO! By Carnot’s Second Corollary, all reversible engines operating between the same two temperatures have identical efficiencies η = 1 - T_C/T_H, whether the working fluid is ideal helium, saturated steam, a real hydrocarbon, or radiation (photon gas).'
    },
    {
      q: 'Why is it more effective to lower T_C by 10 K than to raise T_H by 10 K?',
      a: 'Compare the partial derivatives: ∂η/∂T_H = T_C / T_H^2, while |∂η/∂T_C| = 1 / T_H. Since T_C < T_H, 1/T_H > T_C/T_H^2. Lowering the sink temperature always yields a larger fractional boost in thermal efficiency.'
    },
    {
      q: 'Can Carnot efficiency ever equal 1 (100%)?',
      a: 'Only if T_C = 0 K (absolute zero). But according to the Third Law of Thermodynamics (Nernst Heat Theorem), absolute zero cannot be reached in any finite number of thermodynamic operations. Hence, η < 1 strictly.'
    },
    {
      q: 'What is the physical meaning of the ratio Q_C / Q_H = T_C / T_H?',
      a: 'It proves that in a reversible cycle, entropy is strictly conserved: ΔS_cycle = -Q_H/T_H + Q_C/T_C = 0. The heat discarded is proportional to the sink temperature, preserving the thermodynamic entropy balance.'
    },
    {
      q: 'How does a Carnot refrigerator behave as T_C approaches 0 K?',
      a: 'The COP β = T_C / (T_H - T_C) approaches 0. This means the mechanical work W = Q_C / β required to extract even an infinitesimal microjoule of heat diverges to infinity, making cooling near 0 K exponentially harder.'
    },
    {
      q: 'Why must heat addition and heat rejection in a Carnot cycle be isothermal?',
      a: 'Because heat transfer across a finite temperature difference (ΔT > 0) is intrinsically irreversible! To maintain complete reversibility, heat must flow between system and reservoirs only across an infinitesimal temperature difference (dT → 0), requiring isothermal conditions.'
    },
    {
      q: 'Why does the area under the P-V curve for Stage 2 (adiabatic expansion) equal the area for Stage 4 (adiabatic compression)?',
      a: 'Because W_BC = nR(T_H - T_C)/(γ - 1) and W_DA = -nR(T_H - T_C)/(γ - 1). The two adiabatic work terms cancel out exactly (W_BC + W_DA = 0), so the net work of the entire Carnot cycle is delivered purely by the difference between isothermal expansion and compression: W_net = W_AB + W_CD = Q_H - Q_C.'
    },
    {
      q: 'What defines the Kelvin absolute thermodynamic temperature scale?',
      a: 'Lord Kelvin defined temperature ratio fundamentally through Carnot heat ratios: T_1 / T_2 ≡ |Q_1| / |Q_2|. This definition is completely independent of the thermometric properties of any physical substance.'
    },
    {
      q: 'How does the Otto cycle of a gasoline engine differ from the Carnot cycle?',
      a: 'The Otto cycle replaces the two reversible isothermal steps with two reversible isochoric (constant volume) combustion and exhaust steps. Because heat is absorbed across a continuous range of temperatures rather than at a single maximum T_H, the Otto efficiency η_Otto = 1 - 1/r^(γ-1) is strictly lower than Carnot efficiency between the same extreme temperatures.'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: HISTORICAL & PHYSICAL MOTIVATION ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Motivation: The Ultimate Thermodynamic Ceiling
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Sadi Carnot (1824) and the Absolute Limit of Engine Efficiency
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1824, a 28-year-old French military engineer named Nicolas Léonard Sadi Carnot published a 118-page monograph entitled <em>"Reflections on the Motive Power of Fire"</em>. Carnot asked a profound question that had baffled all industrial engineers of the steam age:
        </p>
        <blockquote className="border-l-2 border-amber-400 pl-4 py-2 italic text-amber-200 text-xs sm:text-sm font-sans bg-amber-500/5 rounded-r-xl">
          "Is the improvement of heat engines subject to indefinite advancement, or is there an impassable barrier assigned by the laws of nature beyond which human ingenuity cannot pass?"
        </blockquote>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Carnot proved that there exists an absolute, unyielding thermodynamic speed limit. Even with frictionless bearings, perfect insulation, and infinite time, no heat engine operating between two temperatures <span className="font-mono text-amber-300">T_H</span> and <span className="font-mono text-cyan-300">T_C</span> can ever surpass the efficiency of a <strong>Carnot Engine</strong>.
        </p>
      </section>

      {/* ── SECTION 02: THE FOUR STAGES OF THE CARNOT CYCLE ─────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Anatomical Breakdown: The 4 Reversible Stages
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Four Movements of the Perfect Thermodynamic Symphony
        </h2>

        {/* Stage 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/30 font-sans space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400 font-mono text-sm flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs">1</span>
              Stage A → B: Reversible Isothermal Expansion (at T_H)
            </span>
            <span className="text-xs font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Hot Reservoir</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            The cylinder base is placed in thermal contact with the hot reservoir at <span className="font-mono text-amber-300">T_H</span>. Gas expands quasi-statically from <span className="font-mono text-amber-300">V_A</span> to <span className="font-mono text-amber-300">V_B</span>, absorbing heat <span className="font-mono text-amber-300">Q_H</span> while temperature remains strictly constant:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs" dangerouslySetInnerHTML={{ __html: renderMath('Q_H = W_{AB} = n R T_H \\ln\\left(\\frac{V_B}{V_A}\\right), \\quad \\Delta U_{AB} = 0') }} />
        </div>

        {/* Stage 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-purple-500/30 font-sans space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-purple-400 font-mono text-sm flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs">2</span>
              Stage B → C: Reversible Adiabatic Expansion (T_H → T_C)
            </span>
            <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">Insulated Base</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            The cylinder base is moved to an insulating stand. The gas continues to expand quasi-statically and reversibly from <span className="font-mono text-purple-300">V_B</span> to <span className="font-mono text-purple-300">V_C</span> with zero heat transfer (<InlineMath math="Q = 0" />), cooling from <span className="font-mono text-amber-300">T_H</span> down to <span className="font-mono text-cyan-300">T_C</span>. <em>Crucial Note:</em> Because this adiabatic expansion is fully reversible, it is strictly <strong>isentropic</strong>: <InlineMath math="\Delta S_{\text{gas}} = \int \frac{\delta Q_{\text{rev}}}{T} = 0" /> (an irreversible adiabatic path would generate entropy):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5" dangerouslySetInnerHTML={{ __html: renderMath('T_H V_B^{\\gamma - 1} = T_C V_C^{\\gamma - 1}') }} />
            <div className="p-3 rounded-lg bg-black/40 border border-white/5" dangerouslySetInnerHTML={{ __html: renderMath('W_{BC} = \\frac{n R (T_H - T_C)}{\\gamma - 1}') }} />
          </div>
        </div>

        {/* Stage 3 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/30 font-sans space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-cyan-400 font-mono text-sm flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center text-xs">3</span>
              Stage C → D: Reversible Isothermal Compression (at T_C)
            </span>
            <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">Cold Sink</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            The cylinder base is placed on the cold reservoir at <span className="font-mono text-cyan-300">T_C</span>. The gas is compressed quasi-statically from <span className="font-mono text-cyan-300">V_C</span> to <span className="font-mono text-cyan-300">V_D</span>, discarding waste heat <span className="font-mono text-cyan-300">Q_C</span>:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs" dangerouslySetInnerHTML={{ __html: renderMath('Q_C = -W_{CD} = n R T_C \\ln\\left(\\frac{V_C}{V_D}\\right), \\quad \\Delta U_{CD} = 0') }} />
        </div>

        {/* Stage 4 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-blue-500/30 font-sans space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-blue-400 font-mono text-sm flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-xs">4</span>
              Stage D → A: Reversible Adiabatic Compression (T_C → T_H)
            </span>
            <span className="text-xs font-mono text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Insulated Base</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            The cylinder is returned to the insulating stand and compressed quasi-statically and reversibly from <span className="font-mono text-blue-300">V_D</span> back to <span className="font-mono text-amber-300">V_A</span>, heating it from <span className="font-mono text-cyan-300">T_C</span> back to <span className="font-mono text-amber-300">T_H</span> isentropically (<InlineMath math="\Delta S_{\text{gas}} = 0" />):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5" dangerouslySetInnerHTML={{ __html: renderMath('T_C V_D^{\\gamma - 1} = T_H V_A^{\\gamma - 1}') }} />
            <div className="p-3 rounded-lg bg-black/40 border border-white/5" dangerouslySetInnerHTML={{ __html: renderMath('W_{DA} = -\\frac{n R (T_H - T_C)}{\\gamma - 1} = -W_{BC}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MATHEMATICAL DERIVATION OF EFFICIENCY ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Step-by-Step Derivation of Carnot Efficiency
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2 flex-wrap">
          Proving <InlineMath math="\eta = 1 - \frac{T_C}{T_H}" /> from First Principles
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm">
          <p className="text-white/80 leading-relaxed">
            1. Notice first that the adiabatic work terms cancel out exactly:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{net}} = W_{AB} + W_{BC} + W_{CD} + W_{DA} = W_{AB} + W_{CD} = Q_H - Q_C') }} />

          <p className="text-white/80 leading-relaxed">
            2. Divide the two adiabatic equations (Stage 2 and Stage 4):
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{T_H V_B^{\\gamma - 1}}{T_H V_A^{\\gamma - 1}} = \\frac{T_C V_C^{\\gamma - 1}}{T_C V_D^{\\gamma - 1}} \\implies \\left(\\frac{V_B}{V_A}\\right)^{\\gamma - 1} = \\left(\\frac{V_C}{V_D}\\right)^{\\gamma - 1} \\implies \\frac{V_B}{V_A} = \\frac{V_C}{V_D}') }} />

          <p className="text-white/80 leading-relaxed">
            3. Substitute this identical volume ratio into the heat ratio <span className="font-mono text-amber-300">Q_C / Q_H</span>:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{Q_C}{Q_H} = \\frac{n R T_C \\ln(V_C / V_D)}{n R T_H \\ln(V_B / V_A)} = \\frac{T_C}{T_H}') }} />

          <p className="text-white/80 leading-relaxed">
            4. Therefore, the thermal efficiency simplifies to the famous universal Carnot formula:
          </p>
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-amber-500/40 text-center font-mono text-base sm:text-lg text-amber-300 font-bold">
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta_{\\text{Carnot}} = 1 - \\frac{Q_C}{Q_H} = 1 - \\frac{T_C}{T_H} = \\frac{T_H - T_C}{T_H}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: CARNOT'S THEOREM & COROLLARIES ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Carnot's Theorem & Foundational Corollaries
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Two Universal Laws of Maximum Efficiency
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
              <Crown className="w-4 h-4" />
              <span>Carnot's Theorem (Theorem 1)</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              No heat engine operating between two given constant-temperature reservoirs can be more efficient than a reversible Carnot engine operating between the exact same two reservoirs:
            </p>
            <div className="p-2 rounded bg-black/40 border border-white/5 font-mono text-amber-300" dangerouslySetInnerHTML={{ __html: renderMath('\\eta_{\\text{irreversible}} \\le \\eta_{\\text{reversible}} = 1 - \\frac{T_C}{T_H}') }} />
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono text-sm">
              <Award className="w-4 h-4" />
              <span>Carnot's Corollary (Theorem 2)</span>
            </div>
            <p className="text-white/80 leading-relaxed">
              All reversible engines operating between the same two thermal reservoirs possess <strong>identical efficiency</strong>, regardless of the working substance (air, helium, steam, or blackbody photon gas):
            </p>
            <div className="p-2 rounded bg-black/40 border border-white/5 font-mono text-cyan-300" dangerouslySetInnerHTML={{ __html: renderMath('\\eta_{\\text{rev, gas}} = \\eta_{\\text{rev, steam}} = \\eta_{\\text{rev, photon}} = 1 - \\frac{T_C}{T_H}') }} />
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
          Master 4-Stage Carnot Cycle Simulator & Stepper
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Step through all 4 thermodynamic stages, watch the cylinder move between the Hot Reservoir, Insulated Stand, and Cold Sink, track the animated indicator state point on the P–V curve, and compare against real internal combustion engines:
        </p>

        <CarnotCycleLab />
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
          Carnot Numericals & Sensitivity Optimization
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Efficiency Optimization Comparison</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Hallmark</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A Carnot engine operates between <span className="font-mono text-amber-300">T_H = 600 K</span> and <span className="font-mono text-cyan-300">T_C = 300 K</span>. An engineer wants to raise its efficiency by modifying one reservoir by <span className="font-mono text-amber-300">50 K</span>. Calculate the new efficiency if: (a) Source temperature is increased to <span className="font-mono text-amber-300">650 K</span>, (b) Sink temperature is decreased to <span className="font-mono text-cyan-300">250 K</span>. Which option is more effective?
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p className="flex items-center gap-1.5 flex-wrap">
              <span>Initial Efficiency:</span>
              <InlineMath math="\eta_0 = 1 - \frac{300}{600} = 0.500 = 50.0\%" />.
            </p>
            <p>1. <strong>Case (a): Raising T_H to 650 K:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta_a = 1 - \\frac{300}{650} = 1 - 0.4615 = 0.5385 = 53.85\\%') }} />
            <p>2. <strong>Case (b): Lowering T_C to 250 K:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta_b = 1 - \\frac{250}{600} = 1 - 0.4167 = 0.5833 = 58.33\\%') }} />
            <span className="text-emerald-400 font-bold block">Conclusion: Lowering T_C by 50 K produces a 8.33% efficiency gain, compared to only 3.85% gained by raising T_H. Lowering sink temperature is far more effective!</span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Work Output & Waste Heat Balance</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Calorimetry & Cycle Coupling</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A Carnot engine absorbs <span className="font-mono text-amber-300">1000 kJ</span> of heat per minute from a furnace at <span className="font-mono text-amber-300">827°C</span> and rejects heat to a river at <span className="font-mono text-cyan-300">27°C</span>. Calculate: (a) Thermal efficiency, (b) Mechanical power delivered in kW, (c) Heat discarded to river per minute.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Convert to Absolute Temperatures:</strong></p>
            <p className="flex items-center gap-2 flex-wrap">
              <InlineMath math="T_H = 827 + 273.15 = 1100.15 \approx 1100\text{ K}" />
              <span>;</span>
              <InlineMath math="T_C = 27 + 273.15 = 300.15 \approx 300\text{ K}" />
            </p>
            <p>2. <strong>Carnot Efficiency:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta = 1 - \\frac{T_C}{T_H} = 1 - \\frac{300}{1100} = 1 - \\frac{3}{11} = \\frac{8}{11} \\approx 0.7273 = 72.73\\%') }} />
            <p>3. <strong>Power Output:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\dot{W} = \\eta \\dot{Q}_H = \\frac{8}{11} \\times \\frac{1000\\text{ kJ}}{60\\text{ s}} = \\frac{8000}{660} = 12.12\\text{ kW}') }} />
            <p>4. <strong>Heat Discarded:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\dot{Q}_C = \\dot{Q}_H (1 - \\eta) = 1000\\text{ kJ} \\times \\frac{3}{11} = 272.7\\text{ kJ/min}') }} />
            <span className="text-emerald-400 font-bold flex items-center gap-2 flex-wrap">
              <span>Final Result:</span>
              <InlineMath math="\eta = 72.73\%" />
              <span>; Power = 12.12 kW ; Waste heat = 272.7 kJ/min.</span>
            </span>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: GRAND CHAPTER SYNTHESIS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Grand Chapter Synthesis
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Master Comparison: First Law vs Second Law vs All Thermodynamic Paths
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-[#0D132D] text-white/90">
              <tr>
                <th className="p-3 border-b border-white/10">Process</th>
                <th className="p-3 border-b border-white/10">Constraint</th>
                <th className="p-3 border-b border-white/10">Work <span className="font-mono">W</span></th>
                <th className="p-3 border-b border-white/10">Heat <span className="font-mono">Q</span></th>
                <th className="p-3 border-b border-white/10"><InlineMath math="\Delta U" /></th>
                <th className="p-3 border-b border-white/10"><InlineMath math="\Delta S_{\text{gas}}" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#060916]">
              <tr>
                <td className="p-3 text-blue-300 font-bold">Isochoric</td>
                <td className="p-3 font-mono text-white/70">V = const</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_v \Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_v \Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_v \ln(T_f/T_i)" /></td>
              </tr>
              <tr>
                <td className="p-3 text-amber-300 font-bold">Isobaric</td>
                <td className="p-3 font-mono text-white/70">P = const</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="P \Delta V = n R \Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_p \Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_v \Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n C_p \ln(T_f/T_i)" /></td>
              </tr>
              <tr>
                <td className="p-3 text-cyan-300 font-bold">Isothermal</td>
                <td className="p-3 font-mono text-white/70">T = const</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n R T \ln(V_f/V_i)" /></td>
                <td className="p-3 font-mono text-white/70">W</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="n R \ln(V_f/V_i)" /></td>
              </tr>
              <tr>
                <td className="p-3 text-purple-300 font-bold">Adiabatic</td>
                <td className="p-3 font-mono text-white/70">Q = 0</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="\frac{P_i V_i - P_f V_f}{\gamma - 1}" /></td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70">-W</td>
                <td className="p-3 font-mono text-white/70">0</td>
              </tr>
              <tr>
                <td className="p-3 text-emerald-300 font-bold">Carnot Cycle</td>
                <td className="p-3 font-mono text-white/70">Closed Reversible</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="Q_H (1 - T_C/T_H)" /></td>
                <td className="p-3 font-mono text-white/70">Q_H - Q_C</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70">0</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 08: 10 CONCEPTUAL SELF-CHECK QUESTIONS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • 10 Conceptual Self-Check Questions
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Test Your Deep Conceptual Mastery
        </h2>
        <p className="text-xs sm:text-sm text-white/70 font-sans">
          Click on any question to reveal its rigorous physical justification:
        </p>

        <div className="space-y-3 font-sans">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-[#090D22] overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-white/5 transition"
                >
                  <span className="text-xs sm:text-sm font-bold text-white/90 flex items-center gap-2.5">
                    <span className="font-mono text-amber-400 text-xs">Q{index + 1}.</span>
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/50 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-4 pt-1 border-t border-white/5 bg-black/30 text-xs text-white/80 leading-relaxed">
                    <strong className="text-emerald-400 font-mono block mb-1">Answer & Physics Rationale:</strong>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER COMPLETION & CONGRATULATIONS ─────────────────── */}
      <section className="space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-emerald-500/20 border border-amber-500/40 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20">
            <Crown className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-heading">
            Congratulations! You Have Mastered Thermodynamics
          </h3>
          <p className="text-xs sm:text-sm text-white/85 font-sans max-w-2xl mx-auto leading-relaxed">
            You have journeyed from microscopic temperature and the Zeroth Law, through First Law energy conservation, gas heat capacities, and state spaces, all the way to entropy generation, the Second Law, and the Carnot ceiling.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10"
            >
              ← Previous: Reversible & Irreversible Processes
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold border-emerald-400 shadow-lg shadow-emerald-500/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-950" />
                {isCompleted ? 'Chapter 11 Completed' : 'Complete Chapter 11'}
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
