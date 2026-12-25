import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Wind,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ContinuityFlowLab } from './ContinuityFlowLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function StreamlineFlowDetailedRead({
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
            Section 01 • Physical Intuition &amp; Fluid Kinematics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Fluids Move: The Kinematics of Flow
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Everyone has placed their thumb partially over the open outlet of a garden hose to shoot water across a lawn. By reducing the available exit opening to a narrow slit, the escaping water suddenly squirts out with vastly higher velocity. Why does constricting the cross-sectional area accelerate the liquid? The answer lies in the fundamental law of nature: <strong>Conservation of Mass</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">River Rapids in Narrow Gorges</span>
            <p className="text-white/70">A wide, languid river flowing at 0.5 m/s abruptly accelerates into violent, roaring 4 m/s whitewater rapids when channel walls squeeze together in a narrow canyon.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Fire Hose Brass Nozzles</span>
            <p className="text-white/70">Firefighters couple a 65 mm canvas delivery hose to a 19 mm smooth-bore nozzle tip. This reduces area by a factor of ~12, accelerating the jet to over 30 m/s to reach high multi-story windows.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Cardiovascular Microcirculation</span>
            <p className="text-white/70">Blood rushes out of the heart through the single 2.5 cm aorta at 30 cm/s, but slows to a crawl of ~0.3 mm/s in capillaries because billions of branching vessels create a combined cross-sectional area 800 times wider!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: STREAMLINES, PATHLINES & STREAKLINES ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Streamline Geometry &amp; Flow Trajectories
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Visualizing Flow: Streamlines, Pathlines and Streamtubes
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          To describe how an entire continuum of fluid particles moves through space, physicists introduce specific geometric field curves:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3 font-sans text-xs sm:text-sm text-white/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block text-center">
            Definition of a Streamline
          </span>
          <p className="leading-relaxed">
            A <strong>streamline</strong> is an instantaneous curve drawn through a moving fluid such that the tangent to the curve at any point coincides with the instantaneous direction of fluid velocity <span className="font-mono text-cyan-300">v⃗</span> at that point.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-3 rounded-xl bg-[#091026] border border-white/5 space-y-1">
              <span className="font-mono font-bold text-cyan-300">Rule 1: Streamlines Never Cross</span>
              <p className="text-white/70">
                If two streamlines crossed at point P, a fluid particle arriving at P would possess two distinct instantaneous velocity vectors simultaneously, which is physically impossible in single-phase continuous flow!
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#091026] border border-white/5 space-y-1">
              <span className="font-mono font-bold text-cyan-300">Rule 2: Streamline Crowding = Higher Speed</span>
              <p className="text-white/70">
                A bundle of adjacent streamlines forms an imaginary tubular boundary called a <strong>streamtube</strong>. Because velocity is everywhere tangential to the tube walls, no fluid can cross the streamtube boundary. When streamlines crowd closer together, the fluid velocity must increase.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison: Streamline vs Pathline vs Streakline */}
        <div className="p-4 rounded-xl bg-[#080D20] border border-white/5 space-y-2 font-sans text-xs">
          <h4 className="font-mono font-bold text-amber-300">The Exact Distinction: Streamline vs Pathline vs Streakline</h4>
          <ul className="space-y-1.5 text-white/75 leading-relaxed list-disc pl-5">
            <li><strong>Pathline:</strong> The actual historical trajectory traced out over time by a single designated fluid particle (like a long-exposure photograph of a luminous glowing marker particle).</li>
            <li><strong>Streakline:</strong> The instantaneous locus of all fluid particles that previously passed through a single fixed injection nozzle (like continuous smoke injected into an aerodynamic wind tunnel).</li>
            <li><strong>Streamline:</strong> A snapshot snapshot field curve everywhere tangent to instantaneous velocity vectors.</li>
          </ul>
          <p className="text-cyan-300/90 pt-1 font-semibold">
            Fundamental Milestone: In <em>steady flow</em>, streamlines, pathlines, and streaklines are completely identical! In unsteady flow, they diverge radically.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: FLOW REGIMES ────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Steady, Laminar and Turbulent Flow Regimes
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Classifying Fluid Flow: From Order to Chaos
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Fluid dynamicists categorize fluid motion into distinct regimes based on time-dependence and internal mixing:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1.5">
            <span className="font-mono font-bold text-cyan-400 text-sm">1. Steady Flow</span>
            <p className="text-white/70 leading-relaxed">
              Flow is <strong>steady</strong> (or stationary) when the fluid velocity, pressure, and density at every fixed spatial location <span className="font-mono">(x, y, z)</span> remain strictly constant with time:
            </p>
            <div className="text-center py-1 font-mono text-cyan-300">
              ∂v⃗/∂t = 0, ∂P/∂t = 0
            </div>
            <p className="text-white/60 text-[11px]">Individual particles may accelerate as they travel from point to point, but the field values at any fixed coordinate do not change.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1.5">
            <span className="font-mono font-bold text-emerald-400 text-sm">2. Laminar Flow</span>
            <p className="text-white/70 leading-relaxed">
              Flow is <strong>laminar</strong> (from Latin <em>lamina</em>, meaning thin sheet) when adjacent fluid layers slide smoothly past one another in parallel sheets without macroscopic mixing, swirling, or cross-current disruption.
            </p>
            <p className="text-white/60 text-[11px]">Prevalent at low velocities and in highly viscous fluids (e.g., honey pouring smoothly or blood crawling in microvessels).</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-rose-500/20 space-y-1.5">
            <span className="font-mono font-bold text-rose-400 text-sm">3. Turbulent Flow</span>
            <p className="text-white/70 leading-relaxed">
              When flow speed exceeds a critical threshold, orderly streamline gliding breaks down into <strong>turbulent flow</strong>. The flow field develops chaotic, irregular velocity fluctuations, macroscopic eddies, and intense momentum mixing.
            </p>
            <p className="text-white/60 text-[11px]">Energy is dissipated rapidly through viscous vortex cascades. Streamlines cease to exist as steady curves.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: EQUATION OF CONTINUITY ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Conservation of Mass &amp; The Continuity Equation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deriving the Equation of Continuity: A₁v₁ = A₂v₂
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider the steady flow of fluid through a pipe of varying cross-section. During a small time interval <span className="font-mono text-cyan-300">Δt</span>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3 font-sans text-xs sm:text-sm text-white/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block text-center">
            Mathematical Derivation from Mass Conservation
          </span>
          <div className="space-y-2 leading-relaxed">
            <p>1. At Section 1 (cross-sectional area <span className="font-mono text-cyan-300">A₁</span>, speed <span className="font-mono text-cyan-300">v₁</span>, density <span className="font-mono text-cyan-300">ρ₁</span>), the fluid advances a distance <span className="font-mono text-cyan-300">Δx₁ = v₁ Δt</span>. The volume entering Section 1 is <span className="font-mono text-cyan-300">ΔV₁ = A₁ v₁ Δt</span>. The mass entering Section 1 is:</p>
            <div
              className="py-1 text-center text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta m_1 = \\rho_1 \\cdot \\Delta V_1 = \\rho_1 A_1 v_1 \\Delta t')
              }}
            />
            <p>2. Simultaneously, at Section 2 (area <span className="font-mono text-cyan-300">A₂</span>, speed <span className="font-mono text-cyan-300">v₂</span>, density <span className="font-mono text-cyan-300">ρ₂</span>), the mass emerging during <span className="font-mono">Δt</span> is:</p>
            <div
              className="py-1 text-center text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta m_2 = \\rho_2 \\cdot \\Delta V_2 = \\rho_2 A_2 v_2 \\Delta t')
              }}
            />
            <p>3. Because mass can neither be created nor destroyed inside the pipe, and no fluid accumulates in steady state, <span className="font-mono text-cyan-300">Δm₁ = Δm₂</span>:</p>
            <div
              className="py-1 text-center text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\rho_1 A_1 v_1 = \\rho_2 A_2 v_2 = \\frac{dm}{dt} = \\text{Mass Flow Rate (kg/s)}')
              }}
            />
            <p>4. For <strong>incompressible fluids</strong> (liquids where density is constant, <span className="font-mono">ρ₁ = ρ₂ = ρ</span>):</p>
            <div
              className="py-1 text-center text-cyan-300 font-mono font-bold text-base"
              dangerouslySetInnerHTML={{
                __html: renderMath('A_1 v_1 = A_2 v_2 = Q = \\text{Volume Flow Rate (m}^3\\text{/s)}')
              }}
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 05: VOLUME DISCHARGE & UNIT CONVERSIONS ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Discharge Units &amp; Circular Geometry Scaling
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Flow Conversions: The Inverse Square Scaling of Velocity
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          For cylindrical pipes with circular cross-sections of diameter <span className="font-mono text-cyan-300">d</span>, cross-sectional area scales with diameter squared: <span className="font-mono text-cyan-300">A = π d² / 4</span>. Substituting into continuity gives:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Diameter Scaling Law for Circular Pipes
          </span>
          <div
            className="overflow-x-auto py-2 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{\\pi d_1^2}{4} v_1 = \\frac{\\pi d_2^2}{4} v_2 \\implies v_2 = v_1 \\left(\\frac{d_1}{d_2}\\right)^2')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            Halving the pipe diameter (<span className="font-mono">d₂ = d₁/2</span>) reduces the cross-sectional area by a factor of 4, forcing the flow speed to <strong>quadruple</strong> (<span className="font-mono">v₂ = 4 v₁</span>)!
          </p>
        </div>

        {/* Standard Flow Rate Conversion Box */}
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 font-mono text-xs text-white/80 space-y-2">
          <span className="font-bold text-cyan-300 uppercase tracking-wide">Essential Volumetric Unit Conversions:</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded bg-black/40 border border-white/5">
              1 m³/s = 1000 L/s
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              1 L/s = 10⁻³ m³/s
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              1 cm³/s = 10⁻⁶ m³/s
            </div>
          </div>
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
          Converging Streamtube Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Adjust the inlet diameter <span className="font-mono text-cyan-300">d₁</span>, throat diameter <span className="font-mono text-cyan-300">d₂</span>, and inlet velocity <span className="font-mono text-cyan-300">v₁</span>. Observe how the velocity vectors grow and verify that mass flow rate is rigorously conserved across sections.
        </p>

        {/* Embedded Lab */}
        <ContinuityFlowLab />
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
          Mastering Streamline &amp; Continuity Problem-Solving
        </h2>

        {/* Example 2.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 2.1
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Flow Acceleration Through a Tapering Garden Hose Nozzle
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> Water flows through a garden hose of internal diameter <span className="font-mono text-cyan-300">d₁ = 2.0 cm</span> with a velocity of <span className="font-mono text-cyan-300">v₁ = 1.0 m/s</span>. It exits through an attached nozzle with a constricted opening diameter of <span className="font-mono text-cyan-300">d₂ = 0.50 cm</span>. Calculate (a) the velocity of water exiting the nozzle, and (b) the total volume flow rate in liters per minute (L/min).</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Exit Velocity (v₂):</strong></div>
              <div className="pl-3 text-cyan-300">
                By Continuity: A₁ v₁ = A₂ v₂ ⇒ v₂ = v₁ · (d₁ / d₂)²<br />
                v₂ = (1.0 m/s) × (2.0 cm / 0.50 cm)² = 1.0 × (4)² = <span className="text-emerald-300 font-bold">16.0 m/s</span>
              </div>
              <div>• <strong>(b) Volumetric Flow Rate (Q):</strong></div>
              <div className="pl-3 text-cyan-300">
                A₁ = π (d₁/2)² = π (0.01 m)² = π × 10⁻⁴ m² ≈ 3.1416 × 10⁻⁴ m²<br />
                Q = A₁ · v₁ = (3.1416 × 10⁻⁴ m²) × (1.0 m/s) = 3.1416 × 10⁻⁴ m³/s<br />
                In L/s: Q = 0.3142 L/s<br />
                In L/min: Q = 0.3142 × 60 s = <span className="text-emerald-300 font-bold">18.85 L/min</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Verification:</strong> The diameter was reduced by a factor of 4, so velocity increased by 4² = 16 times!
            </p>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 2.2
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Industrial Pumping Station Mass Flow Rate &amp; Velocity
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> An municipal pump delivers water (<span className="font-mono text-cyan-300">ρ = 1000 kg/m³</span>) at a constant volumetric rate of <span className="font-mono text-cyan-300">Q = 24.0 L/s</span> into a cylindrical pipeline of internal diameter <span className="font-mono text-cyan-300">D = 10.0 cm</span>. Determine (a) the flow velocity in the pipe, and (b) the mass of water delivered per hour.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Flow Velocity:</strong></div>
              <div className="pl-3 text-cyan-300">
                Q = 24.0 L/s = 24.0 × 10⁻³ m³/s = 0.024 m³/s<br />
                A = π (D/2)² = π (0.05 m)² = 2.5 × 10⁻³ π ≈ 7.854 × 10⁻³ m²<br />
                v = Q / A = (0.024 m³/s) / (7.854 × 10⁻³ m²) ≈ <span className="text-emerald-300 font-bold">3.056 m/s (~3.06 m/s)</span>
              </div>
              <div>• <strong>(b) Mass Delivered per Hour:</strong></div>
              <div className="pl-3 text-cyan-300">
                Mass flow rate ṁ = ρ · Q = (1000 kg/m³) × 0.024 m³/s = 24.0 kg/s<br />
                In 1 hour (3600 seconds): M = ṁ × 3600 = 24.0 × 3600 = <span className="text-emerald-300 font-bold">86,400 kg (86.4 metric tons)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Practical Insight:</strong> Typical commercial water pipe design standards restrict residential delivery velocities to ~2–3 m/s to prevent loud pipe-hammer and excessive frictional pressure losses.
            </p>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 2.3
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Blood Flow Slowdown in the Human Capillary Bed
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> The aorta of an adult human has an internal radius of <span className="font-mono text-cyan-300">r_aorta = 1.0 cm</span>, through which blood flows with an average velocity of <span className="font-mono text-cyan-300">v_aorta = 30.0 cm/s</span>. The aorta branches into a network of approximately <span className="font-mono text-cyan-300">N = 5.0 × 10⁹</span> parallel capillaries, each of internal radius <span className="font-mono text-cyan-300">r_cap = 4.0 μm = 4.0 × 10⁻⁴ cm</span>. Calculate the average speed of blood as it traverses the capillary bed.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Aorta Cross-Sectional Area:</strong></div>
              <div className="pl-3 text-cyan-300">
                A_aorta = π (r_aorta)² = π (1.0 cm)² = π cm² ≈ 3.1416 cm²
              </div>
              <div>• <strong>Total Cross-Sectional Area of Capillary Bed:</strong></div>
              <div className="pl-3 text-cyan-300">
                A_single_cap = π (4.0 × 10⁻⁴ cm)² = 1.6 × 10⁻⁷ π cm²<br />
                A_total_caps = N × A_single_cap = (5.0 × 10⁹) × (1.6 × 10⁻⁷ π cm²)<br />
                A_total_caps = 800 π cm² ≈ 2513 cm²
              </div>
              <div>• <strong>Continuity Equation Application:</strong></div>
              <div className="pl-3 text-cyan-300">
                A_aorta · v_aorta = A_total_caps · v_cap<br />
                v_cap = v_aorta × (A_aorta / A_total_caps) = (30.0 cm/s) × [π / (800 π)]<br />
                v_cap = 30.0 / 800 = <span className="text-emerald-300 font-bold">0.0375 cm/s = 0.375 mm/s</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Biological Wonder:</strong> Although an individual capillary is microscopically thin, the collective cross-sectional area of billions of capillaries is 800 times greater than the aorta! This slows blood to a third of a millimeter per second, providing adequate time for oxygen and nutrient exchange with tissues.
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
              <span>Trap 1: Equating &quot;Steady&quot; with &quot;Laminar&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Steady means time-derivative at a point is zero (<span className="font-mono">∂v⃗/∂t = 0</span>). Laminar means fluid layers slide without cross-mixing. A flow can be steady yet turbulent (in a time-averaged sense in steady statistics), or unsteady yet laminar (e.g., oscillating slow flow). Never treat the terms as synonyms.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Continuity with Pressure Conservation</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              The continuity equation <span className="font-mono">A₁v₁ = A₂v₂</span> is purely a statement of <strong>conservation of mass</strong>. It contains no forces, no pressure, and no energy terms. Pressure changes between sections are governed by the work-energy theorem (Bernoulli&apos;s principle), not continuity.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION BANNER ───────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
            {isCompleted ? 'Module 02 Marked Complete' : 'End of Lesson • Module 02'}
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Next Up: Bernoulli&apos;s Principle &amp; Venturi Meters
          </h4>
          <p className="text-xs text-white/60 font-sans">
            Proceed to Module 03 to discover how energy conservation couples fluid pressure, flow speed, and elevation along streamlines.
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
