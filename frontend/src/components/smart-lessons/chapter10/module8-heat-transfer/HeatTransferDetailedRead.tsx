import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Flame,
  Sun,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { HeatTransferLab } from './HeatTransferLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function HeatTransferDetailedRead({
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
      {/* ── SECTION 01: THREE MODES OF HEAT TRANSFER ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • The Three Fundamental Mechanisms of Heat Transfer
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Thermal Energy Traverses Space and Matter
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Whenever a temperature gradient exists between two regions, nature inevitably seeks thermal equilibrium. Heat is transported across matter and vacuum through three distinct physical mechanisms:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">1. Conduction (Molecular Collision)</span>
            <p className="text-white/70">Heat transfer through stationary matter without any macroscopic motion of the material, occurring via atomic lattice vibrations (phonons) and free electron diffusion in metals.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">2. Convection (Bulk Fluid Advection)</span>
            <p className="text-white/70">Heat transfer by the actual bulk macroscopic movement of heated fluid parcels driven by buoyancy (natural convection) or external pumps and fans (forced convection).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="font-mono font-bold text-purple-400">3. Radiation (Electromagnetic Waves)</span>
            <p className="text-white/70">Heat transfer via electromagnetic photon emission from vibrating charges. Requires no intervening material medium; traverses the absolute vacuum of outer space at light speed <span className="font-mono text-purple-300">c</span>.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: FOURIER'S LAW & CONDUCTION ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Conduction &amp; Fourier&apos;s Law
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Steady-State Thermal Conduction &amp; Temperature Gradient
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1822, Joseph Fourier established that the rate of heat flow through a cross-section of area <span className="font-mono text-amber-300">A</span> is directly proportional to the area and the negative spatial temperature gradient:
        </p>

        {/* Fourier Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Fourier&apos;s Law of 1D Conduction
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('H = \\frac{dQ}{dt} = -k A \\frac{dT}{dx} \\implies H = \\frac{k A (T_1 - T_2)}{L}')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <span className="font-mono text-amber-300">k</span> is the thermal conductivity of the material (W/(m·K)), <span className="font-mono text-amber-300">A</span> is cross-sectional area, <span className="font-mono text-amber-300">L</span> is slab thickness, and <span className="font-mono text-amber-300">T_1 - T_2</span> is the temperature difference across the faces.
          </p>
        </div>

        {/* Electrical Analogy Card */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            The Thermal Resistance Analogy (Ohm&apos;s Law for Heat)
          </span>
          <p className="text-white/70">
            Notice the profound isomorphism with Ohm&apos;s law (<span className="font-mono text-cyan-300"><InlineMath math="I = \Delta V / R" /></span>). Heat current <span className="font-mono text-amber-300">H</span> flows under a thermal potential difference <span className="font-mono text-amber-300"><InlineMath math="\Delta T" /></span> against a <strong>thermal resistance</strong> <span className="font-mono text-amber-300"><InlineMath math="R_{\text{th}}" /></span>:
          </p>
          <div
            className="py-1 text-cyan-300 font-mono text-center font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('R_{\\text{th}} = \\frac{L}{k A} \\iff H = \\frac{\\Delta T}{R_{\\text{th}}}')
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-white/80">
            <div>
              <span className="font-bold text-amber-400 block">Series Slabs (Equal Heat Current H):</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('R_{\\text{eq}} = R_1 + R_2 = \\frac{L_1}{k_1 A} + \\frac{L_2}{k_2 A}') }} />
              <div dangerouslySetInnerHTML={{ __html: renderMath('T_{\\text{interface}} = \\frac{k_1 L_2 T_1 + k_2 L_1 T_2}{k_1 L_2 + k_2 L_1}') }} />
            </div>
            <div>
              <span className="font-bold text-purple-400 block">Parallel Slabs (Equal ΔT):</span>
              <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} \\implies k_{\\text{eq}} = \\frac{k_1 A_1 + k_2 A_2}{A_1 + A_2}') }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CONVECTION ─────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Convection: Buoyancy &amp; Fluid Circulation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Natural vs Forced Convection &amp; Coastal Breeze Cycles
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In fluids (liquids and gases), heat transfer occurs overwhelmingly by <strong>convection</strong>. When a region of fluid is heated, it expands by volumetric expansion (<span className="font-mono text-cyan-300"><InlineMath math="\Delta V = V_0 \gamma \Delta T" /></span>). Because mass is conserved, its density decreases (<span className="font-mono text-cyan-300"><InlineMath math="\rho = m/V" /></span>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">Natural Convection (Gravity-Driven)</span>
            <p className="text-white/70 leading-relaxed">
              Archimedes&apos; buoyant force (<span className="font-mono text-cyan-300"><InlineMath math="F_b = (\rho_{\text{ambient}} - \rho_{\text{hot}}) g V" /></span>) pushes the warmer, lighter fluid parcel upward. Denser, colder fluid sinks to take its place, setting up a continuous <strong>convection cell</strong>.
            </p>
            <p className="text-white/50 text-[11px] italic">
              Key Fact: In a zero-gravity orbiting spacecraft, natural convection ceases completely! A candle flame in microgravity forms a dim, spherical dome that starves of oxygen because hot CO₂ does not rise.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-blue-500/20 space-y-2">
            <span className="font-bold text-blue-400 font-mono text-sm block">Sea Breeze and Land Breeze Cycles</span>
            <p className="text-white/70 leading-relaxed">
              Because land (soil/rock) has a much lower specific heat than the ocean (<span className="font-mono text-amber-300"><InlineMath math="c_{\text{land}} \ll c_{\text{water}}" /></span>):
            </p>
            <ul className="list-disc list-inside space-y-1 text-white/80 pl-1">
              <li><strong>Daytime (Sea Breeze):</strong> Land heats up much faster than water. Air over land rises; cool air from the sea blows inland.</li>
              <li><strong>Nighttime (Land Breeze):</strong> Land cools down rapidly while the sea remains warm. Air over water rises; cool air from land blows out to sea.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: RADIATION ──────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-purple-400">
            Section 04 • Thermal Radiation: Stefan-Boltzmann &amp; Wien&apos;s Laws
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Electromagnetic Emission &amp; The T⁴ Stefan-Boltzmann Law
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Every body at any temperature above absolute zero (<span className="font-mono text-purple-300">T &gt; 0 K</span>) spontaneously emits thermal electromagnetic radiation. According to <strong>Prevost&apos;s Theory of Heat Exchanges</strong>, a body simultaneously emits radiation to its surroundings and absorbs radiation from its surroundings. Thermal equilibrium simply means rate of emission equals rate of absorption!
        </p>

        {/* Stefan-Boltzmann Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-purple-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 font-mono block">
            Stefan-Boltzmann Law of Thermal Radiation
          </span>
          <div
            className="overflow-x-auto py-2 text-purple-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('P = \\epsilon \\sigma A T^4 \\implies P_{\\text{net}} = \\epsilon \\sigma A (T^4 - T_s^4)')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <span className="font-mono text-purple-300"><InlineMath math="\sigma = 5.670374 \times 10^{-8}\text{ W/(m}^2\cdot\text{K}^4\text{)}" /></span> is the Stefan-Boltzmann constant, <span className="font-mono text-purple-300">ε</span> is surface emissivity (<span className="font-mono text-purple-300">0 &lt; ε ≤ 1</span>), <span className="font-mono text-purple-300">T</span> is absolute body temperature in Kelvin, and <span className="font-mono text-purple-300">T_s</span> is surrounding temperature.
          </p>
        </div>

        {/* Wien's Displacement Law */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Wien&apos;s Displacement Law: Peak Spectral Wavelength
          </span>
          <p className="text-white/70">
            As a body is heated from room temperature to hundreds of degrees, its emission shifts from invisible infrared to dull red, bright yellow, and incandescent bluish-white. The wavelength <span className="font-mono text-amber-300"><InlineMath math="\lambda_{\text{max}}" /></span> corresponding to maximum spectral emissive power is inversely proportional to absolute temperature:
          </p>
          <div
            className="py-1 text-amber-300 font-mono text-center font-bold text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\lambda_{\\text{max}} \\cdot T = b \\approx 2.8978 \\times 10^{-3} \\text{ m}\\cdot\\text{K}')
            }}
          />
          <p className="text-white/70">
            For the Sun (<span className="font-mono text-amber-300">T ≈ 5800 K</span>), <span className="font-mono text-amber-300"><InlineMath math="\lambda_{\text{max}} = \frac{2.898 \times 10^{-3}}{5800} \approx 500\text{ nm}" /></span> (visible green-yellow light, right at the peak of human eye sensitivity!).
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
          Multimodal Heat Transfer Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Toggle between Fourier composite wall conduction (inspecting interface temperatures and resistance) and Stefan-Boltzmann thermal radiation (inspecting T⁴ power growth and Wien peaks).
        </p>

        <HeatTransferLab />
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
              Example 01 • Series Composite Conduction Wall
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Fourier Law
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            An oven wall of area <span className="font-mono text-amber-300">A = 1.5 m²</span> consists of an inner refractory brick layer (<span className="font-mono text-amber-300">L₁ = 12.0 cm</span>, <span className="font-mono text-amber-300">k₁ = 1.20 W/(m·K)</span>) and an outer insulating fiberglass layer (<span className="font-mono text-amber-300">L₂ = 6.0 cm</span>, <span className="font-mono text-amber-300">k₂ = 0.040 W/(m·K)</span>). The inside face is at 350.0°C and the outside room face is at 25.0°C. Calculate: (a) the interface junction temperature, and (b) the steady-state heat loss rate in Watts.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate thermal resistances of both slabs</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('R_1 = \\frac{L_1}{k_1 A} = \\frac{0.120\\text{ m}}{(1.20)(1.5\\text{ m}^2)} = \\frac{0.120}{1.80} = 0.0667\\text{ K/W}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('R_2 = \\frac{L_2}{k_2 A} = \\frac{0.060\\text{ m}}{(0.040)(1.5\\text{ m}^2)} = \\frac{0.060}{0.060} = 1.0000\\text{ K/W}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('R_{\\text{total}} = R_1 + R_2 = 0.0667 + 1.0000 = \\mathbf{1.0667\\text{ K/W}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate heat current H</span>
            <p>ΔT = 350.0 - 25.0 = 325.0 K</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('H = \\frac{\\Delta T}{R_{\\text{total}}} = \\frac{325.0\\text{ K}}{1.0667\\text{ K/W}} = \\mathbf{304.69\\text{ W}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Solve for interface temperature T_int</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('H = \\frac{T_1 - T_{\\text{int}}}{R_1} \\implies T_1 - T_{\\text{int}} = H R_1 = 304.69 \\times 0.0667 = 20.32^\\circ\\text{C}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_{\\text{int}} = 350.0 - 20.32 = \\mathbf{329.68^\\circ\\text{C}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Notice that the fiberglass accounts for 93.8% of the total thermal resistance (1.000 vs 0.067 K/W), so nearly the entire temperature drop (304.7°C out of 325°C) occurs across the thin insulation layer!
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Stefan-Boltzmann Net Radiation Loss
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              T⁴ Radiation
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A tungsten incandescent filament has surface area <span className="font-mono text-amber-300">A = 0.50 cm²</span> and emissivity <span className="font-mono text-amber-300">ε = 0.35</span>. It operates at <span className="font-mono text-amber-300">T = 2500 K</span> in a bulb evacuated at room temperature (<span className="font-mono text-amber-300">T_s = 300 K</span>). Calculate: (a) total radiative power emitted, and (b) net power radiated.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Set parameters in SI units</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('A = 0.50 \\times 10^{-4}\\text{ m}^2, \\quad \\sigma = 5.670 \\times 10^{-8}\\text{ W/(m}^2\\text{·K}^4\\text{)}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T^4 = (2500)^4 = 3.90625 \\times 10^{13}\\text{ K}^4') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_s^4 = (300)^4 = 8.10 \\times 10^9\\text{ K}^4 \\quad (\\text{Notice } T_s^4 \\text{ is nearly 5000 times smaller!})') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate total power emitted</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P = \\epsilon \\sigma A T^4 = (0.35)(5.670 \\times 10^{-8})(0.50 \\times 10^{-4})(3.90625 \\times 10^{13}) = \\mathbf{38.76\\text{ W}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate net power radiated</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{\\text{net}} = \\epsilon \\sigma A (T^4 - T_s^4) \\approx P_{\\text{emitted}} - 0.008\\text{ W} \\approx \\mathbf{38.75\\text{ W}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Wien&apos;s Law &amp; Solar Temperature
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Astrophysics Application
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Spectrophotometric measurements of sunlight determine that the maximum solar spectral emissive power occurs at a wavelength of <span className="font-mono text-amber-300"><InlineMath math="\lambda_{\text{max}} = 490.0\text{ nm}" /></span>. Taking Wien&apos;s displacement constant <span className="font-mono text-amber-300"><InlineMath math="b = 2.898 \times 10^{-3}\text{ m}\cdot\text{K}" /></span>, estimate the effective surface temperature of the Sun.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Convert wavelength to meters</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\lambda_{\\text{max}} = 490.0 \\times 10^{-9}\\text{ m}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply Wien&apos;s Displacement Law</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\lambda_{\\text{max}} T = b \\implies T = \\frac{b}{\\lambda_{\\text{max}}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T = \\frac{2.898 \\times 10^{-3}\\text{ m·K}}{490.0 \\times 10^{-9}\\text{ m}} = \\frac{2898000}{490.0} = \\mathbf{5914.3\\text{ K}} \\approx \\mathbf{5914\\text{ K}}') }} />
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
          Exam Traps in Heat Transfer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Writing (T - T_s)⁴ Instead of (T⁴ - T_s⁴)</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              In Stefan-Boltzmann radiation, net power depends on the difference of the fourth powers: <span className="font-mono text-cyan-300"><InlineMath math="(T^4 - T_s^4)" /></span>. Students constantly write <span className="font-mono text-red-300"><InlineMath math="(T - T_s)^4" /></span>, which is mathematically and physically disastrous! For example, <span className="font-mono text-amber-300"><InlineMath math="500^4 - 300^4 = 5.44 \times 10^{10}" /></span>, whereas <span className="font-mono text-red-300"><InlineMath math="(500 - 300)^4 = 200^4 = 1.6 \times 10^9" /></span> (off by a factor of 34!).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Forgetting to Convert Temperatures to Kelvin</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              While temperature differences in conduction (<span className="font-mono text-amber-300"><InlineMath math="T_1 - T_2" /></span>) yield the same numerical value in Celsius or Kelvin, radiation formulas (<span className="font-mono text-amber-300"><InlineMath math="T^4" /></span> and Wien&apos;s law <span className="font-mono text-amber-300"><InlineMath math="\lambda T = b" /></span>) <strong>ABSOLUTELY REQUIRE KELVIN</strong>! Using Celsius produces nonsense.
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
            <span>{isCompleted ? 'Module 08 Completed' : 'Mark Module 08 Complete'}</span>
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
              <span>Next: Newton&apos;s Law of Cooling</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
