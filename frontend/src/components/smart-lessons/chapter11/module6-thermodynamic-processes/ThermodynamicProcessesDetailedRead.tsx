import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RotateCw,
  TrendingDown,
  Activity,
  Flame,
  Zap
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ThermodynamicProcessesLab } from './ThermodynamicProcessesLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ThermodynamicProcessesDetailedRead({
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
            Section 01 • Physical Motivation: The Path Taken by a System
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Matter Transforms: The Four Classical Thermodynamic Paths
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A thermodynamic state variable like pressure or temperature is a single point on a coordinate grid. But physical engines, atmospheric updrafts, stars, and refrigerators do not stand still—they move continuously between equilibrium states along continuous paths. A <strong>thermodynamic process</strong> is this transition from state 1 to state 2.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Because mechanical work <span className="font-mono text-amber-300"><InlineMath math="W = \int P \, dV" /></span> and heat <span className="font-mono text-cyan-300">Q</span> are path functions, the mechanical energy delivered and the thermal fuel consumed depend completely on the specific geometric curve traced out on the <span className="font-mono text-amber-300">P–V</span> indicator diagram.
        </p>

        {/* Quasi-static concept card */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-2">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Activity className="w-4 h-4" />
            <span>The Quasi-Static Idealization</span>
          </div>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
            In order for a process to be plotted as a well-defined continuous curve on a <span className="font-mono text-amber-300">P–V</span> diagram, every intermediate state must be in thermodynamic equilibrium. This requires the process to occur <strong>infinitely slowly</strong> (quasi-statically), such that at any instant the internal pressure and temperature are strictly uniform throughout the gas volume.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: THE FOUR FUNDAMENTAL PROCESSES ──────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Mathematical Formulations of the Four Pillars
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Comparing Isochoric, Isobaric, Isothermal, and Adiabatic Processes
        </h2>

        {/* 1. Isochoric */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-blue-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-blue-400 font-heading">1. Isochoric (Isovolumetric) Process (V = const)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">dV = 0</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Occurs in a completely rigid container. Because the boundaries cannot move, the gas cannot displace any external force.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Work Done:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\int_{V_i}^{V_f} P \\, dV = 0') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Internal Energy Change:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = n C_v \\Delta T') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Heat Transferred:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('Q = \\Delta U = n C_v \\Delta T') }} />
            </div>
          </div>
        </div>

        {/* 2. Isobaric */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-amber-400 font-heading">2. Isobaric Process (P = const)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">dP = 0</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Occurs when a gas expands against a constant external load (e.g. frictionless piston loaded with a constant mass, or open-air heating).
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Work Done:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('W = P(V_f - V_i) = n R \\Delta T') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Internal Energy Change:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = n C_v \\Delta T') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Heat Transferred:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('Q = n C_p \\Delta T = \\Delta U + W') }} />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
            <strong>Key IISER Ratio:</strong> The fraction of heat converted into work during an isobaric expansion is exactly:
            <div className="my-1" dangerouslySetInnerHTML={{ __html: renderMath('\\frac{W}{Q} = \\frac{n R \\Delta T}{n C_p \\Delta T} = \\frac{C_p - C_v}{C_p} = 1 - \\frac{1}{\\gamma}') }} />
            For a monatomic gas (<span className="font-mono text-amber-300"><InlineMath math="\gamma = 5/3" /></span>), <span className="font-mono text-amber-300"><InlineMath math="W/Q = 2/5 = 40\%" /></span> of heat becomes work and <span className="font-mono text-amber-300">60%</span> raises internal energy.
          </div>
        </div>

        {/* 3. Isothermal */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-cyan-400 font-heading">3. Isothermal Process (T = const)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">dT = 0</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            The gas is maintained in quasi-static contact with a massive thermal reservoir at constant temperature <span className="font-mono text-cyan-300">T</span> through diathermic walls.
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs space-y-2">
            <span className="text-white/60">Governing Law & Work Integral:</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P V = n R T = \\text{constant} \\implies P = \\frac{n R T}{V}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\int_{V_i}^{V_f} \\frac{n R T}{V} \\, dV = n R T \\ln\\left(\\frac{V_f}{V_i}\\right) = n R T \\ln\\left(\\frac{P_i}{P_f}\\right)') }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Internal Energy Change:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = 0 \\quad (\\text{since } \\Delta T = 0)') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-white/60">Heat Transferred:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('Q = W = n R T \\ln\\left(\\frac{V_f}{V_i}\\right)') }} />
            </div>
          </div>
        </div>

        {/* 4. Adiabatic */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-purple-400 font-heading">4. Adiabatic Process (Q = 0)</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">\delta Q = 0</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Completely insulated walls (<span className="font-mono text-purple-300">Q = 0</span>) or extremely rapid expansion/compression such that zero heat has time to transfer.
          </p>

          <div className="space-y-2 text-xs">
            <span className="text-white/70 font-bold">Derivation of the Adiabatic State Equations:</span>
            <p className="text-white/70">From First Law: <span className="font-mono text-purple-300"><InlineMath math="dU = -\delta W \implies n C_v dT = -P dV" /></span>.</p>
            <p className="text-white/70">Differentiating <span className="font-mono text-purple-300">P V = n R T</span> gives <span className="font-mono text-purple-300">n R dT = P dV + V dP</span>. Combining these:</p>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5" dangerouslySetInnerHTML={{ __html: renderMath('\\frac{dP}{P} + \\gamma \\frac{dV}{V} = 0 \\implies P V^\\gamma = \\text{constant}') }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-300 font-bold">P–V Relation:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('P V^\\gamma = \\text{const}') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-300 font-bold">T–V Relation:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('T V^{\\gamma - 1} = \\text{const}') }} />
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-300 font-bold">P–T Relation:</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('P^{1-\\gamma} T^\\gamma = \\text{const}') }} />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs space-y-1">
            <span className="text-white/60">Adiabatic Work Formula:</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{ad}} = -\\Delta U = -n C_v (T_f - T_i) = \\frac{n R (T_i - T_f)}{\\gamma - 1} = \\frac{P_i V_i - P_f V_f}{\\gamma - 1}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ADIABATIC VS ISOTHERMAL SLOPES ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • IISER Hallmark: Comparison of Slopes on P–V Diagrams
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Adiabatic Curves Are Always Steeper Than Isotherms
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A perennial test question in IISER IAT involves determining which curve is an isotherm and which is an adiabat passing through the same initial point <span className="font-mono text-amber-300">(P_0, V_0)</span>. We compute the slope <span className="font-mono text-amber-300">dP/dV</span> directly:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">Isothermal Slope</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P V = C \\implies P = \\frac{C}{V}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\left(\\frac{dP}{dV}\\right)_{\\text{iso}} = -\\frac{C}{V^2} = -\\frac{P}{V}') }} />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="font-bold text-purple-400 font-mono text-sm block">Adiabatic Slope</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P V^\\gamma = C \\implies P = \\frac{C}{V^\\gamma}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\left(\\frac{dP}{dV}\\right)_{\\text{ad}} = -\\gamma \\frac{C}{V^{\\gamma+1}} = -\\gamma \\frac{P}{V}') }} />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs sm:text-sm text-purple-200 font-sans space-y-2">
          <div className="flex items-center gap-2 font-bold text-purple-300">
            <TrendingDown className="w-4 h-4" />
            <span>Rigorous Conclusion:</span>
          </div>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\left(\\frac{dP}{dV}\\right)_{\\text{ad}} = \\gamma \\times \\left(\\frac{dP}{dV}\\right)_{\\text{iso}}') }} />
          <p className="text-white/80">
            Since <span className="font-mono text-amber-300"><InlineMath math="\gamma > 1" /></span> for any real gas (1.67 for monatomic, 1.40 for diatomic), the adiabatic curve has a strictly larger negative gradient. Consequently:
          </p>
          <ul className="list-disc list-inside space-y-1 text-white/70">
            <li><strong>During Expansion:</strong> The adiabat drops <em>below</em> the isotherm. Thus, isothermal work exceeds adiabatic work: <span className="font-mono text-cyan-300"><InlineMath math="W_{\text{iso}} > W_{\text{ad}}" /></span>.</li>
            <li><strong>During Compression:</strong> The adiabat rises <em>above</em> the isotherm. Thus, more work must be done on the gas adiabatically: <span className="font-mono text-purple-300"><InlineMath math="|W_{\text{ad}}| > |W_{\text{iso}}|" /></span>.</li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 04: POLYTROPIC PROCESSES ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Advanced Concept: The General Polytropic Process (PV^x = const)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Unifying All Processes Under One Master Index x
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Any quasi-static process can be generalized as <span className="font-mono text-amber-300">P V^x = constant</span>, where <span className="font-mono text-amber-300">x</span> is the polytropic exponent:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-[#0D132D] text-white/90">
              <tr>
                <th className="p-3 border-b border-white/10">Process</th>
                <th className="p-3 border-b border-white/10">Index <span className="font-mono">x</span></th>
                <th className="p-3 border-b border-white/10">Work <span className="font-mono">W</span></th>
                <th className="p-3 border-b border-white/10">Molar Heat Capacity <span className="font-mono">C</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#060916]">
              <tr>
                <td className="p-3 text-amber-300 font-bold">Isobaric</td>
                <td className="p-3 font-mono text-white/70">x = 0</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="P(V_f - V_i) = nR\Delta T" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="C_p" /></td>
              </tr>
              <tr>
                <td className="p-3 text-cyan-300 font-bold">Isothermal</td>
                <td className="p-3 font-mono text-white/70">x = 1</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="nRT \ln(V_f/V_i)" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="\pm \infty" /></td>
              </tr>
              <tr>
                <td className="p-3 text-purple-300 font-bold">Polytropic (General)</td>
                <td className="p-3 font-mono text-white/70">x</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="\frac{P_i V_i - P_f V_f}{x - 1}" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="C_v + \frac{R}{1 - x}" /></td>
              </tr>
              <tr>
                <td className="p-3 text-emerald-300 font-bold">Adiabatic</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="x = \gamma" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="\frac{P_i V_i - P_f V_f}{\gamma - 1}" /></td>
                <td className="p-3 font-mono text-white/70">0</td>
              </tr>
              <tr>
                <td className="p-3 text-blue-300 font-bold">Isochoric</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="x \to \infty" /></td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="C_v" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 05: CYCLIC PROCESSES ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Cyclic Processes & Enclosed Indicator Area
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Return to the Origin: Complete Net Work from Closed Loops
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A <strong>cyclic process</strong> consists of a sequence of thermodynamic operations that returns the working fluid to its exact initial state <span className="font-mono text-amber-300">(P_1, V_1, T_1)</span>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm flex items-center gap-2">
              <RotateCw className="w-4 h-4" /> Clockwise Cycle (Heat Engine)
            </span>
            <p className="text-white/75 leading-relaxed">
              Expansion occurs along an upper curve with high pressures (<span className="font-mono text-emerald-300"><InlineMath math="W_{\text{exp}} > 0" /></span>), while compression occurs along a lower curve at low pressures (<span className="font-mono text-rose-300"><InlineMath math="W_{\text{comp}} < 0" /></span>).
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{net}} = \\oint P \\, dV = +\\text{Area Enclosed} > 0') }} />
            <p className="text-emerald-400 font-bold">Produces positive mechanical output from absorbed heat.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm flex items-center gap-2">
              <RotateCw className="w-4 h-4 transform -scale-x-100" /> Counter-Clockwise Cycle (Refrigerator)
            </span>
            <p className="text-white/75 leading-relaxed">
              Compression occurs along the top curve and expansion along the bottom. Work done on the gas during compression exceeds work done by the gas during expansion.
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{net}} = \\oint P \\, dV = -\\text{Area Enclosed} < 0') }} />
            <p className="text-cyan-400 font-bold">Consumes external electrical work to pump heat uphill.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE SIMULATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          P–V Indicator Diagram Explorer & Path Integrator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between the four classical processes and a closed cyclic loop. Inspect the real-time shaded area representing work done <span className="font-mono text-amber-300">W</span> and verify the First Law energy accounting:
        </p>

        <ThermodynamicProcessesLab />
      </section>

      {/* ── SECTION 07: SOLVED IISER IAT EXAMPLES ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Fully Solved IISER IAT Benchmark Problems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Numerical Integrals & Cycle Analysis
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Adiabatic vs Isothermal Work</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Benchmark</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            One mole of an ideal monoatomic gas (<span className="font-mono text-amber-300"><InlineMath math="\gamma = 5/3" /></span>) at <span className="font-mono text-amber-300"><InlineMath math="T_0 = 300\text{ K}" /></span> and volume <span className="font-mono text-cyan-300"><InlineMath math="V_0" /></span> is expanded to <span className="font-mono text-cyan-300"><InlineMath math="2 V_0" /></span> along two different paths: (A) Isothermally, (B) Adiabatically. Calculate the final temperature for path (B) and the ratio of work done <span className="font-mono text-amber-300"><InlineMath math="W_A / W_B" /></span>.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Path B (Adiabatic):</strong> <span className="font-mono text-amber-300"><InlineMath math="T_f V_f^{\gamma-1} = T_0 V_0^{\gamma-1}" /></span>.</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = 300 \\times \\left(\\frac{V_0}{2 V_0}\\right)^{5/3 - 1} = 300 \\times \\left(\\frac{1}{2}\\right)^{2/3} = 300 \\times 0.62996 = 189.0\\text{ K}') }} />
            <p>2. <strong>Work for Path A (Isothermal):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_A = n R T_0 \\ln\\left(\\frac{V_f}{V_i}\\right) = 1 \\times R \\times 300 \\times \\ln(2) = 300 R \\times 0.69315 = 207.95 R') }} />
            <p>3. <strong>Work for Path B (Adiabatic):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_B = \\frac{n R (T_0 - T_f)}{\\gamma - 1} = \\frac{R (300 - 189.0)}{5/3 - 1} = \\frac{111.0 R}{2/3} = 166.50 R') }} />
            <p>4. <strong>Ratio:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{W_A}{W_B} = \\frac{207.95 R}{166.50 R} = 1.249 \\approx 1.25') }} />
            <span className="text-emerald-400 font-bold block">Final Result: Final adiabatic temperature = 189.0 K; Ratio W_A / W_B = 1.25.</span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Closed Elliptical Cycle Work</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Advanced Geometric Analysis</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            An engine goes through a cyclic process represented by an ellipse on a <span className="font-mono text-amber-300">P–V</span> diagram. The pressure oscillates between <span className="font-mono text-amber-300">100 kPa</span> and <span className="font-mono text-amber-300">300 kPa</span>, and the volume oscillates between <span className="font-mono text-cyan-300">10 L</span> and <span className="font-mono text-cyan-300">30 L</span> in a clockwise direction. Find the net work delivered per cycle in Joules.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>The area of an ellipse with semi-major axis <span className="font-mono text-amber-300">a</span> and semi-minor axis <span className="font-mono text-cyan-300">b</span> is <span className="font-mono text-amber-300"><InlineMath math="\text{Area} = \pi a b" /></span>.</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('a = \\frac{P_{\\max} - P_{\\min}}{2} = \\frac{300\\text{ kPa} - 100\\text{ kPa}}{2} = 100\\text{ kPa} = 10^5\\text{ Pa}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('b = \\frac{V_{\\max} - V_{\\min}}{2} = \\frac{30\\text{ L} - 10\\text{ L}}{2} = 10\\text{ L} = 10^{-2}\\text{ m}^3') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{net}} = + \\pi a b = \\pi \\times 10^5\\text{ Pa} \\times 10^{-2}\\text{ m}^3 = 1000 \\pi \\approx 3141.6\\text{ J}') }} />
            <span className="text-emerald-400 font-bold block">Final Result: Net work delivered per cycle = 3142 J = 3.14 kJ.</span>
          </div>
        </div>

        {/* Problem 3 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 03 • Triangular Cycle Efficiency</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Multi-Step Thermodynamic Accounting</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            One mole of a monoatomic ideal gas undergoes a cycle: (1) <span className="font-mono text-amber-300">A(P_0, V_0) → B(2P_0, V_0)</span> at constant volume; (2) <span className="font-mono text-cyan-300">B(2P_0, V_0) → C(2P_0, 2V_0)</span> at constant pressure; (3) <span className="font-mono text-purple-300">C(2P_0, 2V_0) → A(P_0, V_0)</span> along a straight line. Calculate the thermal efficiency <span className="font-mono text-amber-300"><InlineMath math="\eta = W_{\text{net}} / Q_{\text{in}}" /></span>.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Net Work Done (Area of Right-Angled Triangle):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W_{\\text{net}} = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} (2V_0 - V_0)(2P_0 - P_0) = \\frac{1}{2} P_0 V_0') }} />
            <p>2. <strong>Heat Injected During A → B (Isochoric Heating):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{AB} = n C_v (T_B - T_A) = \\frac{3}{2} (P_B V_B - P_A V_A) = \\frac{3}{2} (2P_0 V_0 - P_0 V_0) = \\frac{3}{2} P_0 V_0') }} />
            <p>3. <strong>Heat Injected During B → C (Isobaric Heating):</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{BC} = n C_p (T_C - T_B) = \\frac{5}{2} (P_C V_C - P_B V_B) = \\frac{5}{2} (4P_0 V_0 - 2P_0 V_0) = 5 P_0 V_0') }} />
            <p>4. <strong>Heat along C → A:</strong> Both pressure and volume decrease, so temperature drops and work is negative; heat is rejected (<span className="font-mono text-rose-300">Q &lt; 0</span>).</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{in}} = Q_{AB} + Q_{BC} = \\frac{3}{2} P_0 V_0 + 5 P_0 V_0 = \\frac{13}{2} P_0 V_0 = 6.5 P_0 V_0') }} />
            <p>5. <strong>Cycle Efficiency:</strong></p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{in}}} = \\frac{0.5 P_0 V_0}{6.5 P_0 V_0} = \\frac{1}{13} \\approx 0.0769 = 7.69\\%') }} />
            <span className="text-emerald-400 font-bold block">Final Result: Thermal efficiency \eta = 1/13 ≈ 7.69%.</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • IISER Trap Alerts & Conceptual Pitfalls
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Fatal Misunderstandings in Process Analysis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: "Isothermal means no heat exchange"
            </span>
            <p className="text-white/70 leading-relaxed">
              Completely false. Because <span className="font-mono text-amber-300"><InlineMath math="\Delta T = 0" /></span>, <span className="font-mono text-amber-300"><InlineMath math="\Delta U = 0" /></span>, which forces <span className="font-mono text-amber-300"><InlineMath math="Q = W" /></span>! During an isothermal expansion, <em>every single Joule</em> of mechanical work produced must be continuously supplied as heat from the surrounding reservoir.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: &quot;Temperature cannot change adiabatically&quot;
            </span>
            <p className="text-white/70 leading-relaxed">
              Adiabatic means <span className="font-mono text-cyan-300"><InlineMath math="Q = 0" /></span>, NOT <span className="font-mono text-cyan-300"><InlineMath math="\Delta T = 0" /></span>! When a gas expands adiabatically, it performs positive work solely at the expense of its internal energy (<span className="font-mono text-cyan-300"><InlineMath math="\Delta U = -W < 0" /></span>), causing its temperature to plunge drastically.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 06 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Thermodynamic processes convert thermal energy into directed mechanical motion along paths governed by constraints on state variables. The area under any process curve on a <span className="font-mono text-amber-300">P–V</span> diagram represents mechanical work <span className="font-mono text-amber-300"><InlineMath math="\int P \, dV" /></span>. For a closed cycle, the net work output equals the interior loop area (<span className="font-mono text-amber-300"><InlineMath math="\oint P \, dV" /></span>), with clockwise cycles acting as power-producing engines and counter-clockwise cycles acting as power-consuming refrigerators.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10"
            >
              ← Previous: State Variables & Equation of State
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
                Next: Second Law & Heat Engines
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
