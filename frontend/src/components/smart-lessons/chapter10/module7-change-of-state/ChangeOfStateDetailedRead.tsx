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
import { HeatingCurveLab } from './HeatingCurveLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ChangeOfStateDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL NATURE OF PHASE CHANGE ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Nature of Phase Transitions &amp; Latent Heat
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Does Temperature Remain Constant During Melting and Boiling?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When solid ice at 0°C is placed over a blazing burner, heat pours into the substance at hundreds of joules per second—yet a thermometer submerged in the ice-water slush <strong>reads an unyielding 0.00°C</strong> until the very last sliver of ice has melted! Where does all this energy go?
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In condensed matter (solids and liquids), molecules reside in bound states within deep intermolecular potential energy wells (such as tetrahedral hydrogen bonds in water, covalent/metallic lattices, or van der Waals attractions). During a first-order phase transition at constant pressure, temperature remains strictly constant (<InlineMath math="dT = 0" />) because the supplied thermal energy does not increase the kinetic agitation of the constituent molecules. Instead, the entire enthalpy of transition (<InlineMath math="\Delta H = \Delta U + P \Delta V" />) is consumed in doing internal work against attractive intermolecular potential wells to break lattice bonds, plus minor external work expanding against atmospheric pressure (<InlineMath math="P \Delta V" />). This energy absorbed or released at constant temperature is termed <strong>latent heat</strong> (from Latin <em>latere</em>, meaning &quot;hidden&quot;).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Latent Heat of Fusion (L_f)</span>
            <p className="text-white/70 leading-relaxed">
              Energy required to transform unit mass from solid crystal lattice to liquid at melting point:
            </p>
            <div
              className="py-1 text-cyan-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('L_f = \\frac{Q}{m} \\approx 3.34 \\times 10^5 \\text{ J/kg} = 80 \\text{ cal/g (Water)}')
              }}
            />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Latent Heat of Vaporization (L_v)</span>
            <p className="text-white/70 leading-relaxed">
              Energy required to completely vaporize unit mass from liquid to gas at boiling point:
            </p>
            <div
              className="py-1 text-amber-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('L_v = \\frac{Q}{m} \\approx 2.26 \\times 10^6 \\text{ J/kg} = 540 \\text{ cal/g (Water)}')
              }}
            />
          </div>
        </div>

        <p className="text-xs text-white/70 font-sans italic border-l-2 border-amber-500 pl-3">
          <strong>Crucial Insight:</strong> Notice that for water, <InlineMath math="L_v \approx 6.77 \times L_f" />! Melting merely disrupts long-range crystal order into a dense liquid where molecules remain in close contact. Vaporization completely tears molecules apart against mutual hydrogen bonds, multiplying inter-molecular spacing by over tenfold into a dilute gas!
        </p>
      </section>

      {/* ── SECTION 02: THE 5-STAGE HEATING CURVE ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • The Complete 5-Stage Water Enthalpy Curve
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          From Subzero Ice to Superheated Steam
        </h2>

        {/* Total Heat Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Total Enthalpy for Complete Water Heating
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-sm font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q_{\\text{total}} = \\underbrace{m c_{\\text{ice}} \\Delta T_1}_{\\text{Stage 1}} + \\underbrace{m L_f}_{\\text{Stage 2}} + \\underbrace{m c_w \\Delta T_2}_{\\text{Stage 3}} + \\underbrace{m L_v}_{\\text{Stage 4}} + \\underbrace{m c_{\\text{steam}} \\Delta T_3}_{\\text{Stage 5}}')
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center font-mono text-xs">
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
            <span className="text-[10px] text-white/40 block">Stage 1</span>
            <span className="font-bold text-cyan-300">Ice Warming</span>
            <span className="text-[10px] text-white/60 block">c = 2100 J/kg·K</span>
          </div>
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 space-y-0.5">
            <span className="text-[10px] text-cyan-300/60 block">Stage 2</span>
            <span className="font-bold text-cyan-300">Melting (0°C)</span>
            <span className="text-[10px] text-white/60 block">L_f = 334 kJ/kg</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
            <span className="text-[10px] text-white/40 block">Stage 3</span>
            <span className="font-bold text-blue-300">Water Warming</span>
            <span className="text-[10px] text-white/60 block">c = 4184 J/kg·K</span>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-0.5">
            <span className="text-[10px] text-amber-300/60 block">Stage 4</span>
            <span className="font-bold text-amber-300">Boiling (100°C)</span>
            <span className="text-[10px] text-white/60 block">L_v = 2260 kJ/kg</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 space-y-0.5">
            <span className="text-[10px] text-white/40 block">Stage 5</span>
            <span className="font-bold text-red-400">Steam Warming</span>
            <span className="text-[10px] text-white/60 block">c = 2010 J/kg·K</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: REGELATION & PRESSURE VARIATION ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Pressure Dependence of Phase Changes: Regelation &amp; Boiling
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Pressure Alters Phase Transition Temperatures
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          {/* Regelation */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">Regelation (Ice Melting Under Pressure)</span>
            <p className="text-white/70 leading-relaxed">
              For substances that <em>expand upon freezing</em> (such as water: <InlineMath math="V_{\text{ice}} > V_{\text{water}}" />), increasing external pressure depresses the melting point according to the Clausius-Clapeyron equation:
            </p>
            <div
              className="py-1 text-cyan-300 font-mono text-center"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\frac{dT}{dP} = \\frac{T \\Delta V}{L_f} < 0 \\quad (\\text{since } \\Delta V = V_{\\text{liquid}} - V_{\\text{ice}} < 0)')
              }}
            />
            <p className="text-white/70">
              When a weighted thin wire is draped across an ice block, high pressure beneath the wire lowers the melting point below 0°C, melting the ice. As the wire passes, pressure returns to 1 atm and the water refreezes above the wire! The wire cuts through without splitting the block.
            </p>
          </div>

          {/* Boiling Point Variation */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">Boiling Point Under Variable Pressure</span>
            <p className="text-white/70 leading-relaxed">
              A liquid boils when its saturated vapor pressure equals external atmospheric pressure (<span className="font-mono text-amber-300"><InlineMath math="P_{\text{vap}}(T) = P_{\text{ext}}" /></span>):
            </p>
            <ul className="list-disc list-inside space-y-1 text-white/80 pl-1">
              <li><strong>High Altitudes (e.g. Mount Everest, 0.33 atm):</strong> Atmospheric pressure is low, so water boils at only ~71°C. Food cooks very slowly because cooking depends on water temperature, not whether it is bubbling!</li>
              <li><strong>Pressure Cooker (~2 atm):</strong> Confined steam elevates internal pressure to ~200 kPa, raising boiling point to ~120°C. Cooking speed increases dramatically.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Heating Curve &amp; Latent Heat Plateau Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Scrub the enthalpy input slider to watch 1 kg of water transition through all 5 thermodynamic stages. Observe how pressure alters boiling plateaus.
        </p>

        <HeatingCurveLab />
      </section>

      {/* ── SECTION 05: SOLVED EXAMPLES ────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Worked Instructional Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions (IISER IAT Standards)
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Enthalpy Calculation Across All 5 Stages
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Complete Cycle
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            How much total heat is required to transform 500 g of ice at -15.0°C into superheated steam at 115.0°C at 1 atm? (Take <span className="font-mono text-amber-300">c_ice = 2100 J/(kg·K)</span>, <span className="font-mono text-amber-300">L_f = 3.34 × 10⁵ J/kg</span>, <span className="font-mono text-amber-300">c_w = 4184 J/(kg·K)</span>, <span className="font-mono text-amber-300">L_v = 2.26 × 10⁶ J/kg</span>, <span className="font-mono text-amber-300">c_steam = 2010 J/(kg·K)</span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate each stage for m = 0.500 kg</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_1 (\\text{Ice } -15^\\circ \\to 0^\\circ\\text{C}) = 0.500 \\times 2100 \\times 15 = 15,750\\text{ J} = 15.75\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_2 (\\text{Melting ice at } 0^\\circ\\text{C}) = 0.500 \\times 334,000 = 167,000\\text{ J} = 167.00\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_3 (\\text{Water heating } 0^\\circ \\to 100^\\circ\\text{C}) = 0.500 \\times 4184 \\times 100 = 209,200\\text{ J} = 209.20\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_4 (\\text{Vaporizing water at } 100^\\circ\\text{C}) = 0.500 \\times 2,260,000 = 1,130,000\\text{ J} = 1130.00\\text{ kJ}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_5 (\\text{Steam heating } 100^\\circ \\to 115^\\circ\\text{C}) = 0.500 \\times 2010 \\times 15 = 15,075\\text{ J} = 15.08\\text{ kJ}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Sum all five stages</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{total}} = 15.75 + 167.00 + 209.20 + 1130.00 + 15.08 = \\mathbf{1537.03\\text{ kJ} \\approx 1.54 \\times 10^6\\text{ J}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Vaporization alone (<span className="font-mono text-amber-300">Q_4 = 1130 kJ</span>) represents 73.5% of the total energy required!
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Mixing Steam at 100°C with Ice at 0°C
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Extreme Phase Interaction
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A mass <span className="font-mono text-amber-300">m_s = 10.0 g</span> of dry steam at 100.0°C is passed into a calorimeter containing <span className="font-mono text-amber-300">m_ice = 50.0 g</span> of ice at 0.0°C. Assuming zero heat loss to surroundings and negligible vessel thermal mass, what is the final temperature of the resulting water?
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Check if steam has enough latent heat to melt all the ice</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{melt all ice}} = m_{\\text{ice}} L_f = (0.050\\text{ kg})(334,000\\text{ J/kg}) = 16,700\\text{ J}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{steam condense}} = m_s L_v = (0.010\\text{ kg})(2,260,000\\text{ J/kg}) = 22,600\\text{ J}') }} />
            <p className="text-emerald-300 font-sans font-bold">Since Q_condense (22,600 J) &gt; Q_melt (16,700 J), all ice melts, and the mixture warms well above 0°C!</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Set up energy conservation for final temperature T_f</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{steam lost}} = m_s L_v + m_s c_w (100 - T_f)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{ice gained}} = m_{\\text{ice}} L_f + m_{\\text{ice}} c_w (T_f - 0)') }} />
            <p className="text-white/70">22,600 + (0.010 × 4184)(100 - T_f) = 16,700 + (0.050 × 4184) T_f</p>
            <p className="text-white/70">22,600 + 4184 - 41.84 T_f = 16,700 + 209.2 T_f</p>
            <p className="text-white/70">26,784 - 16,700 = (209.2 + 41.84) T_f</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('10084 = 251.04 T_f \\implies T_f = \\frac{10084}{251.04} = \\mathbf{40.17^\\circ\\text{C}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Clausius-Clapeyron Pressure Cooking
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Thermodynamic Boiling
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A commercial pressure cooker is fitted with a safety relief valve consisting of a 100.0 g weighted cap covering a steam nozzle hole of area <span className="font-mono text-amber-300">A = 5.0 mm²</span>. At what internal pressure and approximate boiling temperature will water boil inside this cooker? (<span className="font-mono text-amber-300"><InlineMath math="P_{\text{atm}} = 1.013 \times 10^5\text{ Pa}" /></span>, <span className="font-mono text-amber-300">g = 9.80 m/s²</span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute excess gauge pressure required to lift the cap</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('A = 5.0 \\times 10^{-6}\\text{ m}^2, \\quad F_{\\text{weight}} = m g = (0.100\\text{ kg})(9.80\\text{ m/s}^2) = 0.980\\text{ N}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{\\text{gauge}} = \\frac{F}{A} = \\frac{0.980\\text{ N}}{5.0 \\times 10^{-6}\\text{ m}^2} = 1.960 \\times 10^5\\text{ Pa} = 196.0\\text{ kPa}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Compute absolute internal operating pressure</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{\\text{abs}} = P_{\\text{gauge}} + P_{\\text{atm}} = 1.960 \\times 10^5 + 1.013 \\times 10^5 = \\mathbf{2.973 \\times 10^5\\text{ Pa} \\approx 2.93\\text{ atm}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Estimate elevated boiling point</span>
            <p className="text-amber-300 font-sans">From steam tables at P ≈ 3.0 bar, boiling temperature is approximately 133°C.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: MISCONCEPTIONS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Common Misconceptions &amp; IISER IAT Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Exam Traps in Phase Transitions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;Steam at 100°C Causes the Same Burn as Water at 100°C&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Steam at 100°C causes catastrophic, deep-tissue thermal burns far more severe than boiling water at 100°C. When 1 g of boiling water touches skin and cools to 40°C, it delivers <span className="font-mono text-amber-300">1 × 4.184 × 60 ≈ 251 J</span>. When 1 g of steam touches skin, it first <em>condenses</em>, instantly dumping <span className="font-mono text-red-300">2260 J</span> of latent heat before the resulting water even begins to cool! Steam delivers over <strong>10 times more heat</strong>!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Evaporation with Boiling</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Evaporation is an exclusively <em>surface phenomenon</em> occurring spontaneously at <em>any temperature</em> where energetic surface molecules escape into the vapor phase. Boiling is a <em>bulk phenomenon</em> occurring only at the boiling point, where vapor pressure equals ambient pressure and vapor bubbles nucleate inside the body of the liquid.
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
            <span>{isCompleted ? 'Module 07 Completed' : 'Mark Module 07 Complete'}</span>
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
              <span>Next: Heat Transfer (Conduction, Convection, Radiation)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
