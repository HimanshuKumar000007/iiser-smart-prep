import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Layers,
  Compass,
  Gauge
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { PistonWorkLab } from './PistonWorkLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function HeatWorkDetailedRead({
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
            Section 01 • Physical Motivation: Heat vs Internal Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why a Thermodynamic System Does Not &quot;Contain Heat&quot;
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          One of the most persistent misconceptions in elementary physics is the idea that an object &quot;contains heat.&quot; In rigorous thermodynamics, this statement is as physically absurd as claiming that a bank account &quot;contains checks.&quot; A bank account contains money; checks and wire transfers are merely <em>transactions</em> that transfer money across the account boundary.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Similarly, a thermodynamic system contains <strong>internal energy (<span className="font-mono text-amber-300">U</span>)</strong>—the sum total of microscopic kinetic and potential energies of all its constituent particles. <strong>Heat (<span className="font-mono text-amber-300">Q</span>)</strong> and <strong>work (<span className="font-mono text-purple-300">W</span>)</strong> are energy <em>in transit</em> across the system boundary. Once energy crosses the boundary, all memory of how it entered is permanently lost: it simply becomes internal energy.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">1. Internal Energy (U)</span>
            <p className="text-white/70">A state function. Depends strictly on current thermodynamic coordinates (<span className="font-mono text-amber-300">P, V, T</span>). <span className="font-mono text-amber-300"><InlineMath math="\oint dU = 0" /></span>.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">2. Heat Transfer (Q)</span>
            <p className="text-white/70">A path-dependent boundary quantity driven solely by a temperature gradient (<span className="font-mono text-cyan-300">ΔT</span>) between system and surroundings.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="font-mono font-bold text-purple-400">3. Thermodynamic Work (W)</span>
            <p className="text-white/70">A path-dependent boundary interaction mediated by generalized macroscopic forces displacing the system boundary.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: INTERNAL ENERGY OF AN IDEAL GAS ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Microscopic Origin of Ideal Gas Internal Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Joule&apos;s Law: U = U(T) Depends Exclusively on Temperature
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1845, James Prescott Joule performed his famous free-expansion experiment: two copper chambers immersed in a water bath, one filled with compressed gas at 22 atm and the other evacuated, were connected by a stopcock. When the valve opened, gas rushed into the vacuum. Joule measured <strong>zero temperature change</strong> in the surrounding water bath!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Because no work was done against external boundaries (<span className="font-mono text-amber-300">W = 0</span>) and no heat flowed (<span className="font-mono text-amber-300">Q = 0</span>), the internal energy remained unchanged while volume doubled. This experimentally proved that for an ideal gas:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Joule&apos;s Law for Ideal Gases
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\left( \\frac{\\partial U}{\\partial V} \\right)_T = 0 \\implies U = U(T) \\text{ only!}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-cyan-300 font-mono text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('U = \\frac{f}{2} n R T = \\frac{f}{2} N k_B T')
            }}
          />
          <p className="text-xs text-white/70 font-sans max-w-2xl mx-auto">
            where <span className="font-mono text-amber-300">f</span> represents the number of active quadratic degrees of freedom per particle (f = 3 for monatomic, f = 5 for rigid diatomic).
          </p>
        </div>
      </section>

      {/* ── SECTION 03: WORK IN PISTON-CYLINDER SYSTEM ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Derivation of Boundary Work Integral
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation of W = ∫ P dV in Quasi-Static Boundary Expansion
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a gas enclosed in a cylindrical bore of cross-sectional area <span className="font-mono text-amber-300">A</span> fitted with a frictionless, movable piston. The external surroundings exert a pressure <span className="font-mono text-amber-300"><InlineMath math="P_{\text{ext}}" /></span> on the outer face of the piston:
        </p>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Step-by-Step Mechanical Derivation
          </span>
          <p className="text-white/80">
            <strong>Step 1: Express the force exerted by the expanding gas:</strong>
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('F = P_{\\text{sys}} A') }} />

          <p className="text-white/80">
            <strong>Step 2: Differential work done when piston moves through displacement dx:</strong>
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\delta W = F \\, dx = (P_{\\text{sys}} A) dx') }} />

          <p className="text-white/80">
            <strong>Step 3: Recognize A dx as the differential change in volume dV:</strong>
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('dV = A \\, dx \\implies \\delta W = P_{\\text{sys}} \\, dV') }} />

          <p className="text-white/80">
            <strong>Step 4: Integrate from initial volume V_i to final volume V_f along a quasi-static path:</strong>
          </p>
          <div
            className="py-1 text-emerald-300 font-mono text-center font-bold text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\mathbf{W = \\int_{V_i}^{V_f} P \\, dV = \\text{Area under the } P-V \\text{ curve}}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 04: SIGN CONVENTIONS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Thermodynamic Sign Conventions: NCERT Physics vs IUPAC Chemistry
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Clear Distinction: NCERT Physics Convention vs IUPAC Chemistry
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A frequent source of exam confusion is that <strong>Physics (NCERT)</strong> and <strong>Chemistry (IUPAC)</strong> define work with opposite signs. In IISER IAT Physics and throughout this course, we strictly adhere to the <strong>NCERT Physics convention</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">NCERT Physics Convention (Used Here)</span>
            <p className="text-white/70">
              Work <InlineMath math="W" /> is defined as <strong>work done BY the system</strong>:
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\int P \\, dV, \\quad \\Delta U = Q - W') }} />
            <ul className="space-y-1 text-white/80 pl-2 list-disc list-inside">
              <li><strong className="text-emerald-400">W &gt; 0 (Positive):</strong> Gas expands (<InlineMath math="dV > 0" />); work is done <em>by</em> the gas on surroundings.</li>
              <li><strong className="text-rose-400">W &lt; 0 (Negative):</strong> Gas is compressed (<InlineMath math="dV < 0" />); work is done <em>on</em> the gas.</li>
              <li><strong className="text-emerald-400">Q &gt; 0:</strong> Heat absorbed by the system (energy in).</li>
              <li><strong className="text-rose-400">Q &lt; 0:</strong> Heat expelled by the system (energy out).</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="font-bold text-purple-400 font-mono text-sm block">IUPAC Chemistry Convention (Contrast)</span>
            <p className="text-white/70">
              Work <InlineMath math="w" /> is defined as <strong>work done ON the system</strong>:
            </p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('w = -\\int P_{\\text{ext}} \\, dV, \\quad \\Delta U = q + w') }} />
            <ul className="space-y-1 text-white/80 pl-2 list-disc list-inside">
              <li><strong className="text-rose-400">w &lt; 0 (Negative):</strong> Gas expands; system transfers energy to surroundings.</li>
              <li><strong className="text-emerald-400">w &gt; 0 (Positive):</strong> Gas compressed; surroundings transfer energy to system.</li>
              <li><strong>Bridge Equation:</strong> <InlineMath math="w_{\text{on}} = -W_{\text{by}}" />. Both conventions agree that <InlineMath math="\Delta U" /> increases when energy enters the system.</li>
            </ul>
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
          Piston Work &amp; P-V Integral Laboratory
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Manipulate cylinder volume, external pressure, and process trajectory. Watch the signed area shade in real time and verify work calculations.
        </p>

        <PistonWorkLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Where P-V Work Powers the Modern World
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. Internal Combustion Four-Stroke Engines</span>
            <p className="text-white/70 leading-relaxed">
              In automotive engines, spark-ignited fuel-air combustion creates high pressure (<span className="font-mono text-amber-300">~60 atm</span>) that drives a piston down during the power stroke. The work delivered per cycle equals the integral <span className="font-mono text-amber-300"><InlineMath math="\oint P \, dV" /></span> enclosed by the indicator diagram.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">2. Pneumatic Energy Storage Systems</span>
            <p className="text-white/70 leading-relaxed">
              Surplus electrical energy from wind and solar farms compresses air into deep underground salt caverns (<span className="font-mono text-cyan-300">W &lt; 0</span>). During peak demand, the compressed air expands through turbines (<span className="font-mono text-cyan-300">W &gt; 0</span>), returning electrical energy to the grid.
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
              Example 01 • Isobaric Gas Expansion
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Constant Pressure Work
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A quantity of 2.0 moles of ideal gas at an initial temperature of 300.0 K and volume <span className="font-mono text-amber-300">0.040 m³</span> is contained under a constant pressure of <span className="font-mono text-amber-300"><InlineMath math="P = 1.2471 \times 10^5\text{ Pa}" /></span>. The gas is heated slowly at constant pressure until its volume expands to 0.090 m³. Calculate: (a) the work done by the gas, and (b) the final temperature of the gas.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Verify state consistency with ideal gas law</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P = \\frac{n R T_i}{V_i} = \\frac{(2.0\\text{ mol})(8.314\\text{ J/(mol·K)})(300.0\\text{ K})}{0.040\\text{ m}^3} = \\mathbf{1.2471 \\times 10^5\\text{ Pa}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate work done W = P ΔV</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta V = V_f - V_i = 0.090 - 0.040 = 0.050\\text{ m}^3') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = P \\Delta V = (1.2471 \\times 10^5\\text{ Pa})(0.050\\text{ m}^3) = \\mathbf{6,235.5\\text{ J} \\approx 6.24\\text{ kJ}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Determine final temperature from Charles&apos;s law</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = T_i \\left( \\frac{V_f}{V_i} \\right) = 300.0\\text{ K} \\times \\left( \\frac{0.090}{0.040} \\right) = 300.0 \\times 2.25 = \\mathbf{675.0\\text{ K}} = \\mathbf{401.85^\\circ\\text{C}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 4: Cross-check via temperature change W = n R ΔT</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = n R \\Delta T = (2.0\\text{ mol})(8.314\\text{ J/(mol·K)})(675.0 - 300.0\\text{ K}) = (2.0)(8.314)(375.0) = \\mathbf{6,235.5\\text{ J}}') }} />
            <p className="text-emerald-300 font-sans font-bold">Both thermodynamic formulations (P ΔV and n R ΔT) yield identical, consistent results: W = 6,235.5 J.</p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Work in an Elliptical P-V Indicator Cycle
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Area Integration
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A heat engine executes a closed thermodynamic cycle represented on a P-V diagram by an ellipse. The maximum and minimum pressures are 400 kPa and 100 kPa, while the maximum and minimum volumes are 8.0 L and 2.0 L. If the cycle is traversed clockwise, find the net work output per cycle.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Determine the semi-axes of the ellipse</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('a = \\frac{V_{\\max} - V_{\\min}}{2} = \\frac{8.0 - 2.0}{2} = 3.0\\text{ L} = 3.0 \\times 10^{-3}\\text{ m}^3') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('b = \\frac{P_{\\max} - P_{\\min}}{2} = \\frac{400 - 100}{2} = 150\\text{ kPa} = 150 \\times 10^3\\text{ Pa}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate enclosed area W = π a b</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = \\pi \\cdot a \\cdot b = \\pi \\times (3.0 \\times 10^{-3}\\text{ m}^3) \\times (1.50 \\times 10^5\\text{ Pa})') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = 450 \\pi\\text{ J} \\approx \\mathbf{1,413.72\\text{ J} \\approx 1.41\\text{ kJ}}') }} />
            <p className="text-emerald-300 font-sans">Because the cycle is clockwise, work done BY the gas is positive (+1.41 kJ).</p>
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Reversible Isothermal Logarithmic Work
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Logarithmic Integral
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            One mole of ideal argon gas expands isothermally and reversibly at 300.0 K from an initial volume of 5.0 L to a final volume of 20.0 L. Calculate the work done by the gas during this expansion.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Apply the isothermal work formula</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = n R T \\ln\\left( \\frac{V_f}{V_i} \\right)') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Substitute numerical values</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = (1.0\\text{ mol})(8.314\\text{ J/(mol·K)})(300.0\\text{ K}) \\ln\\left( \\frac{20.0}{5.0} \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = 2494.2 \\times \\ln(4.0) = 2494.2 \\times 1.38629 = \\mathbf{3,457.7\\text{ J} \\approx 3.46\\text{ kJ}}') }} />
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
          What Students Get Wrong
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;W = ∫ P dV Applies to Rapid Free Expansion&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> The formula <span className="font-mono text-amber-300">W = ∫ P dV</span> requires system pressure to be uniform and well-defined across the entire gas volume (quasi-static). During rapid expansion or free expansion into vacuum against zero external pressure, work done is <strong>identically zero (<span className="font-mono text-amber-300">W = 0</span>)</strong> even though <span className="font-mono text-cyan-300">ΔV &gt; 0</span>!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Work Done BY Gas with Work Done ON Gas</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> When a gas is compressed (<InlineMath math="dV < 0" />), work done BY the gas is negative (<InlineMath math="W_{\text{by}} < 0" />). The surroundings do positive work ON the gas. Keep signs straight: <span className="font-mono text-purple-300"><InlineMath math="W_{\text{on}} = -W_{\text{by}}" /></span>.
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
          Key Takeaways &amp; Self-Check Knowledge Probe
        </h2>

        <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2 font-mono text-xs">
          <span className="text-amber-400 font-bold block font-heading">Core Mathematical Summary:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/80">
            <div>• Internal Energy: <span className="text-amber-300">U = (f/2) n R T</span></div>
            <div>• Boundary Work: <span className="text-cyan-300">W = ∫ P dV</span></div>
            <div>• Isobaric Work: <span className="text-amber-300">W = P ΔV = n R ΔT</span></div>
            <div>• Isothermal Work: <span className="text-cyan-300">W = n R T ln(V_f / V_i)</span></div>
          </div>
        </div>

        {/* Bottom Completion Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Module 02 Complete?</h5>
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
