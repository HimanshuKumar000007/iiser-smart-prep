import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Maximize2,
  Droplets,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ThermalExpansionLab } from './ThermalExpansionLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ThermalExpansionDetailedRead({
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
      {/* ── SECTION 01: MICROSCOPIC ORIGIN ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Microscopic Origin of Thermal Expansion
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Do Solids Expand When Heated? Anharmonic Vibrations
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In a solid crystal lattice, neighboring atoms are held in equilibrium by interatomic bonds that behave like non-ideal springs. If the interatomic potential energy curve were a perfectly symmetrical parabola (<InlineMath math="U(r) = \frac{1}{2} k (r - r_0)^2" />, simple harmonic motion), an atom would vibrate symmetrically about its equilibrium separation <InlineMath math="r_0" />, and <strong>no thermal expansion would occur</strong>!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          However, real interatomic potential energy wells (e.g. Lennard-Jones potential) are inherently <strong>asymmetric (anharmonic)</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. Steep Repulsive Wall (r &lt; r₀)</span>
            <p className="text-white/70 leading-relaxed">
              When atoms are pushed closer than their equilibrium spacing <span className="font-mono text-amber-300">r_0</span>, overlapping electron clouds generate colossal Pauli electrostatic repulsion. The curve rises almost vertically like a brick wall.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">2. Gentle Attractive Slope (r &gt; r₀)</span>
            <p className="text-white/70 leading-relaxed">
              When atoms pull apart, attractive dispersion forces drop off gently with distance. As temperature rises, atoms oscillate to higher total energy levels; because the right side of the well is broader than the left, the <strong>time-averaged separation ⟨r⟩ shifts outward</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL COEFFICIENTS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Linear, Superficial and Cubical Expansion
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Formulating α, β, and γ and Proving α = β/2 = γ/3
        </h2>

        {/* Master Formula Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-amber-400 uppercase block">Linear Expansion</span>
            <div
              className="py-1 text-amber-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta L = L_0 \\alpha \\Delta T')
              }}
            />
            <p className="text-[11px] text-white/50">Coefficient <InlineMath math="\alpha" /> (K⁻¹)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070D1F] border border-cyan-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-cyan-400 uppercase block">Superficial Expansion</span>
            <div
              className="py-1 text-cyan-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta A = A_0 \\beta \\Delta T')
              }}
            />
            <p className="text-[11px] text-white/50">Coefficient <InlineMath math="\beta \approx 2\alpha" /> (K⁻¹)</p>
          </div>

          <div className="p-4 rounded-xl bg-[#070D1F] border border-emerald-500/30 text-center space-y-1">
            <span className="text-[11px] font-mono font-bold text-emerald-400 uppercase block">Cubical Expansion</span>
            <div
              className="py-1 text-emerald-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta V = V_0 \\gamma \\Delta T')
              }}
            />
            <p className="text-[11px] text-white/50">Coefficient <InlineMath math="\gamma \approx 3\alpha" /> (K⁻¹)</p>
          </div>
        </div>

        {/* Derivation Proof Card */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Derivation: Proving That β = 2α and γ = 3α for Isotropic Solids
          </span>
          <p className="text-white/70">
            Consider a rectangular sheet with initial dimensions <InlineMath math="L_1" /> and <InlineMath math="L_2" />, giving initial area <InlineMath math="A_0 = L_1 L_2" />. Upon heating by <InlineMath math="\Delta T" />:
          </p>
          <div
            className="py-1 text-amber-300 font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('A = L_1(1 + \\alpha \\Delta T) \\cdot L_2(1 + \\alpha \\Delta T) = L_1 L_2 (1 + 2\\alpha\\Delta T + \\alpha^2 \\Delta T^2)')
            }}
          />
          <p className="text-white/70">
            Since <span className="font-mono text-amber-300">α ≈ 10⁻⁵ K⁻¹</span>, the second-order term <span className="font-mono text-amber-300">α² ΔT² ≈ 10⁻¹⁰</span> is negligible:
          </p>
          <div
            className="py-1 text-cyan-300 font-mono font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('A \\approx A_0 (1 + 2\\alpha\\Delta T) \\implies \\beta = 2\\alpha')
            }}
          />
          <p className="text-white/70">
            Similarly, for a cuboid of initial volume <span className="font-mono text-amber-300">V_0 = L_1 L_2 L_3</span>:
          </p>
          <div
            className="py-1 text-emerald-300 font-mono font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('V = V_0(1 + \\alpha\\Delta T)^3 \\approx V_0(1 + 3\\alpha\\Delta T) \\implies \\gamma = 3\\alpha')
            }}
          />
          <div
            className="text-amber-400 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\alpha : \\beta : \\gamma = 1 : 2 : 3 \\iff \\alpha = \\frac{\\beta}{2} = \\frac{\\gamma}{3}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 03: THERMAL STRESS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Constrained Expansion &amp; Thermal Stress
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Colossal Mechanical Forces in Rigidly Clamped Members
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a structural rod (such as a railway track or pipeline) is heated, it attempts to expand by <InlineMath math="\Delta L = L_0 \alpha \Delta T" />. If rigid end supports completely prevent this elongation, the support walls must exert an equal compressive mechanical force to compress the rod back by <InlineMath math="\Delta L" />.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-red-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 font-mono block">
            Thermal Stress and Thermal Thrust Force
          </span>
          <div
            className="overflow-x-auto py-2 text-red-300 font-bold text-lg"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\sigma = \\frac{F}{A} = Y \\alpha \\Delta T \\implies F = Y A \\alpha \\Delta T')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <InlineMath math="Y" /> is Young&apos;s modulus, <InlineMath math="\alpha" /> is linear expansion coefficient, and <InlineMath math="A" /> is cross-sectional area.
          </p>
        </div>

        <p className="text-xs text-white/70 font-sans">
          <strong>Remarkable Fact:</strong> Thermal stress <InlineMath math="\sigma" /> is completely independent of the original length <InlineMath math="L_0" /> of the rod! A 1-meter steel rod and a 100-meter steel rod experience the exact same crushing stress when their temperature rises by 50°C! This is why railway tracks must have expansion gaps or heavy prestressed anchors.
        </p>
      </section>

      {/* ── SECTION 04: ANOMALOUS EXPANSION OF WATER ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Anomalous Behavior of Water Between 0°C and 4°C
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The 4°C Density Inversion &amp; Biological Preservation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Almost all liquids continuously expand as they are heated and contract as they are cooled. <strong>Liquid water is a profound exception</strong>. As water is cooled from room temperature, it contracts normally until it reaches <span className="font-mono text-cyan-300">3.98°C ≈ 4°C</span>. Below 4°C, water begins to <em>expand</em> as it cools further down to 0°C!
        </p>

        <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-2 font-sans text-xs">
          <span className="font-bold text-cyan-300 font-mono text-sm block">Molecular Explanation: Open Hydrogen-Bonded Cage Collapse</span>
          <p className="text-white/70 leading-relaxed">
            In solid ice (0°C), water molecules form a rigid, open, hexagonal crystal lattice held by hydrogen bonds, leaving large hollow hexagonal channels. When ice melts at 0°C, many hydrogen bonds break and the open framework partially collapses, allowing molecules to pack closer together—so liquid water at 0°C is actually denser than ice!
          </p>
          <p className="text-white/70 leading-relaxed">
            Between 0°C and 4°C, two competing processes occur: (1) continued collapse of open cage clusters (tending to decrease volume), and (2) ordinary thermal expansion due to increased kinetic vibration (tending to increase volume). Up to 4°C, the collapse effect dominates, causing water to contract. Above 4°C, ordinary thermal agitation dominates, causing normal expansion. Hence, <strong>water has its minimum volume and maximum density (1000 kg/m³) at 4°C</strong>.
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
          Thermal Expansion, Clamped Stress &amp; Water Anomaly Lab
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Toggle between free expansion and rigid clamping to calculate induced thermal stress. Test bimetallic curvature and explore the 4°C water density inversion.
        </p>

        <ThermalExpansionLab />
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
              Example 01 • Railway Track Expansion Gap Design
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Civil Engineering Physics
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Steel rails each of length 12.0 m are laid on a cool morning at 15.0°C. If the maximum expected summer temperature of the rails is 55.0°C, what minimum expansion gap <InlineMath math="\Delta L" /> must be left between adjacent rails to prevent thermal buckling? (Take <InlineMath math="\alpha_{\text{steel}} = 1.20 \times 10^{-5}\text{ K}^{-1}" />).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Identify parameters and temperature change</span>
            <p className="text-white/70">L₀ = 12.0 m, α = 1.20 × 10⁻⁵ K⁻¹</p>
            <p className="text-white/70">ΔT = 55.0°C - 15.0°C = 40.0 K</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate elongation of a single rail</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta L = L_0 \\alpha \\Delta T = (12.0\\text{ m})(1.20 \\times 10^{-5}\\text{ K}^{-1})(40.0\\text{ K}) = \\mathbf{5.76\\text{ mm}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Engineering Conclusion</span>
            <p className="text-emerald-300 font-sans font-semibold">A gap of at least 5.76 mm (approx 6 mm) must be provided between successive rails to prevent buckling.</p>
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Thermal Stress and Crushing Force
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Elasticity &amp; Thermal
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A heavy copper rod of cross-sectional area <span className="font-mono text-amber-300">A = 8.0 cm²</span> and length 1.5 m is clamped between two rigid immovable walls at 20°C. If its temperature is raised to 100°C, determine: (a) the thermal strain, (b) the thermal stress in the rod, and (c) the force exerted on each wall. (Given: <span className="font-mono text-amber-300">Y = 1.30 × 10¹¹ Pa</span>, <span className="font-mono text-amber-300"><InlineMath math="\alpha = 1.70 \times 10^{-5}\text{ K}^{-1}" /></span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate thermal strain</span>
            <p className="text-white/70">ΔT = 100 - 20 = 80 K</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\varepsilon_{\\text{th}} = \\alpha \\Delta T = (1.70 \\times 10^{-5})(80) = \\mathbf{1.36 \\times 10^{-3}} \\quad (0.136\\%)') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate thermal stress</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\sigma = Y \\varepsilon_{\\text{th}} = (1.30 \\times 10^{11}\\text{ Pa})(1.36 \\times 10^{-3}) = \\mathbf{176.8\\text{ MPa}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate compressive force F</span>
            <p className="text-white/70">A = 8.0 cm² = 8.0 × 10⁻⁴ m²</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('F = \\sigma A = (1.768 \\times 10^8\\text{ N/m}^2)(8.0 \\times 10^{-4}\\text{ m}^2) = \\mathbf{141.4\\text{ kN}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: A force of 141.4 kN is equivalent to supporting the weight of over 14 metric tons of mass!
          </p>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Expansion of a Cavity in a Solid Block
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Cavity Theorem
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A solid aluminum block has an internal hollow spherical cavity of volume <span className="font-mono text-amber-300">V_0 = 500.0 cm³</span> at 20°C. If the block is heated uniformly to 120°C, calculate the change in volume of the hollow cavity. (<span className="font-mono text-amber-300"><InlineMath math="\alpha_{\text{Al}} = 2.40 \times 10^{-5}\text{ K}^{-1}" /></span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Apply the Cavity Theorem</span>
            <p className="text-amber-300 font-sans">Every cavity expands upon heating as if it were completely filled with the surrounding solid!</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\gamma_{\\text{Al}} = 3 \\alpha_{\\text{Al}} = 3 \\times (2.40 \\times 10^{-5}) = 7.20 \\times 10^{-5}\\text{ K}^{-1}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate change in cavity volume</span>
            <p>ΔT = 120 - 20 = 100 K</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta V_{\\text{cavity}} = V_0 \\gamma \\Delta T = (500.0\\text{ cm}^3)(7.20 \\times 10^{-5}\\text{ K}^{-1})(100\\text{ K}) = \\mathbf{+3.60\\text{ cm}^3}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('V_{\\text{final}} = 500.0 + 3.60 = \\mathbf{503.60\\text{ cm}^3}') }} />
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
          Exam Traps in Thermal Expansion
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Believing Holes Shrink During Heating</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Students frequently imagine that metal expands into empty spaces, reducing the size of internal holes. <strong>This is false.</strong> Thermal expansion acts like a photographic magnification: every single distance between any two points in the body increases. Holes, cavities, and bores expand with the exact coefficient <InlineMath math="\alpha" /> of the solid.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Forgetting that Water Expands Below 4°C</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              When water at 4°C is cooled down to 0°C, its volume increases! If a glass bottle is filled completely with water at 4°C and sealed, placing it in a freezer will cause the bottle to shatter as water cools toward 0°C and solidifies into ice.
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
            <span>{isCompleted ? 'Module 04 Completed' : 'Mark Module 04 Complete'}</span>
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
              <span>Next: Specific Heat Capacity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
