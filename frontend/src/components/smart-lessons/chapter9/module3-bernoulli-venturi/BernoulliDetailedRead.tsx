import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Gauge,
  Sparkles,
  Plane,
  Droplet
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { BernoulliVenturiLab } from './BernoulliVenturiLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function BernoulliDetailedRead({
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
      {/* ── SECTION 01: INTRODUCTION & CORE PRINCIPLE ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Principle of Energy Conservation in Fluids
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Bernoulli's Principle: Mechanical Energy Balance in Flowing Fluids
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1738, Swiss mathematician Daniel Bernoulli published his landmark treatise{' '}
          <em>Hydrodynamica</em>, formulating the mechanical energy balance along fluid streamlines:{' '}
          <strong>for steady, inviscid, incompressible flow at constant elevation, an increase in fluid velocity is accompanied by a simultaneous decrease in static pressure</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Students often mistake this as an unconditional dogma that <em>"faster fluid always means lower pressure everywhere."</em> That is physically untrue. The pressure–velocity trade-off is a direct consequence of Newton's second law along a streamline: for an incompressible fluid parcel to accelerate into a narrowing constriction at constant elevation, it must experience a net forward force. That forward force requires a negative pressure gradient—meaning the static pressure behind the parcel must exceed the pressure ahead of it.
        </p>

        {/* Master Formal Definition Callout */}
        <div className="p-4 sm:p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            Strict Physical Conditions for Bernoulli's Equation
          </span>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
            The canonical Bernoulli relation holds strictly under the following four thermodynamic and kinematic conditions:
          </p>
          <ul className="text-xs sm:text-sm text-white/80 space-y-1 list-disc pl-5 font-sans">
            <li><strong>Steady Flow:</strong> Flow velocity, density, and pressure at every spatial coordinate are time-invariant (<code className="text-cyan-300">{"\\partial / \\partial t = 0"}</code>).</li>
            <li><strong>Incompressible Fluid:</strong> Density <code className="text-cyan-300">{"\\rho"}</code> remains constant throughout the flow field.</li>
            <li><strong>Inviscid (Non-Viscous) Fluid:</strong> Internal frictional shear stresses are negligible (<code className="text-cyan-300">{"\\eta \\approx 0"}</code>), so no mechanical energy is dissipated into thermal energy.</li>
            <li><strong>Along a Streamline (or Irrotational Field):</strong> The constant is identical everywhere only if vorticity <code className="text-cyan-300">{"\\nabla \\times \\vec{v} = 0"}</code>; otherwise the constant differs across separate streamlines.</li>
          </ul>
          <div
            className="py-3 px-4 rounded-xl bg-[#080D1D] border border-cyan-500/20 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('P + \\frac{1}{2}\\rho v^2 + \\rho g y = \\text{constant along a streamline}')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <code className="text-cyan-300">P</code> is the local static pressure,{' '}
            <code className="text-cyan-300">{"\\rho"}</code> is fluid density,{' '}
            <code className="text-cyan-300">v</code> is fluid velocity,{' '}
            <code className="text-cyan-300">g</code> is gravitational acceleration, and{' '}
            <code className="text-cyan-300">y</code> is vertical elevation. If elevation changes, both kinetic energy and gravitational potential energy exchange against static pressure!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: RIGOROUS DERIVATION VIA WORK-ENERGY THEOREM ───────── */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Work-Energy Derivation
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Derivation of Bernoulli's Equation along a Streamtube
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider an arbitrary flow tube filled with an incompressible, non-viscous fluid flowing
          steadily from position (1) at elevation <code className="text-cyan-300">y_1</code> to
          position (2) at elevation <code className="text-cyan-300">y_2</code>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          During a small time interval <code className="text-cyan-300">{"\\Delta t"}</code>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300">Inlet Element (Position 1)</h4>
            <ul className="text-xs sm:text-sm text-white/70 space-y-1 list-disc pl-4 font-sans">
              <li>Cross-sectional area: <code className="text-white">A_1</code></li>
              <li>Displacement in <code className="text-white">{"\\Delta t"}</code>: <code className="text-white">{"\\Delta x_1 = v_1 \\Delta t"}</code></li>
              <li>Volume entering: <code className="text-white">{"\\Delta V = A_1 \\Delta x_1 = A_1 v_1 \\Delta t"}</code></li>
              <li>Mass entering: <code className="text-white">{"\\Delta m = \\rho \\Delta V"}</code></li>
              <li>Work done by upstream fluid: <code className="text-emerald-300">{"W_1 = F_1 \\Delta x_1 = P_1 A_1 \\Delta x_1 = P_1 \\Delta V"}</code></li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
            <h4 className="text-sm font-bold text-amber-300">Outlet Element (Position 2)</h4>
            <ul className="text-xs sm:text-sm text-white/70 space-y-1 list-disc pl-4 font-sans">
              <li>Cross-sectional area: <code className="text-white">A_2</code></li>
              <li>Displacement in <code className="text-white">{"\\Delta t"}</code>: <code className="text-white">{"\\Delta x_2 = v_2 \\Delta t"}</code></li>
              <li>Volume exiting: <code className="text-white">{"\\Delta V = A_2 \\Delta x_2 = A_2 v_2 \\Delta t"}</code></li>
              <li>Mass exiting: <code className="text-white">{"\\Delta m = \\rho \\Delta V"}</code> (continuity)</li>
              <li>Work done on downstream fluid: <code className="text-amber-300">{"W_2 = -F_2 \\Delta x_2 = -P_2 A_2 \\Delta x_2 = -P_2 \\Delta V"}</code></li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 font-sans text-sm sm:text-base text-white/80 leading-relaxed">
          <p>
            <strong>1. Net Work Done by Pressure Forces:</strong>
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('W_{\\text{net, pressure}} = W_1 + W_2 = (P_1 - P_2)\\Delta V')
            }}
          />

          <p>
            <strong>2. Work Done by Gravity (or Potential Energy Change):</strong>
            <br />
            The mass <code className="text-cyan-300">{"\\Delta m"}</code> was effectively lifted from height{' '}
            <code className="text-cyan-300">y_1</code> to <code className="text-cyan-300">y_2</code>.
            Hence the gravitational potential energy increase is:
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\Delta U = \\Delta m \\cdot g (y_2 - y_1) = \\rho \\Delta V g (y_2 - y_1)')
            }}
          />

          <p>
            <strong>3. Change in Kinetic Energy:</strong>
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\Delta K = \\frac{1}{2}\\Delta m (v_2^2 - v_1^2) = \\frac{1}{2}\\rho \\Delta V (v_2^2 - v_1^2)')
            }}
          />

          <p>
            <strong>4. Application of the Work-Energy Theorem:</strong>
            <br />
            Since the fluid is inviscid, no mechanical energy is dissipated as heat. The work done by
            external pressure forces equals the total mechanical energy change{' '}
            <code className="text-cyan-300">{"W_{\\text{net, pressure}} = \\Delta K + \\Delta U"}</code>:
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-white/10 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('(P_1 - P_2)\\Delta V = \\frac{1}{2}\\rho \\Delta V (v_2^2 - v_1^2) + \\rho \\Delta V g (y_2 - y_1)')
            }}
          />

          <p>
            Dividing every term by the common non-zero volume element <code className="text-cyan-300">{"\\Delta V"}</code>:
          </p>
          <div
            className="py-2 px-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('P_1 - P_2 = \\frac{1}{2}\\rho v_2^2 - \\frac{1}{2}\\rho v_1^2 + \\rho g y_2 - \\rho g y_1')
            }}
          />

          <p>
            Rearranging subscripts so that all state-1 parameters are on the left and state-2 parameters
            are on the right yields the universal Bernoulli relation:
          </p>
          <div
            className="py-3 px-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-center text-cyan-300 font-bold overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderMath('P_1 + \\frac{1}{2}\\rho v_1^2 + \\rho g y_1 = P_2 + \\frac{1}{2}\\rho v_2^2 + \\rho g y_2 = \\text{constant}')
            }}
          />
        </div>

        {/* Three Representations Table */}
        <div className="space-y-2 pt-4">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            The Three Canonical Forms of Bernoulli's Equation
          </span>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D]">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                  <th className="py-3 px-4">Form / Representation</th>
                  <th className="py-3 px-4 font-mono text-cyan-300">Mathematical Expression</th>
                  <th className="py-3 px-3 text-emerald-300">Physical Dimensions</th>
                  <th className="py-3 px-4 text-white/70">Engineering Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80 font-sans">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Pressure Form</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('P + \\frac{1}{2}\\rho v^2 + \\rho g y = C_1', false) }} />
                  </td>
                  <td className="py-3 px-3 font-mono text-emerald-300">Pa = N/m² = J/m³</td>
                  <td className="py-3 px-4 text-white/70">
                    Total energy per unit volume (Static + Dynamic + Hydrostatic pressure)
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Energy per Unit Mass</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{P}{\\rho} + \\frac{v^2}{2} + g y = C_2', false) }} />
                  </td>
                  <td className="py-3 px-3 font-mono text-emerald-300">J/kg = m²/s²</td>
                  <td className="py-3 px-4 text-white/70">
                    Total mechanical energy carried per kilogram of flowing fluid
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Hydraulic Head Form</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\frac{P}{\\rho g} + \\frac{v^2}{2g} + y = H', false) }} />
                  </td>
                  <td className="py-3 px-3 font-mono text-emerald-300">meters (m)</td>
                  <td className="py-3 px-4 text-white/70">
                    Pressure Head + Velocity Head + Elevation Head = Total Head H
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MAJOR SCIENTIFIC APPLICATIONS ───────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Major Applications & Classical Phenomena
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How Bernoulli Governs Real Fluid Systems
        </h3>

        {/* 1. The Venturi Meter */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Gauge className="w-5 h-5" />
            <h4 className="text-base font-bold text-white font-heading">
              1. The Venturi Meter (Flow Rate Measurement)
            </h4>
          </div>
          <p className="text-sm text-white/80 leading-relaxed font-sans">
            A Venturi tube consists of a wide inlet of area <code className="text-cyan-300">A_1</code>{' '}
            converging smoothly to a narrow throat of area <code className="text-cyan-300">A_2</code> at
            the same horizontal level (<code className="text-cyan-300">y_1 = y_2</code>).
          </p>
          <div className="space-y-2 font-sans text-xs sm:text-sm text-white/70">
            <p>
              By Continuity: <code className="text-white">v_2 = v_1(A_1 / A_2) &gt; v_1</code>.
              <br />
              By Horizontal Bernoulli:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-white/5 text-center overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_1 - P_2 = \\frac{1}{2}\\rho (v_2^2 - v_1^2) = \\frac{1}{2}\\rho v_1^2 \\left[\\left(\\frac{A_1}{A_2}\\right)^2 - 1\\right]')
              }}
            />
            <p>
              If a differential manometer containing a manometric liquid of density{' '}
              <code className="text-amber-300">{"\\rho_m"}</code> indicates a height difference{' '}
              <code className="text-white">h</code>, then{' '}
              <code className="text-white">{"P_1 - P_2 = (\\rho_m - \\rho)gh"}</code> (or simply{' '}
              <code className="text-white">{"\\rho_m gh"}</code> if air is the flowing fluid).
              Solving for the volume discharge rate <code className="text-emerald-300">Q = A_1 v_1</code> yields:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-emerald-500/30 text-center text-emerald-300 overflow-x-auto font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = A_1 A_2 \\sqrt{\\frac{2(P_1 - P_2)}{\\rho(A_1^2 - A_2^2)}}')
              }}
            />
          </div>
        </div>

        {/* 2. Torricelli's Law of Efflux */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Droplet className="w-5 h-5" />
            <h4 className="text-base font-bold text-white font-heading">
              2. Torricelli's Law of Efflux &amp; Tank Drainage
            </h4>
          </div>
          <p className="text-sm text-white/80 leading-relaxed font-sans">
            Consider a large open vessel of cross-sectional area <code className="text-cyan-300">A</code>{' '}
            containing liquid to depth <code className="text-cyan-300">H</code>. A small orifice of
            area <code className="text-cyan-300">{"a \\ll A"}</code> is punctured at depth{' '}
            <code className="text-cyan-300">h</code> below the free liquid surface.
          </p>
          <div className="space-y-2 font-sans text-xs sm:text-sm text-white/70">
            <p>
              Both the open surface and the escaping jet are exposed to atmospheric pressure{' '}
              <code className="text-white">P_0</code>. Because <code className="text-white">{"a \\ll A"}</code>,
              the descent speed of the surface <code className="text-white">{"v_1 \\approx 0"}</code>.
              Applying Bernoulli between top surface (height <code className="text-white">H</code>) and
              the orifice (height <code className="text-white">H - h</code>):
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-cyan-500/20 text-center overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_0 + 0 + \\rho g H = P_0 + \\frac{1}{2}\\rho v^2 + \\rho g (H - h) \\implies v = \\sqrt{2gh}')
              }}
            />
            <p className="text-white/80">
              <strong>Torricelli's Law:</strong> The speed of efflux of a liquid escaping from an orifice
              under gravity is identical to the speed acquired by a body freely falling through the same
              vertical distance <code className="text-cyan-300">h</code>!
            </p>
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-white/80 space-y-1">
              <span className="font-bold text-cyan-300">Horizontal Range of Jet:</span>
              <p>
                The escaping jet takes a time <code className="text-cyan-300">{"t = \\sqrt{2(H-h)/g}"}</code>{' '}
                to fall to ground level. Its horizontal range is:
              </p>
              <div
                className="py-1 text-center font-mono text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('R = v \\cdot t = \\sqrt{2gh} \\cdot \\sqrt{\\frac{2(H-h)}{g}} = 2\\sqrt{h(H-h)}')
                }}
              />
              <p>
                • <strong>Maximum Range:</strong> <code className="text-cyan-300">{"R_{\\text{max}} = H"}</code> occurs
                when the hole is drilled exactly halfway down (<code className="text-cyan-300">h = H/2</code>).
                <br />
                • <strong>Equal Range Symmetry:</strong> Two holes drilled at depths{' '}
                <code className="text-cyan-300">h</code> and <code className="text-cyan-300">H - h</code>{' '}
                yield identical horizontal ranges <code className="text-cyan-300">R_1 = R_2</code>.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Dynamic Lift & Aerodynamics */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Plane className="w-5 h-5" />
            <h4 className="text-base font-bold text-white font-heading">
              3. Dynamic Aerodynamic Lift &amp; The Magnus Effect
            </h4>
          </div>
          <p className="text-sm text-white/80 leading-relaxed font-sans">
            When an airfoil (aeroplane wing) moves through air with a positive angle of attack, streamlines
            are forced to curve and crowd tightly over the convex upper surface, while spreading apart
            underneath.
          </p>
          <div className="space-y-2 font-sans text-xs sm:text-sm text-white/70">
            <p>
              By streamline curvature and mass continuity, the velocity above the wing{' '}
              <code className="text-white">{"v_{\\text{top}}"}</code> is noticeably higher than the velocity
              below <code className="text-white">{"v_{\\text{bottom}}"}</code>. Neglecting the minuscule height
              difference across the wing thickness (<code className="text-white">{"\\rho g \\Delta y \\approx 0"}</code>):
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-white/5 text-center overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta P = P_{\\text{bottom}} - P_{\\text{top}} = \\frac{1}{2}\\rho_{\\text{air}} (v_{\\text{top}}^2 - v_{\\text{bottom}}^2)')
              }}
            />
            <p>
              The net upward aerodynamic lift force generated over total wing area{' '}
              <code className="text-white">A</code> is:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-cyan-500/20 text-center font-mono text-cyan-300 overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('F_{\\text{lift}} = \\Delta P \\cdot A = \\frac{1}{2}\\rho_{\\text{air}} A (v_{\\text{top}}^2 - v_{\\text{bottom}}^2)')
              }}
            />
            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90">
              <span className="font-bold text-amber-300">Crucial Physics Clarification: The "Equal Transit Time" Myth!</span>
              <p className="mt-1">
                Classical high-school textbooks sometimes claim air parcels splitting at the wing leading edge
                must rejoin at the trailing edge simultaneously. <strong>This is demonstrably false.</strong> In
                reality, air over the top accelerates so aggressively that it arrives at the trailing edge{' '}
                <em>significantly earlier</em> than air beneath the wing. The lift is fundamentally driven by
                streamline curvature, downwash momentum flux (Newton's 3rd Law), and circulation!
              </p>
            </div>
          </div>
        </div>

        {/* 4. Pitot-Static Tube */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400">
            <Gauge className="w-5 h-5" />
            <h4 className="text-base font-bold text-white font-heading">
              4. Pitot Tube &amp; Stagnation Pressure
            </h4>
          </div>
          <p className="text-sm text-white/80 leading-relaxed font-sans">
            Aircraft rely on Pitot-static probes to measure true airspeed. A forward-facing open tube
            forces the oncoming air to come to a complete rest at the tip orifice: this is the{' '}
            <strong>stagnation point</strong> (<code className="text-cyan-300">{"v_{\\text{stag}} = 0"}</code>).
          </p>
          <div className="space-y-2 font-sans text-xs sm:text-sm text-white/70">
            <p>
              Applying Bernoulli between undisturbed free-stream air (pressure <code className="text-white">P_0</code>,
              speed <code className="text-white">v</code>) and the stagnation point (pressure{' '}
              <code className="text-white">{"P_{\\text{stag}}"}</code>):
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-white/5 text-center overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_{\\text{stag}} = P_0 + \\frac{1}{2}\\rho v^2')
              }}
            />
            <p>
              Measuring the differential pressure{' '}
              <code className="text-white">{"\\Delta P = P_{\\text{stag}} - P_0"}</code> directly delivers airspeed:
            </p>
            <div
              className="py-2 px-3 rounded-lg bg-black/40 border border-cyan-500/20 text-center font-mono text-cyan-300 overflow-x-auto"
              dangerouslySetInnerHTML={{
                __html: renderMath('v = \\sqrt{\\frac{2(P_{\\text{stag}} - P_0)}{\\rho}}')
              }}
            />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB BENCH ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Interactive Physics Laboratory
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Bernoulli Energy Balance &amp; Venturi Tube Simulator
        </h3>
        <p className="text-sm text-white/70 leading-relaxed font-sans">
          Experiment with inlet fluid speeds, area contraction ratios, fluid types, and pipe elevation
          steps. Observe how static pressure plunges in the throat, how piezometer liquid columns deflect,
          and watch out for cavitation warnings when throat pressure falls to vapor pressure!
        </p>

        {/* Embedded Lab Component */}
        <BernoulliVenturiLab />
      </section>

      {/* ── SECTION 05: FULLY WORKED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Worked Instructional Examples
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Step-by-Step Numerical Applications
        </h3>

        {/* Example 3.1: Venturi Flow Meter */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 3.1 • Discharge Rate in a Venturi Flow Meter
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Benchmark</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> Water (<code className="text-cyan-300">{"\\rho = 1000\\text{ kg/m}^3"}</code>)
              flows horizontally through a Venturi meter. The main pipe diameter is{' '}
              <code className="text-cyan-300">{"d_1 = 10\\text{ cm}"}</code>, and the throat diameter is{' '}
              <code className="text-cyan-300">{"d_2 = 5\\text{ cm}"}</code>. A mercury differential manometer
              connected between the inlet and throat indicates a height difference of{' '}
              <code className="text-cyan-300">{"h = 10.0\\text{ cm}"}</code>. Given the relative density of
              mercury is <code className="text-cyan-300">s_m = 13.6</code> and{' '}
              <code className="text-cyan-300">{"g = 9.8\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Calculate the static pressure drop <code className="text-white">P_1 - P_2</code>.</li>
              <li>Calculate the water flow velocity in the main pipe <code className="text-white">v_1</code>.</li>
              <li>Determine the total volume flow rate <code className="text-white">Q</code> in liters per second (L/s).</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Calculate Cross-Sectional Areas and Area Ratio</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('A_1 = \\frac{\\pi}{4}(0.10)^2 = 7.854 \\times 10^{-3}\\text{ m}^2, \\quad A_2 = \\frac{\\pi}{4}(0.05)^2 = 1.9635 \\times 10^{-3}\\text{ m}^2')
              }}
            />
            <p className="text-center">
              Area ratio: <code className="text-cyan-300">{"\\frac{A_1}{A_2} = \\left(\\frac{10}{5}\\right)^2 = 4.0 \\implies \\left(\\frac{A_1}{A_2}\\right)^2 = 16.0"}</code>
            </p>

            <p>
              <strong>Step 2: Differential Pressure from Manometer Deflection</strong>
            </p>
            <p>
              The pressure difference measured by the U-tube manometer with mercury and water:
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_1 - P_2 = (\\rho_m - \\rho_w)gh = (13600 - 1000) \\times 9.8 \\times 0.10')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_1 - P_2 = 12600 \\times 9.8 \\times 0.10 = 12,348\\text{ Pa} = 12.35\\text{ kPa}')
              }}
            />

            <p>
              <strong>Step 3: Main Pipe Velocity v₁ via Bernoulli and Continuity</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_1 - P_2 = \\frac{1}{2}\\rho_w v_1^2 \\left[\\left(\\frac{A_1}{A_2}\\right)^2 - 1\\right] = \\frac{1}{2}(1000)v_1^2 [16 - 1] = 500 \\times 15 \\times v_1^2 = 7500 v_1^2')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_1^2 = \\frac{12348}{7500} = 1.6464 \\implies v_1 = \\sqrt{1.6464} \\approx 1.283\\text{ m/s}')
              }}
            />

            <p>
              <strong>Step 4: Volume Discharge Rate Q</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-emerald-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('Q = A_1 v_1 = (7.854 \\times 10^{-3}\\text{ m}^2) \\times 1.283\\text{ m/s} = 0.01008\\text{ m}^3/\\text{s} \\approx 10.08\\text{ L/s}')
              }}
            />
          </div>
        </div>

        {/* Example 3.2: Torricelli Efflux & Range */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 3.2 • Efflux Velocity &amp; Horizontal Range from a Tank
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Classic</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> A cylindrical storage tank of height{' '}
              <code className="text-cyan-300">{"H = 9.0\\text{ m}"}</code> standing on the ground is filled
              to its brim with water. A small circular hole of diameter{' '}
              <code className="text-cyan-300">{"1.0\\text{ cm}"}</code> is punctured in the tank wall at a
              depth <code className="text-cyan-300">{"h = 2.25\\text{ m}"}</code> below the water surface.
              Assuming <code className="text-cyan-300">{"g = 9.8\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Find the speed at which water spurts horizontally out of the hole.</li>
              <li>Calculate the time of flight of the escaping water jet to hit the ground.</li>
              <li>Determine the horizontal distance from the base of the tank where the stream strikes the ground.</li>
              <li>Find what other hole depth would give the exact same horizontal range.</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Efflux Velocity via Torricelli's Law</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v = \\sqrt{2gh} = \\sqrt{2 \\times 9.8 \\times 2.25} = \\sqrt{44.1} = 6.641\\text{ m/s}')
              }}
            />

            <p>
              <strong>Step 2: Time of Flight to Ground</strong>
            </p>
            <p>
              The height of the hole above ground level is{' '}
              <code className="text-cyan-300">{"y = H - h = 9.00 - 2.25 = 6.75\\text{ m}"}</code>.
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('t = \\sqrt{\\frac{2y}{g}} = \\sqrt{\\frac{2 \\times 6.75}{9.8}} = \\sqrt{\\frac{13.5}{9.8}} = \\sqrt{1.3776} \\approx 1.174\\text{ s}')
              }}
            />

            <p>
              <strong>Step 3: Horizontal Range R</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('R = v \\cdot t = 6.641 \\times 1.174 \\approx 7.794\\text{ m}')
              }}
            />
            <p className="text-center text-white/70">
              Direct master formula check:
              <br />
              <code className="text-cyan-300">{"R = 2\\sqrt{h(H-h)} = 2\\sqrt{2.25 \\times 6.75} = 2\\sqrt{15.1875} = 2 \\times 3.8971 = 7.794\\text{ m}"}</code>.
            </p>

            <p>
              <strong>Step 4: Conjugate Depth for Identical Range</strong>
            </p>
            <p>
              By vertical symmetry of the quadratic range function <code className="text-cyan-300">{"R = 2\\sqrt{h(H-h)}"}</code>:
            </p>
            <div
              className="py-1 text-center font-mono text-emerald-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('h_2 = H - h_1 = 9.00 - 2.25 = 6.75\\text{ m}')
              }}
            />
            <p className="text-center text-emerald-300">
              A hole drilled at depth <code className="font-bold">6.75 m</code> below the water surface
              will land at the exact same horizontal spot (7.79 m)!
            </p>
          </div>
        </div>

        {/* Example 3.3: Aerodynamic Wing Lift */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 3.3 • Aerodynamic Lift on Commercial Aircraft Wings
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Advanced</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> A transport aeroplane of total mass{' '}
              <code className="text-cyan-300">{"m = 36,000\\text{ kg}"}</code> is in level cruising flight.
              The total surface area of its wings is <code className="text-cyan-300">{"A = 120\\text{ m}^2"}</code>.
              The airspeed over the bottom wing surface is <code className="text-cyan-300">{"v_b = 180\\text{ m/s}"}</code>.
              The density of air at cruising altitude is <code className="text-cyan-300">{"\\rho = 1.0\\text{ kg/m}^3"}</code>,
              and <code className="text-cyan-300">{"g = 10\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Calculate the required lift force <code className="text-white">{"F_{\\text{lift}}"}</code> to sustain level cruise.</li>
              <li>Determine the required pressure differential <code className="text-white">{"\\Delta P = P_{\\text{bottom}} - P_{\\text{top}}"}</code>.</li>
              <li>Calculate the required airspeed <code className="text-white">v_t</code> over the upper wing surface.</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Required Lift Force for Level Flight</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('F_{\\text{lift}} = W = m g = 36,000 \\times 10 = 360,000\\text{ N} = 3.60 \\times 10^5\\text{ N}')
              }}
            />

            <p>
              <strong>Step 2: Required Pressure Difference across Wings</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta P = \\frac{F_{\\text{lift}}}{A} = \\frac{360,000\\text{ N}}{120\\text{ m}^2} = 3000\\text{ Pa} = 3.0\\text{ kPa}')
              }}
            />

            <p>
              <strong>Step 3: Upper Airspeed vt via Horizontal Bernoulli Equation</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta P = \\frac{1}{2}\\rho (v_t^2 - v_b^2) \\implies 3000 = \\frac{1}{2}(1.0)(v_t^2 - 180^2)')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('v_t^2 - 32400 = 6000 \\implies v_t^2 = 38400 \\implies v_t = \\sqrt{38400} \\approx 195.96\\text{ m/s}')
              }}
            />
            <p className="text-center text-emerald-300 font-bold">
              The air speed over the top surface must be ~196 m/s (~8.9% faster than underneath) to generate
              the required 360 kN upward lift!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: CONCEPTUAL TRAPS & IISER IAT PITFALLS ─────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Critical Traps &amp; Exam Pitfalls
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          What Students Get Wrong in Fluids Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Applying Bernoulli Across Different Streamlines</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Bernoulli's theorem strictly holds with the same constant only{' '}
              <strong>along a single streamline</strong>. It can be applied across different streamlines
              only if the entire flow field is strictly <strong>irrotational</strong> (vorticity{' '}
              <code className="text-amber-300">{"\\nabla \\times \\vec{v} = 0"}</code>). In boundary layers or
              rotational eddies, the Bernoulli constant changes between streamlines!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Confusing Static, Dynamic, and Stagnation Pressure</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Static pressure <code className="text-white">P</code> is thermodynamic pressure measured by a
              sensor moving with the fluid. Dynamic pressure{' '}
              <code className="text-white">{"\\frac{1}{2}\\rho v^2"}</code> is not an actual hydrostatic pressure,
              but kinetic energy per unit volume. Stagnation pressure is their sum:{' '}
              <code className="text-amber-300">{"P_0 = P + \\frac{1}{2}\\rho v^2"}</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Blowing Between Two Suspended Paper Sheets</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              When air is blown between two hanging sheets of paper, students often predict they will blow
              apart. In reality, the high air speed between them creates a lower static pressure channel,
              and the higher atmospheric pressure on the outer faces pushes them violently{' '}
              <strong>together</strong>!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Spinning Ball Deflection: The Magnus Effect</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              A spinning cricket ball drags boundary air with it. On one side, boundary air moves with the
              oncoming airflow (higher relative speed, lower pressure); on the opposite side it opposes
              the oncoming airflow (lower relative speed, higher pressure). The resulting net transverse
              force deflects the ball towards the low-pressure side (swing / curveball).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2 md:col-span-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Fallacy: Assuming "Faster Fluid Always Has Lower Pressure"</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              The reciprocal pressure–velocity trade-off is <strong>not an unconditional universal law</strong>. It strictly requires steady, inviscid flow along a streamline without shaft work (such as pumps, compressors, or turbines) and at constant elevation. If a pump or blower drives fluid into a pipe, the exiting fluid is simultaneously <em>faster</em> and at <em>higher static pressure</em> because external shaft work was added to the fluid. Never apply Bernoulli's principle across pumps, through combustion zones, or across separated viscous wakes!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: MODULE COMPLETION & NAVIGATION BANNER ───────────── */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs text-white/50 block font-sans">Completed Module 03 of 05</span>
            <span className="text-sm font-bold text-white">Bernoulli's Principle &amp; Applications</span>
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
