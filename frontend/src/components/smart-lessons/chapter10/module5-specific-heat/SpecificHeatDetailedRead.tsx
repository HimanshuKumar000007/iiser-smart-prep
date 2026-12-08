import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Flame,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { SpecificHeatLab } from './SpecificHeatLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SpecificHeatDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL INTUITION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: Thermal Inertia
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Do Different Substances Heat Up at Vastly Different Rates?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Imagine placing two identical pots on identical stoves: one containing 1 kg of water, the other containing 1 kg of iron. Within 60 seconds, the iron block becomes scalding hot (~150°C), while the water is barely lukewarm (~30°C)! Both received the exact same amount of thermal energy.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          This difference is governed by <strong>specific heat capacity</strong>—the thermal analogue of mass in mechanics. Just as inertia resists changes in velocity under an applied force, specific heat capacity resists changes in temperature under an applied heat flow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Liquid Water: High Heat Capacity</span>
            <p className="text-white/70">With <span className="font-mono text-cyan-300">c ≈ 4184 J/(kg·K)</span>, water is one of the greatest thermal energy sponges in nature, absorbing vast quantities of heat with minimal temperature changes.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Metals: Low Heat Capacity</span>
            <p className="text-white/70">Copper (<span className="font-mono text-amber-300">385 J/(kg·K)</span>) and lead (<span className="font-mono text-amber-300">128 J/(kg·K)</span>) store little thermal energy per degree; they heat up and cool down with extreme rapidity.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-mono font-bold text-emerald-400">Microscopic Degrees of Freedom</span>
            <p className="text-white/70">Heat added to a substance distributes across translational, rotational, vibrational, and intermolecular bonding degrees of freedom.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL DEFINITIONS ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Heat Capacity, Specific Heat, and Molar Heat Capacity
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Quantitative Formulations &amp; SI Units
        </h2>

        {/* 3 Definition Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-amber-400 uppercase block">Total Heat Capacity (C)</span>
            <div
              className="py-1 text-amber-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('C = \\frac{\\Delta Q}{\\Delta T}')
              }}
            />
            <p className="text-[11px] text-white/50">Unit: <span className="font-mono text-amber-300">J/K</span> (Extensive property)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070D1F] border border-cyan-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase block">Specific Heat Capacity (c)</span>
            <div
              className="py-1 text-cyan-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('c = \\frac{C}{m} = \\frac{\\Delta Q}{m \\Delta T}')
              }}
            />
            <p className="text-[11px] text-white/50">Unit: <span className="font-mono text-cyan-300">J/(kg·K)</span> (Intensive property)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070D1F] border border-emerald-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">Molar Heat Capacity (C_m)</span>
            <div
              className="py-1 text-emerald-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('C_m = \\frac{C}{n} = M \\cdot c')
              }}
            />
            <p className="text-[11px] text-white/50">Unit: <span className="font-mono text-emerald-300">J/(mol·K)</span> (Per mole)</p>
          </div>
        </div>

        {/* Heat Transfer Formula */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center space-y-1 font-sans text-xs">
          <span className="text-white/60 block">Sensible Heat Transferred to Mass m over Temperature Change ΔT:</span>
          <div
            className="py-1 text-amber-300 font-mono text-base font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q = m c \\Delta T = n C_m \\Delta T')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 03: GAS SPECIFIC HEATS & MAYER'S RELATION ───────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Molar Heat Capacities of Gases: C_p, C_v and Mayer&apos;s Relation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why C_p &gt; C_v: Derivation of Mayer&apos;s Equation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          For solids and liquids, thermal expansion during heating is minimal, so constant-volume and constant-pressure heat capacities are nearly identical (<InlineMath math="c_p \approx c_v" />). But for gases, heating at constant pressure causes substantial volumetric expansion against the surroundings, doing mechanical work:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Mayer&apos;s Relation (Robert Mayer, 1842)
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('C_p - C_v = R \\quad \\text{and} \\quad c_p - c_v = \\frac{R}{M} = r')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" /> is the universal gas constant and <InlineMath math="r = \frac{R}{M}" /> is the specific gas constant.
          </p>
        </div>

        {/* Derivation breakdown */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            First Law Proof of Mayer&apos;s Relation
          </span>
          <p className="text-white/70">
            From the First Law of Thermodynamics: <InlineMath math="dQ = dU + dW" />.
          </p>
          <ul className="list-disc list-inside space-y-1 text-white/80 pl-2">
            <li><strong>At constant volume (dV = 0):</strong> Work done <InlineMath math="dW = P dV = 0" />. Thus <InlineMath math="dQ_v = dU = n C_v dT" />.</li>
            <li><strong>At constant pressure (P = const):</strong> Work done <InlineMath math="dW = P dV = n R dT" />.</li>
          </ul>
          <p className="text-white/70">
            Substituting into the First Law: <InlineMath math="dQ_p = dU + dW \implies n C_p dT = n C_v dT + n R dT" />.
          </p>
          <div
            className="py-1 text-cyan-300 font-mono font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('n C_p dT = n(C_v + R) dT \\implies \\mathbf{C_p - C_v = R}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 04: DULONG-PETIT LAW ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 04 • The Dulong-Petit Law for Elemental Solids
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Classical Lattice Equipartition: C_m ≈ 3R ≈ 24.9 J/(mol·K)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1819, Pierre Louis Dulong and Alexis Thérèse Petit discovered an extraordinary universality: at room temperature and above, the <strong>molar heat capacity of almost all elemental solids is constant</strong>, regardless of their chemical identity!
        </p>

        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1 font-mono">
          <span className="text-xs text-emerald-300 font-bold block uppercase font-sans">
            Dulong-Petit Empirical Law
          </span>
          <div
            className="py-1 text-emerald-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('C_m = M \\cdot c \\approx 3 R = 3 \\times 8.314 \\approx 24.94 \\text{ J/(mol·K)} \\approx 6.0 \\text{ cal/(mol·K)}')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            Each atom in a 3D crystal vibrates as a 3D harmonic oscillator with 6 quadratic degrees of freedom (3 kinetic + 3 potential), contributing <InlineMath math="6 \times \frac{1}{2} k_B T = 3 k_B T" /> per atom.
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
          Specific Heat &amp; Heating Rate Comparison Lab
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Supply identical electric power to two materials and watch their temperatures diverge in real time. Compare elemental solid molar heats against the Dulong-Petit benchmark.
        </p>

        <SpecificHeatLab />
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
              Example 01 • Heating Rate Comparison
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Thermal Inertia
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            An electric immersion heater delivers 1000 W of thermal power. Calculate how long it takes to raise the temperature of 2.0 kg of water (<span className="font-mono text-amber-300">c = 4184 J/(kg·K)</span>) by 30.0°C, and compare this with the time required to heat 2.0 kg of copper (<span className="font-mono text-amber-300">c = 385 J/(kg·K)</span>) through the same temperature rise.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate heat required for water</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{water}} = m c_{\\text{water}} \\Delta T = (2.0\\text{ kg})(4184\\text{ J/(kg·K)})(30.0\\text{ K}) = 251,040\\text{ J} = 251.04\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('t_{\\text{water}} = \\frac{Q_{\\text{water}}}{P} = \\frac{251,040\\text{ J}}{1000\\text{ W}} = \\mathbf{251.04\\text{ s}} \\approx \\mathbf{4\\text{ min } 11\\text{ s}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate heat required for copper</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{Cu}} = m c_{\\text{Cu}} \\Delta T = (2.0\\text{ kg})(385\\text{ J/(kg·K)})(30.0\\text{ K}) = 23,100\\text{ J} = 23.10\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('t_{\\text{Cu}} = \\frac{Q_{\\text{Cu}}}{P} = \\frac{23,100\\text{ J}}{1000\\text{ W}} = \\mathbf{23.10\\text{ s}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Compare ratio</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{t_{\\text{water}}}{t_{\\text{Cu}}} = \\frac{4184}{385} = \\mathbf{10.87\\times}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Water takes nearly 11 times longer to heat up than an equal mass of copper because its specific heat is nearly 11 times greater!
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Mayer&apos;s Relation &amp; Gas Specific Heats
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Thermodynamic Calculus
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            For diatomic nitrogen gas (N₂, molar mass <InlineMath math="M = 28.0 \times 10^{-3}\text{ kg/mol}" />), the specific heat capacity at constant volume is measured as <InlineMath math="c_v = 742.0\text{ J/(kg}\cdot\text{K)}" />. Using Mayer&apos;s relation and <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" />, find: (a) the molar heat capacity <InlineMath math="C_v" />, (b) the molar heat capacity <InlineMath math="C_p" />, and (c) the adiabatic index <InlineMath math="\gamma = \frac{C_p}{C_v}" />.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute molar heat capacity C_v</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_v = M c_v = (0.0280\\text{ kg/mol})(742.0\\text{ J/(kg·K)}) = \\mathbf{20.776\\text{ J/(mol·K)}}') }} />
            <p className="text-white/60 font-sans">Notice: (5/2)R = 2.5 × 8.314 = 20.785 J/(mol·K) (Matches 5 degrees of freedom!)</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply Mayer&apos;s relation for C_p</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_p = C_v + R = 20.776 + 8.314 = \\mathbf{29.090\\text{ J/(mol·K)}}') }} />
            <p className="text-white/60 font-sans">Notice: (7/2)R = 3.5 × 8.314 = 29.099 J/(mol·K)</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate adiabatic index γ</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\gamma = \\frac{C_p}{C_v} = \\frac{29.090}{20.776} = \\mathbf{1.400} = \\frac{7}{5}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Verifying the Dulong-Petit Law
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Solid State Physics
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Gold (Au) has an atomic mass of <InlineMath math="197.0\text{ g/mol}" /> and an experimentally measured specific heat capacity of <InlineMath math="c_{\text{Au}} = 129.0\text{ J/(kg}\cdot\text{K)}" /> at room temperature. Calculate its molar heat capacity and determine the percentage agreement with the Dulong-Petit prediction (<InlineMath math="3R" />).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate experimental molar heat capacity</span>
            <p className="text-white/70">M_Au = 197.0 × 10⁻³ kg/mol</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{m, \\text{exp}} = M_{\\text{Au}} \\times c_{\\text{Au}} = (0.1970\\text{ kg/mol})(129.0\\text{ J/(kg·K)}) = \\mathbf{25.413\\text{ J/(mol·K)}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Compare with theoretical 3R</span>
            <p className="text-white/70">C_m,theo = 3R = 3 × 8.314 = 24.942 J/(mol·K)</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\text{Discrepancy} = \\frac{25.413 - 24.942}{24.942} \\times 100\\% = \\frac{0.471}{24.942} \\times 100\\% = \\mathbf{+1.89\\%}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: The 1.89% agreement confirms that gold behaves exceptionally well as a classical harmonic oscillator at room temperature!
          </p>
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
          Exam Traps in Specific Heat
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Confusing Specific Heat c with Heat Capacity C</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Specific heat <span className="font-mono text-amber-300">c</span> is an intensive property of the substance (independent of mass, J/(kg·K)). Heat capacity <span className="font-mono text-amber-300">C = mc</span> is an extensive property of the specific object (proportional to mass, J/K). A swimming pool has an enormous heat capacity <span className="font-mono text-amber-300">C</span>, but the exact same specific heat <span className="font-mono text-amber-300">c</span> as a teacup of water.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Assuming Dulong-Petit Holds at Low Temperatures</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              The Dulong-Petit law (<span className="font-mono text-amber-300">C_m ≈ 3R</span>) breaks down dramatically at low temperatures! As <span className="font-mono text-red-300">T → 0 K</span>, quantum mechanical freezing of vibrational modes causes <span className="font-mono text-cyan-300">C_m ∝ T³</span> (Debye&apos;s <span className="font-mono text-cyan-300">T³</span> law), approaching zero at absolute zero.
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
            <span>{isCompleted ? 'Module 05 Completed' : 'Mark Module 05 Complete'}</span>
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
          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <span>Next: Calorimetry &amp; Method of Mixtures</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
