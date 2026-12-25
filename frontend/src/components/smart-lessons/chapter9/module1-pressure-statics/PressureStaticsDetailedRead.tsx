import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Gauge,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { HydrostaticPressureLab } from './HydrostaticPressureLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function PressureStaticsDetailedRead({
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
      return `<code class="font-mono text-cyan-300">{"${latex}"}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Physical Intuition &amp; The Fluid State
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What Makes a Fluid Unique: Continuous Shear Deformation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In solid mechanics, applying a tangential shear force causes a fixed static angular distortion quantified by shear strain <span className="font-mono text-cyan-300">γ = τ / G</span>. In stark contrast, <strong>fluids (liquids and gases) cannot sustain any static shear stress</strong>, no matter how small. When subjected to tangential traction, fluid layers continuously glide past one another—they <em>flow</em> until the external shear ceases or until solid boundaries constrain them.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Deep-Sea Scuba Diving</span>
            <p className="text-white/70">As a diver descends, water pressure increases rapidly by ~1 atmosphere for every 10 meters of depth, compressing eardrums and wet-suit neoprene evenly from all directions.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Hydroelectric Dam Architecture</span>
            <p className="text-white/70">Concrete gravity dams are always engineered with a triangular cross-section: thin near the water surface, but enormously thick at the bedrock base to resist the massive hydrostatic head.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Hydraulic Mechanical Advantage</span>
            <p className="text-white/70">A technician presses a modest foot pedal generating 200 N of force, which hydraulic oil transmits through enclosed brake lines to generate over 10,000 N at the wheel calipers.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: DEFINITION OF PRESSURE ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Normal Contact Force &amp; Fluid Pressure
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Defining Fluid Pressure: An Isotropic Scalar
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Because a static fluid cannot resist shear, the force exerted by a stationary fluid on any immersed solid surface or adjoining parcel of fluid is <strong>strictly perpendicular (normal)</strong> to that surface at every point. If a tangential force component existed, the fluid would immediately flow!
        </p>

        {/* Pressure Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Definition of Fluid Pressure
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('P = \\lim_{\\Delta A \\to 0} \\frac{\\Delta F_\\perp}{\\Delta A} = \\frac{F_\\perp}{A}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            The SI unit of pressure is the <strong>Pascal (Pa)</strong>, defined as <span className="font-mono text-cyan-300">1 Pa = 1 N/m² = 1 kg/(m·s²)</span>. Its dimensional formula is <span className="font-mono text-cyan-300">[M L⁻¹ T⁻²]</span>.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-sans text-xs">
          <h4 className="font-mono font-bold text-cyan-300">Why Is Pressure a Scalar and Not a Vector?</h4>
          <p className="text-white/80 leading-relaxed">
            Students often mistakenly classify pressure as a vector because force <span className="font-mono">F</span> is a vector. However, at any given point inside a static fluid, <strong>pressure acts with identical magnitude in all directions</strong> (omnidirectional). If you immerse a flat sensor disc at depth <span className="font-mono">h</span> and tilt it horizontally, vertically, or obliquely, the recorded pressure is identical. The direction of the resulting force is determined entirely by the orientation of the surface, <span className="font-mono text-cyan-300">dF = P · dA · n̂</span>, where <span className="font-mono">n̂</span> is the outward unit normal of the surface.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: HYDROSTATIC PRESSURE ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Depth-Dependent Hydrostatic Pressure
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation of the Hydrostatic Equation: P = P₀ + ρgh
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a stationary, incompressible fluid of uniform density <span className="font-mono text-cyan-300">ρ</span> in a uniform gravitational field <span className="font-mono text-cyan-300">g</span>. Imagine an arbitrary vertical cylindrical element of fluid having cross-sectional area <span className="font-mono text-cyan-300">A</span>, with its upper face at the surface (pressure <span className="font-mono text-cyan-300">P₀</span>) and its bottom face at vertical depth <span className="font-mono text-cyan-300">h</span> (pressure <span className="font-mono text-cyan-300">P</span>).
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3 font-sans text-xs sm:text-sm text-white/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block text-center">
            Static Equilibrium Force Balance on Fluid Column
          </span>
          <div className="space-y-2 leading-relaxed">
            <p>Because the fluid column is in static equilibrium, the net vertical force on it must be zero:</p>
            <div
              className="py-1 text-center text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\sum F_y = 0 \\implies F_{\\text{bottom}} - F_{\\text{top}} - W_{\\text{fluid}} = 0')
              }}
            />
            <p>1. Upward force exerted by fluid beneath the column on the lower base: <span className="font-mono text-cyan-300">F_bottom = P · A</span></p>
            <p>2. Downward force exerted by the atmosphere/surface on the upper base: <span className="font-mono text-cyan-300">F_top = P₀ · A</span></p>
            <p>3. Downward gravitational weight of the fluid cylinder: <span className="font-mono text-cyan-300">W = m · g = (ρ · V) · g = ρ (A · h) g</span></p>
            <p>Substituting into the force balance:</p>
            <div
              className="py-1 text-center text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('P \\cdot A = P_0 \\cdot A + \\rho A h g \\implies P = P_0 + \\rho g h')
              }}
            />
          </div>
        </div>

        {/* Gauge vs Absolute Pressure Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="font-mono font-bold text-cyan-300">Absolute Pressure (P)</h4>
            <p className="text-white/75 leading-relaxed">
              The true total microscopic force per unit area acting on a surface, taking into account both the ambient atmospheric envelope pressing on the liquid surface and the fluid weight above:
            </p>
            <div
              className="py-1 text-center text-cyan-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_{\\text{abs}} = P_{\\text{atm}} + \\rho g h')
              }}
            />
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="font-mono font-bold text-amber-300">Gauge Pressure (P_gauge)</h4>
            <p className="text-white/75 leading-relaxed">
              The pressure measured relative to local atmospheric pressure. Tire pressure gauges and underwater sensors measure gauge pressure:
            </p>
            <div
              className="py-1 text-center text-amber-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_{\\text{gauge}} = P_{\\text{abs}} - P_{\\text{atm}} = \\rho g h')
              }}
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PASCAL'S LAW & HYDRAULIC SYSTEMS ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Pascal&apos;s Principle &amp; Hydraulic Systems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Pascal&apos;s Principle: Pressure Transmission Without Loss
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Formulated by Blaise Pascal in 1653, <strong>Pascal&apos;s Law</strong> states: <em>A change in pressure applied to any point of an enclosed static incompressible fluid is transmitted undiminished throughout the entire fluid and to the walls of the containing vessel.</em>
        </p>

        {/* Hydraulic Piston Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Hydraulic Lift Force Multiplication &amp; Stroke Relation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\Delta P = \\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1 \\left(\\frac{A_2}{A_1}\\right) = F_1 \\left(\\frac{d_2}{d_1}\\right)^2')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('A_1 \\cdot d_1 = A_2 \\cdot d_2 \\implies W_1 = F_1 d_1 = F_2 d_2 = W_2')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            Because hydraulic liquid is incompressible, the volume displaced by the small piston (<span className="font-mono">V₁ = A₁d₁</span>) exactly equals the volume received by the large piston (<span className="font-mono">V₂ = A₂d₂</span>). Force is amplified by the factor <span className="font-mono">A₂/A₁</span>, but output stroke distance is reduced by the exact same factor—conserving mechanical energy!
          </p>
        </div>
      </section>

      {/* ── SECTION 05: HYDROSTATIC PARADOX & REAL APPLICATIONS ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • The Hydrostatic Paradox &amp; U-Tube Manometers
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Hydrostatic Paradox: Why Shape Does Not Dictate Base Pressure
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider three vessels of radically different geometries: Vessel A (conical widening upward), Vessel B (straight cylinder), and Vessel C (funnel narrowing upward). If all three vessels are filled with the same liquid to the exact same vertical depth <span className="font-mono text-cyan-300">h</span> and share identical bottom base areas <span className="font-mono text-cyan-300">A</span>, which experiences the greatest hydrostatic pressure on its base?
        </p>

        <div className="p-4 rounded-xl bg-[#080D20] border border-cyan-500/20 space-y-2 font-sans text-xs sm:text-sm text-white/80">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Resolution of the Paradox</span>
          </div>
          <p className="leading-relaxed">
            The hydrostatic pressure at the base of every vessel is strictly identical: <span className="font-mono text-cyan-300">P = P₀ + ρgh</span>. Consequently, the downward thrust on the base plate is identical: <span className="font-mono text-cyan-300">F_base = P · A</span>.
          </p>
          <p className="leading-relaxed text-white/70">
            Why does Vessel A contain much more liquid weight than Vessel C? Because the sloping walls of Vessel A exert an upward normal reaction force that partially supports the excess fluid weight. In Vessel C, the inward-sloping walls press downward on the fluid, compensating for the lesser liquid volume.
          </p>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 06 • Interactive Simulation Lab
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Hydrostatic Depth Tank &amp; Hydraulic Press Rig
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between the <strong>Depth Tank</strong> (adjust liquid density, submerged probe depth, gravity, and surface atmospheric pressure) and the <strong>Hydraulic Press</strong> (adjust piston diameters and applied input force to audit force amplification and work conservation).
        </p>

        {/* Embedded Lab */}
        <HydrostaticPressureLab />
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 07 • Fully Solved Numerical Demonstrations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Hydrostatic Pressure &amp; Pascal Calculations
        </h2>

        {/* Example 1.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 1.1
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Hydrostatic &amp; Absolute Pressure at 5.0 m Depth Underwater
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A freshwater lake has density <span className="font-mono text-cyan-300">ρ = 1000 kg/m³</span>. Take atmospheric pressure as <span className="font-mono text-cyan-300">P_atm = 1.013 × 10⁵ Pa</span> and <span className="font-mono text-cyan-300">g = 9.8 m/s²</span>. Calculate (a) the gauge pressure, (b) the absolute pressure at a depth of <span className="font-mono text-cyan-300">h = 5.0 m</span>, and (c) the total inward normal force acting on a flat circular underwater hatch of radius <span className="font-mono text-cyan-300">r = 0.40 m</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Gauge Pressure (P_gauge):</strong></div>
              <div className="pl-3 text-cyan-300">
                P_gauge = ρ · g · h = (1000 kg/m³) × 9.8 m/s² × 5.0 m<br />
                P_gauge = 49,000 Pa = <span className="text-emerald-300 font-bold">49.0 kPa (~0.484 atm)</span>
              </div>
              <div>• <strong>(b) Absolute Pressure (P_abs):</strong></div>
              <div className="pl-3 text-cyan-300">
                P_abs = P_atm + P_gauge = 101,325 Pa + 49,000 Pa<br />
                P_abs = 150,325 Pa ≈ <span className="text-emerald-300 font-bold">150.3 kPa (~1.484 atm)</span>
              </div>
              <div>• <strong>(c) Force on the Circular Hatch:</strong></div>
              <div className="pl-3 text-cyan-300">
                A = π r² = π (0.40 m)² = 0.16 π ≈ 0.5027 m²<br />
                F_total = P_abs · A = 150,325 Pa × 0.5027 m² ≈ <span className="text-emerald-300 font-bold">75,570 N (75.6 kN)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Key Verification:</strong> Every 10.3 m of freshwater adds approximately 1 full atmosphere (101.3 kPa) of pressure. At 5 m, the gauge pressure of 49 kPa exactly matches our analytical prediction!
            </p>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 1.2
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Hydraulic Car Lift Force Amplification &amp; Stroke Displacement
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A hydraulic service station lift has a small input piston of diameter <span className="font-mono text-cyan-300">d₁ = 5.0 cm</span> and a large output ram of diameter <span className="font-mono text-cyan-300">d₂ = 30.0 cm</span>. It is used to support an SUV of mass <span className="font-mono text-cyan-300">M = 1500 kg</span>. Taking <span className="font-mono text-cyan-300">g = 9.8 m/s²</span>, determine (a) the minimum input force <span className="font-mono">F₁</span> required, and (b) how far the small piston must be pushed downward to raise the SUV by <span className="font-mono">d₂ = 5.0 cm</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Output Force &amp; Area Ratio:</strong></div>
              <div className="pl-3 text-cyan-300">
                F₂ = M · g = 1500 kg × 9.8 m/s² = 14,700 N<br />
                Area ratio A₂ / A₁ = (d₂ / d₁)² = (30 cm / 5 cm)² = (6)² = 36<br />
                F₁ = F₂ / (A₂ / A₁) = 14,700 N / 36 = <span className="text-emerald-300 font-bold">408.3 N (~41.7 kg-force)</span>
              </div>
              <div>• <strong>(b) Stroke Distance:</strong></div>
              <div className="pl-3 text-cyan-300">
                Volume conservation: A₁ · d₁ = A₂ · d₂<br />
                d₁ = d₂ · (A₂ / A₁) = 5.0 cm × 36 = <span className="text-emerald-300 font-bold">180 cm (1.80 m)</span>
              </div>
              <div>• <strong>Work Equality Check:</strong></div>
              <div className="pl-3 text-cyan-300">
                W_in = F₁ · d₁ = 408.3 N × 1.80 m ≈ 735 J<br />
                W_out = F₂ · d₂ = 14,700 N × 0.05 m = 735 J (Identical!)
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Takeaway:</strong> A person weighing 42 kg can easily lift a 1.5-ton vehicle by standing on the small piston, but must depress the piston through 1.8 meters to gain 5 centimeters of lift!
            </p>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 1.3
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                U-Tube Manometer with Immiscible Liquids
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A U-shaped open tube contains mercury of density <span className="font-mono text-cyan-300">ρ_m = 13,600 kg/m³</span> in both arms. In the left arm, water (<span className="font-mono text-cyan-300">ρ_w = 1000 kg/m³</span>) is poured until it forms a column of height <span className="font-mono text-cyan-300">h_w = 13.6 cm</span>. In the right arm, an immiscible oil (<span className="font-mono text-cyan-300">ρ_oil = 800 kg/m³</span>) is poured until its upper surface is at the exact same horizontal level as the water. Find the height of the oil column <span className="font-mono">h_oil</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Principle: Equal Pressure at the Mercury Interface:</strong></div>
              <div className="pl-3 text-cyan-300">
                At the lowest liquid boundary interface (reference line in mercury):<br />
                P_left = P_right<br />
                P_atm + ρ_w · g · h_w = P_atm + ρ_oil · g · h_oil + ρ_m · g · Δh_m
              </div>
              <div>• <strong>When Oil Level Matches Water Surface:</strong></div>
              <div className="pl-3 text-cyan-300">
                If the oil and water top surfaces are level, then Δh_m = h_w - h_oil.<br />
                ρ_w · h_w = ρ_oil · h_oil + ρ_m · (h_w - h_oil)<br />
                h_oil · (ρ_m - ρ_oil) = h_w · (ρ_m - ρ_w)<br />
                h_oil = 13.6 cm × [(13,600 - 1000) / (13,600 - 800)]<br />
                h_oil = 13.6 cm × (12,600 / 12,800) = <span className="text-emerald-300 font-bold">13.39 cm</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Exam Strategy:</strong> In U-tube manometers, always identify the lowest continuous horizontal line passing through a single homogeneous liquid phase to equate pressures across left and right branches!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON CONCEPTUAL TRAPS ─────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 08 • Common Conceptual Traps
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Treating Pressure as a Downward Vector</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Pressure at a depth is not directed downward; it is completely isotropic. If a hole is punctured in the bottom, side, or top cover of an inverted submerged vessel, water squirts normal to that surface with equal initial velocity!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Believing Pascal Machines Multiply Energy</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Hydraulic lifts multiply force (<span className="font-mono">F₂ &gt; F₁</span>), but they cannot multiply work or energy. Work done is conserved (<span className="font-mono">W = F₁d₁ = F₂d₂</span>). You must push the input piston through a proportionally larger distance!
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION BANNER ───────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
            {isCompleted ? 'Module 01 Marked Complete' : 'End of Lesson • Module 01'}
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Next Up: Streamline Flow &amp; The Continuity Equation
          </h4>
          <p className="text-xs text-white/60 font-sans">
            Proceed to Module 02 to discover fluid kinematics, streamline geometry, laminar vs turbulent motion, and mass conservation.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="px-4 py-2 rounded-xl text-xs font-semibold font-mono bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
          )}

          <button
            onClick={onToggleComplete}
            className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              isCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-white/10 text-white/80 hover:text-white border border-white/10'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
          </button>

          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="px-5 py-2 rounded-xl text-xs font-bold font-heading bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Next Module</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
