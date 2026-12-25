import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Gauge,
  Layers,
  Split,
  Compass
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { StateVariablesLab } from './StateVariablesLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function StateVariablesDetailedRead({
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
            Section 01 • Physical Motivation: Defining the Thermodynamic State
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Many Numbers Are Needed to Describe Matter in Equilibrium?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A single liter of air contains roughly <span className="font-mono text-amber-300"><InlineMath math="2.5 \times 10^{22}" /></span> gas molecules. If we attempted to describe this gas using Newtonian mechanics, we would have to specify over <span className="font-mono text-amber-300"><InlineMath math="1.5 \times 10^{23}" /></span> spatial coordinates and momentum vectors—a computational impossibility that would overwhelm all supercomputers on Earth.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Thermodynamics achieves an astounding conceptual triumph: when a macroscopic system settles into <strong>thermodynamic equilibrium</strong>, its entire physical state is completely and uniquely pinned down by just a tiny handful of macroscopic parameters called <strong>thermodynamic state variables</strong>: pressure (<span className="font-mono text-amber-300">P</span>), volume (<span className="font-mono text-cyan-300">V</span>), temperature (<span className="font-mono text-emerald-400">T</span>), and molar quantity (<span className="font-mono text-purple-300">n</span>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">1. Open System</span>
            <p className="text-white/70">Exchanges both matter and energy with surroundings (e.g. boiling beaker without a lid).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">2. Closed System</span>
            <p className="text-white/70">Exchanges energy (heat, work) but strictly NO matter across boundary (e.g. sealed piston cylinder).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="font-mono font-bold text-purple-400">3. Isolated System</span>
            <p className="text-white/70">Exchanges neither matter nor energy with universe (e.g. rigid, evacuated, insulated thermos flask).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: INTENSIVE VS EXTENSIVE PROPERTIES ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Intensive vs Extensive Variables (Scaling Axiom)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Partition Test: Scale Invariance vs Mass Proportionality
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          To rigorously classify any thermodynamic parameter, perform an imaginary thought experiment: place an impenetrable partition down the exact geometric center of a system in equilibrium, dividing its mass by two (<span className="font-mono text-amber-300"><InlineMath math="M \to M/2" /></span>):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">Intensive Properties (Scale-Invariant)</span>
            <p className="text-white/70 leading-relaxed">
              Properties that do <em>not</em> depend on the size, mass, or extent of the system. In each sub-half, they remain completely identical:
            </p>
            <div
              className="py-1 font-mono text-cyan-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('P, \\, T, \\, \\rho, \\, \\mu, \\, c_v, \\, c_p, \\, Z')
              }}
            />
            <p className="text-white/50 text-[11px]">Pressure, temperature, density, chemical potential, refractive index, molar heat capacity.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">Extensive Properties (Size-Dependent)</span>
            <p className="text-white/70 leading-relaxed">
              Properties whose values are directly proportional to the total mass or extent of the system. In each sub-half, their value halves exactly:
            </p>
            <div
              className="py-1 font-mono text-amber-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('V, \\, m, \\, n, \\, U, \\, H, \\, S, \\, G, \\, C')
              }}
            />
            <p className="text-white/50 text-[11px]">Volume, mass, moles, internal energy, enthalpy, entropy, Gibbs energy, total heat capacity.</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-mono text-white/80">
          <span className="text-amber-300 font-bold block font-heading">Crucial Theorem (IISER IAT Classic):</span>
          <p>
            The ratio of ANY two extensive properties is universally an <strong>intensive property</strong>!
            For example: <span className="text-cyan-300">Density = m / V</span> (mass ÷ volume), <span className="text-cyan-300">Molar Volume = V / n</span>, and <span className="text-cyan-300">Specific Internal Energy = U / m</span>.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: EQUATION OF STATE ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Equations of State: Ideal Gas vs Van der Waals
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Linking Pressure, Volume, and Temperature
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          An <strong>equation of state</strong> is a functional relationship <span className="font-mono text-amber-300">f(P, V, T, n) = 0</span> that connects thermodynamic coordinates in equilibrium. If any two independent variables are chosen (e.g. <span className="font-mono text-amber-300">V</span> and <span className="font-mono text-amber-300">T</span>), the equation of state uniquely determines the third (<span className="font-mono text-amber-300">P</span>).
        </p>

        {/* Equations Comparison */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-3 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Ideal Gas vs Real Gas Van der Waals Formulations
          </span>
          <div
            className="overflow-x-auto py-1 text-cyan-300 text-lg font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('P V = n R T \\quad \\text{(Classical Ideal Gas)}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-amber-300 text-lg font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\left( P + \\frac{a n^2}{V^2} \\right)(V - n b) = n R T \\quad \\text{(Van der Waals Real Gas)}')
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/70 text-left pt-2 font-mono">
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5">
              <span className="text-amber-400 font-bold block">Correction Parameter a (Attraction):</span>
              <p>Accounts for attractive intermolecular van der Waals forces, which soften collisions and pull boundary molecules inward, lowering measured wall pressure by <span className="text-amber-300">a n²/V²</span>. SI Units: <span className="text-amber-300 font-bold">Pa·m⁶/mol²</span> (or atm·L²/mol²).</p>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5">
              <span className="text-cyan-400 font-bold block">Correction Parameter b (Excluded Volume):</span>
              <p>Accounts for the finite, impenetrable volume of real molecular cores. The free space available for molecular movement is reduced to <span className="text-cyan-300">V - n b</span>. SI Units: <span className="text-cyan-300 font-bold">m³/mol</span> (or L/mol).</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          P-V-T State Explorer &amp; Property Scaling Laboratory
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Explore thermodynamic state points, perform the imaginary system partition test to see intensive vs extensive variables in action, and inspect real-gas van der Waals pressure deviations.
        </p>

        <StateVariablesLab />
      </section>

      {/* ── SECTION 05: WORKED EXAMPLES ──────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Fully Solved IISER IAT-Level Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Two-Bulb Interconnected Equilibrium
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              State Equations
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Two identical glass bulbs of volume <span className="font-mono text-amber-300">V = 1.0 L</span> each are connected by a thin tube of negligible volume. Initially, both bulbs contain gas at pressure <span className="font-mono text-amber-300">P_0 = 1.0 atm</span> and temperature <span className="font-mono text-amber-300">T_0 = 300.0 K</span>. Bulb 1 is maintained at 300.0 K while Bulb 2 is immersed in an oil bath at <span className="font-mono text-amber-300">T_2 = 400.0 K</span>. Find the new equilibrium pressure <span className="font-mono text-amber-300">P</span> inside the apparatus.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Total initial moles of gas</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('n_{\\text{total}} = \\frac{P_0 V}{R T_0} + \\frac{P_0 V}{R T_0} = \\frac{2 P_0 V}{R T_0}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Express final moles in both bulbs at shared equilibrium pressure P</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('n_1 = \\frac{P V}{R T_1} \\quad \\text{and} \\quad n_2 = \\frac{P V}{R T_2}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('n_{\\text{total}} = \\frac{P V}{R}\\left( \\frac{1}{T_1} + \\frac{1}{T_2} \\right)') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Equate initial and final total moles</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{2 P_0 V}{R T_0} = \\frac{P V}{R}\\left( \\frac{T_1 + T_2}{T_1 T_2} \\right) \\implies P = 2 P_0 \\left( \\frac{T_1 T_2}{T_0 (T_1 + T_2)} \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('P = 2(1.0\\text{ atm}) \\times \\left( \\frac{300 \\times 400}{300(300 + 400)} \\right) = 2.0 \\times \\frac{400}{700} = \\frac{8}{7}\\text{ atm} = \\mathbf{1.143\\text{ atm}}') }} />
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Real Gas Pressure Correction via Van der Waals
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Van der Waals
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            One mole of carbon dioxide gas (<span className="font-mono text-amber-300">a = 0.364 Pa·m⁶/mol², b = 4.27 × 10⁻⁵ m³/mol</span>) is confined to a volume of 1.0 L at 300.0 K. Compare the pressure predicted by the ideal gas law with the pressure predicted by the van der Waals equation.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Ideal gas pressure calculation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{\\text{ideal}} = \\frac{n R T}{V} = \\frac{(1.0)(8.314)(300)}{1.0 \\times 10^{-3}} = 2.4942 \\times 10^6\\text{ Pa} = \\mathbf{2.494\\text{ MPa} \\approx 24.62\\text{ atm}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Van der Waals pressure calculation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('V - n b = 1.0 \\times 10^{-3} - 4.27 \\times 10^{-5} = 9.573 \\times 10^{-4}\\text{ m}^3') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{n R T}{V - n b} = \\frac{2494.2}{9.573 \\times 10^{-4}} = 2.6055 \\times 10^6\\text{ Pa}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{a n^2}{V^2} = \\frac{0.364}{(1.0 \\times 10^{-3})^2} = 3.640 \\times 10^5\\text{ Pa}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{\\text{vdW}} = 2.6055 \\times 10^6 - 3.640 \\times 10^5 = 2.2415 \\times 10^6\\text{ Pa} = \\mathbf{2.242\\text{ MPa} \\approx 22.12\\text{ atm}}') }} />
            <p className="text-emerald-300 font-sans">The actual pressure is ~10.1% lower than predicted by the ideal gas law due to strong attractive intermolecular forces (parameter a).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Common Misconceptions &amp; Exam Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Traps in State Variables
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;Heat and Work are State Properties&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Heat <span className="font-mono text-amber-300">Q</span> and work <span className="font-mono text-purple-300">W</span> are NOT state functions! A system in a given state does not have a &quot;heat&quot; or a &quot;work.&quot; They exist only during a process as energy crosses the boundary.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Assuming Specific Heats are Extensive</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Total heat capacity <span className="font-mono text-amber-300">C = mc</span> is extensive (doubles with mass). But specific heat capacity <span className="font-mono text-cyan-300">c</span> (per kg) and molar heat capacity <span className="font-mono text-cyan-300">C_m</span> (per mol) are strictly <strong>intensive</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: SUMMARY & ACTIVE RECALL ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Module Summary &amp; Active Recall
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Key Takeaways &amp; Knowledge Check
        </h2>

        <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2 font-mono text-xs">
          <span className="text-amber-400 font-bold block font-heading">Core State Variable Summary:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/80">
            <div>• Intensive: <span className="text-cyan-300">P, T, ρ, μ, c_v, c_p</span></div>
            <div>• Extensive: <span className="text-amber-300">V, n, m, U, H, S</span></div>
            <div>• Ideal Gas: <span className="text-emerald-300">P V = n R T</span></div>
            <div>• Van der Waals: <span className="text-purple-300">(P + an²/V²)(V - nb) = nRT</span></div>
          </div>
        </div>

        {/* Bottom Completion Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Module 05 Complete?</h5>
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
