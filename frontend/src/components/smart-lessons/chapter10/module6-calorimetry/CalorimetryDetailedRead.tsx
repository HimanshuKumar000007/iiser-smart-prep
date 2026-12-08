import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Droplets,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { CalorimetryLab } from './CalorimetryLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function CalorimetryDetailedRead({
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
      {/* ── SECTION 01: PRINCIPLE OF CALORIMETRY ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Fundamental Principle of Calorimetry
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Conservation of Thermal Energy in an Isolated System
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Calorimetry (from Latin <em>calor</em>, meaning heat, and Greek <em>metron</em>, meaning measure) is the experimental science of quantifying thermal energy changes in physical and chemical transformations.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The bedrock axiom of calorimetry is the <strong>First Law of Thermodynamics applied to an adiabatic container</strong>: if a system is surrounded by ideal thermal insulation such that no heat escapes to or enters from the external surroundings (<InlineMath math="Q_{\text{external}} = 0" />), the net algebraic sum of all thermal energy exchanges among internal bodies must be zero:
        </p>

        {/* Master Conservation Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Principle of Calorimetry
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\sum Q_i = 0 \\iff Q_{\\text{lost by hot bodies}} = Q_{\\text{gained by cold bodies}}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 02: WATER EQUIVALENT ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Concept of the Water Equivalent (W)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Simplifying the Thermal Mass of the Vessel &amp; Stirrer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When cold water warms up inside a calorimeter, the metal cup, stirrer, and thermometer bulb also absorb heat from the hot specimen. Instead of carrying multiple mass and specific heat terms (<InlineMath math="m_w c_w + m_{\text{cal}} c_{\text{cal}} + m_{\text{stir}} c_{\text{stir}}" />) in every equation, physicists define the <strong>water equivalent (W)</strong>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Definition of Water Equivalent
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('W = m_{\\text{cal}} \\cdot \\frac{c_{\\text{cal}}}{c_w} \\iff W c_w = m_{\\text{cal}} c_{\\text{cal}}')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            The water equivalent <span className="font-mono text-cyan-300">W</span> is the mass of pure water that would require the exact same amount of thermal energy as the calorimeter vessel to raise its temperature by 1 Kelvin.
          </p>
        </div>

        <p className="text-sm text-white/80 leading-relaxed font-sans">
          Consequently, the effective thermal mass of the calorimeter contents simplifies to an equivalent water mass:
        </p>
        <div
          className="py-1 text-center font-mono text-amber-300"
          dangerouslySetInnerHTML={{
            __html: renderMath('m_{\\text{effective}} = m_w + W')
          }}
        />
      </section>

      {/* ── SECTION 03: METHOD OF MIXTURES FORMULA ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Method of Mixtures Equation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation for Determining Unknown Specific Heat
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a solid specimen of mass <InlineMath math="m_s" />, unknown specific heat <InlineMath math="c_s" />, heated to steady high temperature <InlineMath math="T_s" />. It is quickly plunged into a calorimeter of mass <InlineMath math="m_{\text{cal}}" /> containing water of mass <InlineMath math="m_w" /> at initial temperature <InlineMath math="T_w" /> (<InlineMath math="T_s > T_w" />).
        </p>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Step-by-Step Mathematical Derivation
          </span>
          <p className="text-white/70">
            Let <span className="font-mono text-amber-300">T_f</span> be the final steady equilibrium temperature.
          </p>
          <div
            className="py-1 text-amber-300 font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q_{\\text{lost by solid}} = m_s c_s (T_s - T_f)')
            }}
          />
          <div
            className="py-1 text-cyan-300 font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q_{\\text{gained by water + vessel}} = (m_w c_w + m_{\\text{cal}} c_{\\text{cal}})(T_f - T_w) = (m_w + W) c_w (T_f - T_w)')
            }}
          />
          <p className="text-white/70">
            Equating heat lost to heat gained:
          </p>
          <div
            className="py-1 text-emerald-300 font-mono font-bold text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('m_s c_s (T_s - T_f) = (m_w + W) c_w (T_f - T_w)')
            }}
          />
          <div
            className="py-1 text-amber-300 font-mono font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('c_s = \\frac{(m_w + W) c_w (T_f - T_w)}{m_s (T_s - T_f)}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 04: EXPERIMENTAL PRECAUTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Experimental Precision &amp; Laboratory Precautions
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Eliminating Radiation, Conduction, and Evaporation Errors
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. Highly Polished Reflective Surfaces</span>
            <p className="text-white/70 leading-relaxed">
              The outer surface of the calorimeter vessel and the inner surface of the outer jacket are polished to a high mirror finish (low emissivity <span className="font-mono text-amber-300">\varepsilon \ll 1</span>) to minimize radiant heat exchange with the laboratory environment.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">2. Air Gap &amp; Non-Conducting Supports</span>
            <p className="text-white/70 leading-relaxed">
              The inner calorimeter cup rests on insulating cork or felt pads inside a double-walled air jacket to suppress thermal conduction losses.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="font-bold text-purple-400 font-mono text-sm block">3. Continuous Gentle Stirring</span>
            <p className="text-white/70 leading-relaxed">
              Water is a poor conductor of heat. Without continuous stirring, hot fluid pockets form near the specimen, leading to erroneous, non-uniform temperature readings.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-2">
            <span className="font-bold text-emerald-400 font-mono text-sm block">4. Rapid Specimen Transfer</span>
            <p className="text-white/70 leading-relaxed">
              The hot specimen must be moved from the heating bath into the calorimeter within 1–2 seconds to prevent air cooling during transit.
            </p>
          </div>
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
          Virtual Calorimeter Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Configure hot solid specimens, adjust water masses, and observe thermal equilibrium relaxation and water equivalent calculations.
        </p>

        <CalorimetryLab />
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
              Example 01 • Determining Unknown Specific Heat
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Method of Mixtures
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A 200.0 g cylinder of an unknown metal alloy is heated in boiling water to 100.0°C and quickly placed into a copper calorimeter of mass 100.0 g containing 150.0 g of water at 18.0°C. The final steady temperature of the mixture is recorded as 28.0°C. Given <span className="font-mono text-amber-300">c_Cu = 390 J/(kg·K)</span> and <span className="font-mono text-amber-300">c_w = 4184 J/(kg·K)</span>, calculate: (a) the water equivalent of the calorimeter, and (b) the specific heat capacity of the unknown alloy.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute water equivalent W of the copper vessel</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = m_{\\text{cal}} \\left( \\frac{c_{\\text{Cu}}}{c_w} \\right) = (0.100\\text{ kg}) \\left( \\frac{390}{4184} \\right) = 0.00932\\text{ kg} = \\mathbf{9.32\\text{ g}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate heat gained by water + vessel</span>
            <p className="text-white/70">ΔT_rise = 28.0 - 18.0 = 10.0 K</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{gained}} = (m_w + W) c_w \\Delta T_{\\text{rise}} = (0.150 + 0.00932\\text{ kg})(4184\\text{ J/(kg·K)})(10.0\\text{ K}) = \\mathbf{6665.95\\text{ J}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Solve for specific heat of unknown alloy</span>
            <p className="text-white/70">ΔT_drop = 100.0 - 28.0 = 72.0 K, m_s = 0.200 kg</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('14.40 c_s = 6665.95 \\implies c_s = \\frac{6665.95}{14.40} = \\mathbf{462.91\\text{ J/(kg·K)}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Identification: This specific heat (~463 J/(kg·K)) indicates the alloy is predominantly composed of iron or carbon steel.
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Mixing Liquids at Different Temperatures
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Three-Body Balance
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A student mixes 100 g of liquid A at 50°C, 200 g of liquid B at 30°C, and 300 g of liquid C at 15°C inside an adiabatic vessel. The specific heats are <span className="font-mono text-amber-300">c_A = 2000 J/(kg·K)</span>, <span className="font-mono text-amber-300">c_B = 1500 J/(kg·K)</span>, and <span className="font-mono text-amber-300">c_C = 1000 J/(kg·K)</span>. Find the final equilibrium temperature of the mixture.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute heat capacities m_i c_i for each liquid</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_A = (0.100\\text{ kg})(2000) = 200\\text{ J/K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_B = (0.200\\text{ kg})(1500) = 300\\text{ J/K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_C = (0.300\\text{ kg})(1000) = 300\\text{ J/K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply multi-component equilibrium equation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = \\frac{C_A T_A + C_B T_B + C_C T_C}{C_A + C_B + C_C}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = \\frac{(200 \\times 50) + (300 \\times 30) + (300 \\times 15)}{200 + 300 + 300} = \\frac{10000 + 9000 + 4500}{800}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = \\frac{23500}{800} = \\mathbf{29.375^\\circ\\text{C}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Calorimetry with Ice Melting
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Latent + Sensible
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A piece of ice of mass 50.0 g at 0°C is added to 200.0 g of warm water at 40.0°C in an insulated cup of negligible heat capacity. Determine: (a) whether all the ice melts, and (b) the final equilibrium temperature. (<span className="font-mono text-amber-300">L_f = 3.34 × 10⁵ J/kg</span>, <span className="font-mono text-amber-300">c_w = 4184 J/(kg·K)</span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate heat required to completely melt all ice at 0°C</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{melt}} = m_{\\text{ice}} L_f = (0.050\\text{ kg})(334,000\\text{ J/kg}) = \\mathbf{16,700\\text{ J}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate maximum heat water can release cooling from 40°C to 0°C</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{water, max}} = m_w c_w \\Delta T = (0.200\\text{ kg})(4184)(40.0) = \\mathbf{33,472\\text{ J}}') }} />
            <p className="text-emerald-300 font-sans font-bold">Since Q_water,max (33,472 J) &gt; Q_melt (16,700 J), ALL the ice melts completely!</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Solve for final temperature T_f</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('m_w c_w (40 - T_f) = m_{\\text{ice}} L_f + m_{\\text{ice}} c_w (T_f - 0)') }} />
            <p className="text-white/70">(0.200 × 4184)(40 - T_f) = 16,700 + (0.050 × 4184) T_f</p>
            <p className="text-white/70">836.8(40 - T_f) = 16,700 + 209.2 T_f</p>
            <p className="text-white/70">33,472 - 836.8 T_f = 16,700 + 209.2 T_f</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('1046.0 T_f = 16772 \\implies T_f = \\frac{16772}{1046.0} = \\mathbf{16.03^\\circ\\text{C}}') }} />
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
          Exam Traps in Calorimetry
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Forgetting to Include the Vessel&apos;s Thermal Mass</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              In real experiments, a copper cup of mass 150 g has a water equivalent of ~14 g of water. Omitting the calorimeter vessel leads to systematic experimental errors of 5% to 15% in calculated specific heats! Always check if the question mentions a calorimeter mass or water equivalent.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Assuming Ice Always Melts Completely</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Never blindly write the final temperature equation when ice is mixed with water! First test whether the warm water has enough sensible heat to melt all the ice. If <InlineMath math="Q_{\text{available}} < m_{\text{ice}} L_f" />, only a fraction of the ice melts, and the final equilibrium temperature is locked at <strong>0°C</strong>!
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
            <span>{isCompleted ? 'Module 06 Completed' : 'Mark Module 06 Complete'}</span>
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
              <span>Next: Change of State &amp; Latent Heat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
