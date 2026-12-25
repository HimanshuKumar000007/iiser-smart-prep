import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ShieldCheck,
  Compass
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { FirstLawEnergyLab } from './FirstLawEnergyLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function FirstLawDetailedRead({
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
      {/* ── SECTION 01: CONCEPTUAL FOUNDATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Conservation of Energy in Thermal Systems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The First Law: Universal Energy Accounting for Thermodynamic Matter
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The First Law of Thermodynamics is the overarching principle of the <strong>conservation of energy</strong> applied to thermal systems. Between 1840 and 1850, James Prescott Joule conclusively demonstrated through paddle-wheel experiments that mechanical work and thermal heat are mutually convertible currencies of one unified physical quantity: <em>energy</em>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          For any closed thermodynamic system (a system whose boundary permits heat and work transfer but forbids mass exchange), energy can neither be created from nothing nor annihilated. When an amount of heat <span className="font-mono text-amber-300">Q</span> is transferred across the boundary, it must be accounted for by an increase in internal energy <span className="font-mono text-cyan-300">ΔU</span> plus the work <span className="font-mono text-purple-300">W</span> performed by the system on its surroundings.
        </p>
      </section>

      {/* ── SECTION 02: MATHEMATICAL FORMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Master Equation &amp; Sign Conventions
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Fundamental First Law Equation: Q = ΔU + W
        </h2>

        {/* Master Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            First Law of Thermodynamics (Standard Physics Convention)
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-xl font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\Delta U = Q - W \\iff Q = \\Delta U + W')
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-white/70 text-left pt-2 font-mono">
            <div className="p-2 rounded-lg bg-black/40 border border-white/5">
              <span className="text-amber-400 font-bold block">Q (Heat Inflow):</span>
              <p>Q &gt; 0: Heat absorbed</p>
              <p>Q &lt; 0: Heat expelled</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/5">
              <span className="text-cyan-400 font-bold block">ΔU (State Shift):</span>
              <p>ΔU = U_f - U_i</p>
              <p>Independent of path!</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/5">
              <span className="text-purple-400 font-bold block">W (Boundary Work):</span>
              <p>W &gt; 0: Work done BY gas</p>
              <p>W &lt; 0: Work done ON gas</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: DIFFERENTIAL FORM ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Exact vs Inexact Differentials
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Differential Statement: dU = δQ - δW
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In infinitesimal form, the First Law is expressed as:
        </p>
        <div
          className="overflow-x-auto py-2 text-center text-cyan-300 text-lg font-mono font-bold"
          dangerouslySetInnerHTML={{
            __html: renderMath('dU = \\delta Q - \\delta W = \\delta Q - P \\, dV')
          }}
        />
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs font-sans text-white/80">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Mathematical Precision (IISER IAT Criterion):
          </span>
          <p>
            Notice the crucial difference in notation: <span className="font-mono text-cyan-300">dU</span> uses the standard Roman <span className="font-mono text-cyan-300">d</span> because internal energy is an <strong>exact differential</strong> of state variables. Its integral around any closed loop is identically zero:
          </p>
          <div
            className="py-1 text-center font-mono text-emerald-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\oint dU = 0')
            }}
          />
          <p>
            Conversely, <span className="font-mono text-amber-300">δQ</span> and <span className="font-mono text-purple-300">δW</span> use the inexact differential notation because heat and work are <strong>path-dependent energy transfers</strong>, not properties of a state. While <InlineMath math="\oint dU = 0" /> strictly for every closed cycle, the cyclic integrals of heat and work equal the net enclosed indicator area:
          </p>
          <div
            className="py-1 text-center font-mono text-amber-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\oint \\delta Q = \\oint \\delta W = W_{\\text{net}}')
            }}
          />
          <p className="text-white/60 text-[11px]">
            In heat engines and refrigerators, <InlineMath math="W_{\text{net}} \ne 0" /> (positive for power cycles, negative for refrigeration). Only in degenerate cycles with zero enclosed area is net cyclic work zero.
          </p>
        </div>
      </section>

      {/* ── SECTION 04: FOUR SPECIAL CASES ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Four Fundamental Thermodynamic Pathways
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How the First Law Simplifies Under Geometric Constraints
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          {/* Isochoric */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Isochoric Process (V = const)</span>
            <p className="text-white/70">
              Rigid container means boundary does not displace: <span className="font-mono text-cyan-300">dV = 0 ⟹ W = 0</span>.
            </p>
            <div
              className="py-1 font-mono text-cyan-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = \\Delta U = n C_v \\Delta T')
              }}
            />
            <p className="text-white/50 text-[11px]">All heat supplied goes entirely into raising internal energy.</p>
          </div>

          {/* Adiabatic */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono text-sm block">2. Adiabatic Process (Q = 0)</span>
            <p className="text-white/70">
              Thermally insulated boundary: <span className="font-mono text-rose-300">Q = 0</span>.
            </p>
            <div
              className="py-1 font-mono text-rose-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta U = -W \\implies W = -\\Delta U = -n C_v \\Delta T')
              }}
            />
            <p className="text-white/50 text-[11px]">Expansion work is done exclusively by sacrificing internal energy, causing temperature to drop.</p>
          </div>

          {/* Isothermal */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">3. Isothermal Process (T = const, Ideal Gas)</span>
            <p className="text-white/70">
              For an ideal gas, <span className="font-mono text-amber-300">U = U(T) ⟹ ΔT = 0 ⟹ ΔU = 0</span>.
            </p>
            <div
              className="py-1 font-mono text-amber-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = W = n R T \\ln\\left( \\frac{V_f}{V_i} \\right)')
              }}
            />
            <p className="text-white/50 text-[11px]">Heat absorbed from thermal bath exactly balances expansion work.</p>
          </div>

          {/* Cyclic */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="font-bold text-purple-400 font-mono text-sm block">4. Closed Cyclic Process</span>
            <p className="text-white/70">
              The system returns to its exact initial state: <span className="font-mono text-purple-300"><InlineMath math="\Delta U_{\text{cycle}} = 0" /></span>.
            </p>
            <div
              className="py-1 font-mono text-purple-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q_{\\text{net}} = W_{\\text{net}} = \\oint P \\, dV')
              }}
            />
            <p className="text-white/50 text-[11px]">Net heat absorbed per cycle equals net work delivered.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          First Law Energy Accounting Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Experiment with heat input, work output, and watch how internal energy shifts under different thermodynamic boundary constraints.
        </p>

        <FirstLawEnergyLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Real-World Physical Scenarios
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Where Energy Conservation Unveils Everyday Physics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. Why Bicycle Pumps Get Hot</span>
            <p className="text-white/70 leading-relaxed">
              When pumping a bicycle tire rapidly, work is done ON the air by compression (<span className="font-mono text-amber-300">W &lt; 0</span>). Because the stroke is rapid, heat has no time to escape (<span className="font-mono text-amber-300"><InlineMath math="Q \approx 0" /></span>). By the First Law: <span className="font-mono text-cyan-300">ΔU = -W &gt; 0</span>. The internal energy surges, causing temperature to rise noticeably!
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">2. Why Aerosol Cans Feel Freezing Cold</span>
            <p className="text-white/70 leading-relaxed">
              Depressing an aerosol valve allows compressed propellant gas to rapidly expand into the room against atmospheric pressure (<span className="font-mono text-cyan-300">W &gt; 0</span>). In rapid discharge, <span className="font-mono text-cyan-300"><InlineMath math="Q \approx 0" /></span>, so <span className="font-mono text-rose-400">ΔU = -W &lt; 0</span>. The internal energy plunges, chilling the nozzle to icy temperatures.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ──────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Fully Solved IISER IAT-Level Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Multi-Path Internal Energy Tracking
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              State Function Proof
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A system goes from state A to state B along path ACB, absorbing 80.0 J of heat and performing 30.0 J of work. Along path ADB, the work done by the system is 10.0 J. (a) What is the heat absorbed along path ADB? (b) If the system returns from B to A along curved path B-E-A, the work done ON the system is 20.0 J. Does the system absorb or liberate heat along path B-E-A, and how much?
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute ΔU from path ACB</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = U_B - U_A = Q_{ACB} - W_{ACB} = 80.0\\text{ J} - 30.0\\text{ J} = \\mathbf{+50.0\\text{ J}}') }} />
            <p className="text-white/60 font-sans">Because U is a state function, U_B - U_A = +50.0 J for EVERY path connecting A to B!</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate heat absorbed along path ADB</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{ADB} = \\Delta U + W_{ADB} = 50.0\\text{ J} + 10.0\\text{ J} = \\mathbf{+60.0\\text{ J}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Analyze return path BEA (B to A)</span>
            <p>Along return path, change in internal energy is: U_A - U_B = -50.0 J.</p>
            <p>Work done ON system means: W_BEA = -20.0 J.</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{BEA} = (U_A - U_B) + W_{BEA} = -50.0\\text{ J} + (-20.0\\text{ J}) = \\mathbf{-70.0\\text{ J}}') }} />
            <p className="text-cyan-300 font-sans">The negative sign indicates the system LIBERATES 70.0 J of heat into the surroundings.</p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Adiabatic Compression of a Diatomic Gas
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Adiabatic Work
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Two moles of diatomic nitrogen gas (rigid molecules, <span className="font-mono text-amber-300">C_v = 2.5 R</span>) at an initial temperature of 27.0°C are compressed adiabatically and reversibly. In this process, 1200 J of work is done ON the gas. Find: (a) the change in internal energy of the gas, and (b) the final temperature of the gas.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Apply First Law to adiabatic process (Q = 0)</span>
            <p>Work done ON gas means: W = -1200 J.</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = Q - W = 0 - (-1200\\text{ J}) = \\mathbf{+1200\\text{ J}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Relate ΔU to temperature rise ΔT</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta U = n C_v \\Delta T = (2.0\\text{ mol})(2.5 \\times 8.314\\text{ J/(mol·K)}) \\Delta T = (41.57\\text{ J/K}) \\Delta T') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T = \\frac{1200\\text{ J}}{41.57\\text{ J/K}} = \\mathbf{+28.87\\text{ K}} = \\mathbf{+28.87^\\circ\\text{C}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Determine final temperature</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = T_i + \\Delta T = 27.0 + 28.87 = \\mathbf{55.87^\\circ\\text{C}} = \\mathbf{329.02\\text{ K}}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • Common Misconceptions &amp; Exam Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Crucial Traps in Energy Conservation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;Zero Heat Flow Implies Constant Temperature (Q=0 ⟹ ΔT=0)&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> False! In an adiabatic process (<span className="font-mono text-amber-300">Q = 0</span>), the gas does work (<span className="font-mono text-purple-300">W ≠ 0</span>), so <span className="font-mono text-cyan-300">ΔU = -W ≠ 0</span>. During adiabatic compression, a gas heats up vigorously without absorbing a single joule of heat! Never equate adiabatic with isothermal.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: &quot;ΔU = 0 Implies Q = 0 and W = 0&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> False! In an isothermal expansion of an ideal gas, <span className="font-mono text-cyan-300">ΔU = 0</span>, yet thousands of joules of heat can pour into the gas while the gas performs an identical amount of work: <span className="font-mono text-amber-300">Q = W ≠ 0</span>.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: SUMMARY & SELF-CHECK ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 09 • Module Summary &amp; Active Recall
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Key Takeaways &amp; Active Recall Knowledge Probe
        </h2>

        <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2 font-mono text-xs">
          <span className="text-amber-400 font-bold block font-heading">Core First Law Summary:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/80">
            <div>• Master Form: <span className="text-amber-300">Q = ΔU + W</span></div>
            <div>• Isochoric: <span className="text-cyan-300">W = 0 ⟹ Q = ΔU</span></div>
            <div>• Adiabatic: <span className="text-rose-300">Q = 0 ⟹ W = -ΔU</span></div>
            <div>• Isothermal: <span className="text-emerald-300">ΔU = 0 ⟹ Q = W</span></div>
          </div>
        </div>

        {/* Bottom Completion Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Module 03 Complete?</h5>
              <p className="text-xs text-white/50">Mark this module completed to update your progress</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'
                  : 'bg-amber-500 text-black hover:bg-amber-400 shadow-lg shadow-amber-500/20'
              }`}
            >
              {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
            </button>
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
