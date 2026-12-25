import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Sparkles,
  Droplets,
  Scale
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ViscosityTerminalLab } from './ViscosityTerminalLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ViscosityDetailedRead({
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
      {/* ── SECTION 01: NATURE OF VISCOSITY & NEWTON'S LAW ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Internal Fluid Friction &amp; Viscous Shear
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Viscosity: The Internal Friction of Flowing Fluids
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When honey, engine oil, or glycerine is poured onto a flat surface, it spreads out with
          reluctant sluggishness compared to water or alcohol. This resistance to relative tangential
          motion between adjacent fluid layers is called <strong>viscosity</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Viscosity is the internal friction of fluids. Just as mechanical friction opposes the sliding
          of two solid surfaces, viscous forces oppose the relative shearing of fluid laminae. In any
          viscous flow past a solid wall, experiments confirm the <strong>no-slip condition</strong>:
          the layer of fluid directly in contact with a solid boundary adheres to it completely and
          has zero relative velocity. Successive parallel layers slide over one another at increasing
          speeds, generating a transverse <strong>velocity gradient</strong>{' '}
          <code className="text-cyan-300">dv / dy</code>.
        </p>

        {/* Master Newton Viscosity Law Card */}
        <div className="p-4 sm:p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            Newton's Law of Viscosity
          </span>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
            For laminar shear flow, the viscous drag force <code className="text-cyan-300">F</code> acting
            tangentially between two parallel fluid layers of contact area <code className="text-cyan-300">A</code>{' '}
            separated by a velocity gradient <code className="text-cyan-300">dv/dy</code> is directly
            proportional to the area and the velocity gradient:
          </p>
          <div
            className="py-3 px-4 rounded-xl bg-[#080D1D] border border-cyan-500/20 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('F = -\\eta A \\frac{dv}{dy} \\quad \\iff \\quad \\tau = \\frac{F}{A} = -\\eta \\frac{dv}{dy}')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <code className="text-cyan-300">{"\\eta"}</code> (eta) is the coefficient of dynamic viscosity,{' '}
            <code className="text-cyan-300">{"\\tau"}</code> is the shear stress, and the negative sign indicates
            that the viscous force acts in the direction opposing relative motion.
          </p>
        </div>

        {/* Units and Temperature Dependence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300">Units of Viscosity</h4>
            <ul className="text-xs sm:text-sm text-white/70 space-y-1.5 list-disc pl-4 font-sans">
              <li>
                <strong>Dynamic Viscosity (η):</strong>
                <br />
                SI Unit: <code className="text-cyan-300">{"Pa \\cdot s = N \\cdot s / m^2 = kg \\cdot m^{'{'}-1{'}'} \\cdot s^{'{'}-1{'}'}"}</code>
                <br />
                CGS Unit: <code className="text-cyan-300">Poise (P)</code>
                <br />
                Conversion: <code className="text-emerald-300">{"1 Pa \\cdot s = 10 Poise = 10^3 cP (centipoise)"}</code>
              </li>
              <li>
                <strong>Kinematic Viscosity (ν = η / ρ):</strong>
                <br />
                SI Unit: <code className="text-cyan-300">{"m^2 / s"}</code>
                <br />
                CGS Unit: <code className="text-cyan-300">{"Stokes (St) = 10^{-4} m^2 / s"}</code>
              </li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-amber-300">Temperature Dependence (IISER Favourite)</h4>
            <div className="text-xs sm:text-sm text-white/70 space-y-2 font-sans">
              <p>
                • <strong>Liquids:</strong> Viscosity <em>decreases rapidly</em> with rising temperature{' '}
                (<code className="text-amber-300">{"\\eta \\propto e^{'{'}E / (RT){'}'}"}</code>). As thermal
                energy increases, cohesive intermolecular bonds break apart, allowing liquid layers to slide
                more easily.
              </p>
              <p>
                • <strong>Gases:</strong> Viscosity <em>increases</em> with rising temperature{' '}
                (<code className="text-cyan-300">{"\\eta \\propto \\sqrt{'{'}T{'}'}"}</code>). Gas viscosity arises
                from molecular collisions and momentum transfer across streamlines. Higher temperatures
                increase mean thermal speed, ramping up momentum exchange!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: STOKES' LAW ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Stokes' Law for Spherical Bodies
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Stokes' Law: Retarding Force on a Moving Sphere
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1851, Sir George Gabriel Stokes solved the Navier-Stokes equations for the steady, slow
          translation of a rigid sphere through a boundless viscous fluid, establishing what is now known
          as <strong>Stokes' Law</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-3 font-sans">
          <div className="text-center">
            <div
              className="py-2.5 px-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 font-bold text-cyan-300 inline-block overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('F_{\\text{viscous}} = 6\\pi \\eta r v')
              }}
            />
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            where <code className="text-cyan-300">r</code> is the radius of the sphere,{' '}
            <code className="text-cyan-300">{"\\eta"}</code> is the dynamic viscosity of the medium, and{' '}
            <code className="text-cyan-300">v</code> is the speed of the sphere relative to the undisturbed fluid.
          </p>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs text-white/70 space-y-1">
            <span className="font-bold text-white font-heading">Five Rigorous Conditions for Stokes' Law:</span>
            <ol className="list-decimal pl-4 space-y-1">
              <li>The moving body must be perfectly spherical, rigid, and smooth.</li>
              <li>The fluid medium must be homogeneous, isotropic, and infinite in extent (no wall boundary effects).</li>
              <li>The fluid velocity must be small so that flow remains in the creeping-flow regime (<code className="text-cyan-300">{"\\text{Re} \\ll 1"}</code>).</li>
              <li>There must be no slip between the surface of the sphere and the fluid layer adjacent to it.</li>
              <li>No eddies, turbulence, or separation wake form behind the sphere.</li>
            </ol>
          </div>
          <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-white/80 leading-relaxed font-sans">
            <strong className="text-cyan-300 font-heading">Asymptotic Approximation Note:</strong> Stokes' law is an asymptotic creeping-flow solution obtained by neglecting the non-linear convective inertial acceleration term in the Navier-Stokes equations. It is an approximation whose accuracy improves continuously as the Reynolds number approaches zero (<code className="text-cyan-300">{"\\text{Re} \\to 0"}</code>). At finite low Reynolds numbers (<code className="text-cyan-300">{"0.1 < \\text{Re} < 1"}</code>), weak inertial contributions are captured by Oseen's formula <code className="text-cyan-300">{"C_D = \\frac{24}{\\text{Re}}\\left(1 + \\frac{3}{16}\\text{Re}\\right)"}</code>.
          </div>
        </div>
      </section>

      {/* ── SECTION 03: TERMINAL VELOCITY DERIVATION ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Mechanics of Terminal Velocity
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Derivation of Terminal Velocity in a Viscous Medium
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a spherical body of radius <code className="text-cyan-300">r</code> and density{' '}
          <code className="text-cyan-300">{"\\rho_s"}</code> is released from rest into an extensive column of
          fluid of density <code className="text-cyan-300">{"\\rho_f"}</code> and viscosity{' '}
          <code className="text-cyan-300">{"\\eta"}</code>, it experiences three concurrent vertical forces:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1 text-xs">
            <span className="font-bold text-rose-300 font-heading block">1. True Weight (Downward)</span>
            <p className="text-white/70">
              <span dangerouslySetInnerHTML={{ __html: renderMath('F_g = mg = \\frac{4}{3}\\pi r^3 \\rho_s g', false) }} />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-1 text-xs">
            <span className="font-bold text-emerald-300 font-heading block">2. Upward Buoyant Force</span>
            <p className="text-white/70">
              <span dangerouslySetInnerHTML={{ __html: renderMath('F_B = m_f g = \\frac{4}{3}\\pi r^3 \\rho_f g', false) }} />
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-1 text-xs">
            <span className="font-bold text-cyan-300 font-heading block">3. Stokes Drag (Upward)</span>
            <p className="text-white/70">
              <span dangerouslySetInnerHTML={{ __html: renderMath('F_v = 6\\pi \\eta r v', false) }} />
            </p>
          </div>
        </div>

        <div className="space-y-3 font-sans text-sm sm:text-base text-white/80 leading-relaxed">
          <p>
            Initially at rest (<code className="text-cyan-300">v = 0</code>), the viscous drag is zero, so
            the body accelerates downward under the net downward driving force{' '}
            <code className="text-cyan-300">{"F_{\\text{drive}} = F_g - F_B"}</code>. As velocity increases, the
            upward retarding viscous drag <code className="text-cyan-300">{"6\\pi \\eta r v"}</code> increases in
            direct proportion. Eventually, the sum of upward forces exactly balances downward weight:
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('F_g = F_B + F_v \\implies \\frac{4}{3}\\pi r^3 \\rho_s g = \\frac{4}{3}\\pi r^3 \\rho_f g + 6\\pi \\eta r v_t')
            }}
          />
          <p>
            Subtracting buoyant force to the left side:
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('6\\pi \\eta r v_t = \\frac{4}{3}\\pi r^3 (\\rho_s - \\rho_f) g')
            }}
          />
          <p>
            Solving explicitly for the terminal velocity <code className="text-emerald-300">v_t</code>:
          </p>
          <div
            className="py-3 px-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-center text-cyan-300 font-bold overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('v_t = \\frac{2}{9}\\frac{r^2 (\\rho_s - \\rho_f) g}{\\eta}')
            }}
          />
        </div>

        {/* Essential Mathematical Insights Callout */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <span className="font-bold text-cyan-400 font-heading block">Four Paramount Deductions from Terminal Velocity:</span>
          <ul className="list-disc pl-5 space-y-1.5 text-white/70">
            <li>
              <strong>Radius-Squared Scaling:</strong> <code className="text-cyan-300">{"v_t \\propto r^2"}</code>.
              Doubling the sphere's radius quadruples its terminal settling speed!
            </li>
            <li>
              <strong>Effective Density Difference:</strong> If <code className="text-cyan-300">{"\\rho_s &gt; \\rho_f"}</code>,
              <code className="text-white">v_t &gt; 0</code> (the body falls downwards). If{' '}
              <code className="text-cyan-300">{"\\rho_s &lt; \\rho_f"}</code> (such as an air bubble rising in water),
              <code className="text-white">v_t &lt; 0</code> (the bubble rises upwards with constant terminal speed).
            </li>
            <li>
              <strong>Inverse Viscosity Dependence:</strong> <code className="text-cyan-300">{"v_t \\propto 1 / \\eta"}</code>.
              More viscous fluids dramatically retard terminal motion.
            </li>
            <li>
              <strong>Exponential Approach to Terminal Speed:</strong> The instantaneous speed evolves as{' '}
              <code className="text-cyan-300">{"v(t) = v_t (1 - e^{'{'}-t/\\\\tau{'}'})"}</code> with relaxation time{' '}
              <code className="text-cyan-300">{"\\tau = \\frac{2 \\\\rho_s r^2}{9 \\\\eta}"}</code>.
            </li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 04: REYNOLDS NUMBER & POISEUILLE'S LAW ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Reynolds Number &amp; Poiseuille Flow
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Pipe Flow Dynamics &amp; The Reynolds Transition
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Reynolds Number Card */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/20 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Reynolds Number (Re)
            </h4>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              The dimensionless ratio of inertial forces to viscous forces in a flowing fluid:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-white/5 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\text{Re} = \\frac{\\text{Inertial Force}}{\\text{Viscous Force}} = \\frac{\\rho v D}{\\eta}')
              }}
            />
            <div className="text-[11px] text-white/60 space-y-1 font-sans">
              <p>• <code className="text-emerald-400">{"\\text{Re} &lt; 2000"}</code>: Strictly Laminar Flow (Streamlined)</p>
              <p>• <code className="text-amber-400">{"2000 &lt; \\text{Re} &lt; 3000"}</code>: Unstable Transition Regime</p>
              <p>• <code className="text-rose-400">{"\\text{Re} &gt; 3000"}</code>: Fully Turbulent Flow (Eddies &amp; Vortices)</p>
            </div>
          </div>

          {/* Poiseuille's Law Card */}
          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/20 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Poiseuille's Law for Capillary Flow
            </h4>
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              Steady laminar flow of a viscous liquid through a horizontal cylindrical pipe of radius{' '}
              <code className="text-cyan-300">r</code> and length <code className="text-cyan-300">L</code>{' '}
              under a pressure differential <code className="text-cyan-300">P</code>:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-white/5 text-center font-mono text-emerald-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = \\frac{\\pi P r^4}{8 \\eta L} \\quad \\iff \\quad P = Q \\cdot R_H')
              }}
            />
            <p className="text-[11px] text-white/60 font-sans">
              Notice the extraordinary <strong>fourth-power radius dependence</strong> (<code className="text-cyan-300">{"Q \\propto r^4"}</code>)!
              Assuming constant driving pressure difference and the validity of Poiseuille's law, a <strong>19% decrease in pipe or arterial radius</strong> causes approximately a <strong>57% decrease in volume flow rate</strong> (since <code className="text-cyan-300">{"(0.81)^4 \\approx 0.4305"}</code>, so flow drops to ~43% of its original value)! Conversely, a mere 15.9% constriction is sufficient to halve the flow rate entirely (<code className="text-cyan-300">{"(0.841)^4 \\approx 0.50"}</code>).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LAB BENCH ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Interactive Physics Laboratory
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Viscosity &amp; Stokes Terminal Velocity Simulator
        </h3>
        <p className="text-sm text-white/70 leading-relaxed font-sans">
          Drop spheres of steel, glass, aluminum, or lead through glycerine, castor oil, machine oil, or water.
          Watch real-time force vectors, observe the exponential acceleration curve, and inspect Reynolds
          numbers for creeping flow validity!
        </p>

        {/* Embedded Lab Component */}
        <ViscosityTerminalLab />
      </section>

      {/* ── SECTION 06: FULLY WORKED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 06 • Worked Instructional Examples
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Step-by-Step Numerical Applications
        </h3>

        {/* Example 4.1: Raindrop Terminal Velocity */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 4.1 • Terminal Settling Speed of a Raindrop
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Benchmark</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> Calculate the terminal velocity of a spherical raindrop of radius{' '}
              <code className="text-cyan-300">{"r = 0.10\\text{ mm}"}</code> falling through still air at 20°C.
              Given:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-white/80 text-xs">
              <li>Density of water: <code className="text-white">{"\\rho_w = 1000\\text{ kg/m}^3"}</code></li>
              <li>Density of air: <code className="text-white">{"\\rho_{\\text{air}} = 1.20\\text{ kg/m}^3"}</code></li>
              <li>Viscosity of air: <code className="text-white">{"\\eta = 1.80 \\times 10^{-5}\\text{ Pa}\\cdot\\text{s}"}</code></li>
              <li>Acceleration due to gravity: <code className="text-white">{"g = 9.8\\text{ m/s}^2"}</code></li>
            </ul>
            <p>Also verify whether Stokes' law is valid by calculating the Reynolds number.</p>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Convert Given Values to SI Units</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('r = 0.10\\text{ mm} = 1.0 \\times 10^{-4}\\text{ m} \\implies r^2 = 1.0 \\times 10^{-8}\\text{ m}^2')
              }}
            />

            <p>
              <strong>Step 2: Effective Density Difference</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\rho_w - \\rho_{\\text{air}} = 1000 - 1.20 = 998.8\\text{ kg/m}^3 \\approx 1000\\text{ kg/m}^3')
              }}
            />

            <p>
              <strong>Step 3: Calculate Terminal Velocity</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t = \\frac{2}{9}\\frac{r^2(\\rho_w - \\rho_{\\text{air}})g}{\\eta} = \\frac{2}{9}\\frac{(1.0 \\times 10^{-8})(998.8)(9.8)}{1.80 \\times 10^{-5}}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t = \\frac{2}{9}\\frac{9.788 \\times 10^{-5}}{1.80 \\times 10^{-5}} = \\frac{2}{9} \\times 5.4379 = 1.208\\text{ m/s}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t \\approx 1.21\\text{ m/s} = 4.35\\text{ km/h}')
              }}
            />

            <p>
              <strong>Step 4: Check Reynolds Number Validity</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\text{Re} = \\frac{\\rho_{\\text{air}} v_t (2r)}{\\eta} = \\frac{(1.20)(1.208)(2.0 \\times 10^{-4})}{1.80 \\times 10^{-5}} = \\frac{2.90 \\times 10^{-4}}{1.80 \\times 10^{-5}} \\approx 16.1')
              }}
            />
            <p className="text-white/70">
              Note: Because <code className="text-amber-300">{"\\text{Re} \\approx 16 &gt; 1"}</code>, mild inertial drag
              will slightly reduce the true settling speed to ~1.0 m/s in practice.
            </p>
          </div>
        </div>

        {/* Example 4.2: Air Bubble Rising in Glycerine */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 4.2 • Terminal Ascent of an Air Bubble in Glycerine
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Classic</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> An air bubble of diameter <code className="text-cyan-300">{"2.0\\text{ mm}"}</code>{' '}
              rises steadily through a tall column of glycerine (<code className="text-cyan-300">{"\\rho = 1260\\text{ kg/m}^3"}</code>,{' '}
              <code className="text-cyan-300">{"\\eta = 0.84\\text{ Pa}\\cdot\\text{s}"}</code>). Neglecting the density of air
              and taking <code className="text-cyan-300">{"g = 9.8\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Calculate the terminal ascent velocity assuming the bubble's surface is immobilized (the rigid-sphere boundary condition standard in NCERT / IISER IAT problems).</li>
              <li>Explain how a clean, mobile gas-liquid interface (Hadamard-Rybczynski model) alters the predicted ascent speed.</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Identify Parameters</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('r = 1.0\\text{ mm} = 1.0 \\times 10^{-3}\\text{ m} \\implies r^2 = 1.0 \\times 10^{-6}\\text{ m}^2')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\rho_{\\text{sphere}} \\approx 0, \\quad \\rho_{\\text{fluid}} = 1260\\text{ kg/m}^3')
              }}
            />

            <p>
              <strong>Step 2: Terminal Velocity under the Rigid-Sphere Stokes Model</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t = \\frac{2}{9}\\frac{r^2(\\rho_s - \\rho_f)g}{\\eta} = \\frac{2}{9}\\frac{(1.0 \\times 10^{-6})(0 - 1260)(9.8)}{0.84}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t = -\\frac{2}{9}\\frac{1.2348 \\times 10^{-2}}{0.84} = -\\frac{2}{9}(0.0147) = -0.00327\\text{ m/s} = -3.27\\text{ mm/s}')
              }}
            />
            <p className="text-center text-emerald-300 font-bold">
              Under the rigid-sphere approximation, the bubble ascends UPWARDS at a steady terminal speed of 3.27 mm/s.
            </p>

            {/* Scientific Boundary Condition Note */}
            <div className="p-3 rounded-xl bg-[#080D20] border border-cyan-500/30 space-y-2 mt-2">
              <span className="font-bold text-cyan-300 font-heading block">
                Rigid Interface vs. Mobile Interface (Hadamard-Rybczynski Theory):
              </span>
              <p className="text-white/80 leading-relaxed text-xs">
                In standard NCERT and IISER IAT syllabi, bubbles in viscous media like glycerine are conventionally treated using the <strong>rigid-sphere Stokes model</strong> (<code className="text-cyan-300">{"F_v = 6\\pi\\eta rv"}</code>), which yields <code className="text-cyan-300">{"v_t = \\frac{2}{9}\\frac{r^2(\\rho_f - \\rho_s)g}{\\eta}"}</code>.
              </p>
              <p className="text-white/80 leading-relaxed text-xs">
                Physically, if the liquid is ultra-pure, internal gas circulation reduces interfacial shear, leading to the <strong>Hadamard-Rybczynski formula</strong> where drag is only <code className="text-cyan-300">{"F_v = 4\\pi\\eta rv"}</code> (for <code className="text-cyan-300">{"\\eta_{\\text{gas}} \\ll \\eta_{\\text{liquid}}"}</code>). This would predict a 50% faster rise:
              </p>
              <div
                className="py-1 text-center font-mono text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('v_{t, \\text{mobile}} = \\frac{1}{3}\\frac{r^2(\\rho_f - \\rho_s)g}{\\eta} = \\frac{3}{2} v_{t, \\text{rigid}} \\approx 4.90\\text{ mm/s}')
                }}
              />
              <p className="text-white/70 leading-relaxed text-xs">
                However, in practical experiments, minute trace surfactants quickly accumulate on the bubble surface, creating Marangoni surface tension gradients that immobilize the boundary (the <em>stagnant cap regime</em>). As a result, small bubbles in typical laboratory liquids behave almost exactly as <strong>rigid spheres</strong>, making the classical 3.27 mm/s prediction remarkably accurate in practice!
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3: Poiseuille Arteriole Flow */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 4.3 • Poiseuille's Fourth-Power Law in Hemodynamics
            </span>
            <span className="text-xs font-mono text-white/50">Bio-Physics Interdisciplinary</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> A patient suffering from plaque deposition experiences a{' '}
              <code className="text-cyan-300">{"10\\%"}</code> reduction in the internal radius of an arterial vessel
              (<code className="text-cyan-300">r_2 = 0.90 r_1</code>). Assuming the flow remains laminar and the
              pressure difference across the segment remains constant:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>By what percentage does the blood volume flow rate <code className="text-white">Q</code> decrease?</li>
              <li>By what factor must the heart increase blood pressure across this artery to maintain the original flow rate?</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Ratio of Flow Rates via Poiseuille's Law</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = \\frac{\\pi P r^4}{8\\eta L} \\implies Q \\propto r^4')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\frac{Q_2}{Q_1} = \\left(\\frac{r_2}{r_1}\\right)^4 = (0.90)^4 = 0.6561')
              }}
            />
            <p className="text-center text-rose-300 font-bold">
              Percentage drop in flow rate: (1 - 0.6561) \times 100\% = 34.39\% reduction!
            </p>

            <p>
              <strong>Step 2: Pressure Increase to Restore Original Flow Rate</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_2 r_2^4 = P_1 r_1^4 \\implies \\frac{P_2}{P_1} = \\left(\\frac{r_1}{r_2}\\right)^4 = \\frac{1}{0.6561} \\approx 1.524')
              }}
            />
            <p className="text-center text-amber-300 font-bold">
              The heart must generate 52.4% more pressure head to drive the same volume of blood through a 10% narrowed artery!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: CRITICAL TRAPS & PITFALLS ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Critical Traps &amp; Exam Pitfalls
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          What Students Get Wrong in Viscosity Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Forgetting Buoyancy in Terminal Velocity</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Many students write <code className="text-white">{"v_t = 2r^2 \\rho_s g / (9\\eta)"}</code>, neglecting
              the displaced fluid density <code className="text-amber-300">{"\\rho_f"}</code>. While negligible for
              lead in air, ignoring fluid buoyancy for spheres in glycerine or water causes catastrophic errors
              exceeding 50%! Always write <code className="text-emerald-300">{"\\rho_s - \\rho_f"}</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Mixing up Viscosity vs Temperature for Gases and Liquids</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Do not assume all fluids behave like cooking oil! Liquids get thinner when heated because cohesive
              forces weaken. But gases get <strong>more viscous</strong> when heated because molecular random
              velocity increases, amplifying transverse momentum exchange between sliding layers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Coalescence of Equal Droplets (IISER Favorite)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              When <code className="text-cyan-300">n</code> identical small droplets of radius{' '}
              <code className="text-cyan-300">r</code> and terminal speed <code className="text-cyan-300">v</code>{' '}
              coalesce into one large droplet of radius <code className="text-cyan-300">R</code>:
              Volume conservation gives <code className="text-white">{"R = n^{'{'}1/3{'}'}r"}</code>.
              Since <code className="text-white">{"v_t \\propto r^2"}</code>, the new terminal velocity is{' '}
              <code className="text-emerald-300">{"V_t = n^{'{'}2/3{'}'}v"}</code>! For 8 droplets, speed quadruples!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Poiseuille Series vs Parallel Pipes</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Viscous pipe flow is an exact analog to Ohm's Law: <code className="text-white">{"P = Q \\cdot R_H"}</code>{' '}
              where hydraulic resistance is <code className="text-white">{"R_H = \\frac{8\\eta L}{\\pi r^4}"}</code>.
              For pipes in series, <code className="text-white">{"R_{\\text{eff}} = R_1 + R_2"}</code>. For pipes in
              parallel, <code className="text-white">{"1/R_{\\text{eff}} = 1/R_1 + 1/R_2"}</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: MODULE COMPLETION BANNER ────────────────────────── */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs text-white/50 block font-sans">Completed Module 04 of 05</span>
            <span className="text-sm font-bold text-white">Viscosity &amp; Stokes Terminal Velocity</span>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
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
