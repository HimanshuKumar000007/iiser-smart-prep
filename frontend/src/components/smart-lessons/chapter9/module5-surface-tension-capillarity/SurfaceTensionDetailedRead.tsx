import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Droplets,
  Layers
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { SurfaceTensionCapillarityLab } from './SurfaceTensionCapillarityLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SurfaceTensionDetailedRead({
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
      {/* ── SECTION 01: MOLECULAR ORIGIN & SURFACE ENERGY ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Molecular Origins &amp; Surface Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Surface Tension: The Stretched Membrane of Liquids
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Water striders skate effortlessly across pond surfaces, raindrops form near-perfect spheres,
          and a gently placed steel sewing needle floats on water despite being almost eight times denser
          than water. All of these everyday wonders originate from a single molecular reality:{' '}
          <strong>surface tension</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In the interior bulk of a liquid, every molecule is surrounded on all sides by neighboring molecules.
          The intermolecular cohesive electromagnetic attractions pull symmetrically in all directions,
          resulting in a time-averaged net force of <strong>zero</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          However, for a molecule situated in the boundary layer (within the range of molecular attraction{' '}
          <code className="text-cyan-300">{"\\approx 10^{-9}\\text{ m}"}</code> from the surface), there are no
          liquid molecules above it to balance the downward attractions of the liquid molecules below.
          Consequently, surface molecules experience a persistent <strong>net inward cohesive pull</strong>.
          To bring a molecule from the interior to the surface requires positive external work against this
          inward attraction. That work is stored as potential energy called <strong>surface energy</strong>.
        </p>

        {/* Master Definition Callout */}
        <div className="p-4 sm:p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            Dual Definitions of Surface Tension (γ or T)
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <h4 className="text-sm font-bold text-cyan-300 font-heading">1. Force Definition</h4>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                The tangential pulling force exerted per unit length across an imaginary line drawn on the
                free liquid surface:
              </p>
              <div
                className="py-1 text-center font-mono text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\gamma = \\frac{F}{L} \\quad [\\text{SI Unit: N/m}]')
                }}
              />
            </div>

            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-2">
              <h4 className="text-sm font-bold text-emerald-300 font-heading">2. Energy Definition</h4>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                The amount of work required to increase the surface area of a liquid by one unit under
                isothermal conditions:
              </p>
              <div
                className="py-1 text-center font-mono text-emerald-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\gamma = \\frac{\\Delta W}{\\Delta A} \\quad [\\text{SI Unit: J/m}^2]')
                }}
              />
            </div>
          </div>
          <p className="text-xs text-center text-white/60 font-sans">
            Note that <code className="text-cyan-300">{"1\\text{ N/m} = 1\\text{ J/m}^2 = 1\\text{ kg}\\cdot\\text{s}^{-2}"}</code>.
            Both descriptions are mathematically and physically identical.
          </p>
        </div>

        {/* Sliding Wire Experiment */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2 font-sans text-xs sm:text-sm text-white/80">
          <span className="font-bold text-amber-300 font-heading block">
            Crucial Distinction: Liquid Surface vs. Thin Liquid Film
          </span>
          <p className="leading-relaxed">
            Consider a U-shaped wire frame with a sliding wire of length <code className="text-cyan-300">L</code>.
            If a <strong>soap film</strong> is formed across the frame, remember that a film has{' '}
            <strong>two free surfaces</strong> (top and bottom). Therefore, the total pulling force
            opposing displacement is:
          </p>
          <div
            className="py-1 text-center font-mono text-amber-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('F_{\\text{film}} = 2\\gamma L')
            }}
          />
          <p className="leading-relaxed">
            If the wire is pulled outward by distance <code className="text-cyan-300">{"\\Delta x"}</code>, the
            total area increase is <code className="text-cyan-300">{"\\Delta A = 2(L \\Delta x)"}</code>.
            Hence <code className="text-cyan-300">{"W = F \\\\Delta x = (2\\\\gamma L)\\\\Delta x = \\\\gamma \\\\Delta A"}</code>,
            perfectly verifying energy conservation!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: LAPLACE LAW & EXCESS PRESSURE ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Laplace Law &amp; Excess Pressure
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Excess Pressure Across Curved Fluid Interfaces
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A flat liquid surface has equal pressure on both sides (<code className="text-cyan-300">P_1 = P_2</code>).
          However, because surface tension pulls tangentially along curved surfaces, a curved interface
          always exerts a compressive resultant inward force towards the center of curvature.
          To maintain static equilibrium, the pressure on the <strong>concave side</strong> must always
          exceed the pressure on the <strong>convex side</strong>:
        </p>

        {/* Laplace Formulas Table */}
        <div className="space-y-2 pt-2">
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D]">
            <table className="w-full text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                  <th className="py-3 px-4">System Type</th>
                  <th className="py-3 px-4">Interface Geometry</th>
                  <th className="py-3 px-4 font-mono text-cyan-300">Excess Pressure ΔP</th>
                  <th className="py-3 px-4 text-white/70">Physical Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80 font-sans">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Liquid Drop in Air</td>
                  <td className="py-3 px-4 text-white/70">Spherical, 1 interface</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta P = \\frac{2\\gamma}{r}', false) }} />
                  </td>
                  <td className="py-3 px-4 text-xs text-white/70">
                    One liquid-gas boundary at outer radius r
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Air Bubble in Liquid (Cavity)</td>
                  <td className="py-3 px-4 text-white/70">Spherical cavity, 1 interface</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta P = \\frac{2\\gamma}{r}', false) }} />
                  </td>
                  <td className="py-3 px-4 text-xs text-white/70">
                    Single gas-liquid boundary; pressure inside bubble exceeds liquid pressure
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Soap Bubble in Air</td>
                  <td className="py-3 px-4 text-white/70">Spherical film, 2 interfaces</td>
                  <td className="py-3 px-4 font-mono text-emerald-300 font-bold">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta P = \\frac{4\\gamma}{r}', false) }} />
                  </td>
                  <td className="py-3 px-4 text-xs text-emerald-300/80">
                    Two distinct surfaces (inner air-film and outer film-air) both contribute 2γ/r
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-bold text-white font-heading">Cylindrical Jet / Column</td>
                  <td className="py-3 px-4 text-white/70">Cylinder of radius r</td>
                  <td className="py-3 px-4 font-mono text-cyan-300">
                    <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta P = \\frac{\\gamma}{r}', false) }} />
                  </td>
                  <td className="py-3 px-4 text-xs text-white/70">
                    Curvature exists along circumferential direction only (axial radius = ∞)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Derivation of Soap Bubble Formula */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3 font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
          <span className="font-bold text-cyan-400 font-heading block">
            Derivation of Soap Bubble Excess Pressure ΔP = 4γ / r:
          </span>
          <p>
            Consider a spherical soap bubble of initial radius <code className="text-cyan-300">r</code>.
            Suppose its radius increases infinitesimally by <code className="text-cyan-300">dr</code> under
            internal excess pressure <code className="text-cyan-300">{"\\Delta P"}</code>:
          </p>
          <div className="space-y-1.5 pl-4 list-disc">
            <p>
              1. <strong>Work done by excess pressure:</strong>
              <br />
              <span dangerouslySetInnerHTML={{ __html: renderMath('dW = F \\cdot dr = (\\Delta P \\cdot 4\\pi r^2)dr') }} />
            </p>
            <p>
              2. <strong>Increase in surface area (taking two surfaces):</strong>
              <br />
              <span dangerouslySetInnerHTML={{ __html: renderMath('dA = 2 \\times [4\\pi (r + dr)^2 - 4\\pi r^2] = 2 \\times [8\\pi r dr] = 16\\pi r dr') }} />
            </p>
            <p>
              3. <strong>Increase in surface energy:</strong>
              <br />
              <span dangerouslySetInnerHTML={{ __html: renderMath('dU = \\gamma dA = \\gamma (16\\pi r dr)') }} />
            </p>
            <p>
              4. <strong>Equating work done to surface energy gain (dW = dU):</strong>
              <br />
              <span dangerouslySetInnerHTML={{ __html: renderMath('\\Delta P \\cdot 4\\pi r^2 dr = 16\\pi \\gamma r dr \\implies \\Delta P = \\frac{16\\pi \\gamma r}{4\\pi r^2} = \\frac{4\\gamma}{r}') }} />
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CONTACT ANGLE & WETTING ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Contact Angle &amp; Wetting
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Angle of Contact &amp; Young's Equation
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The <strong>angle of contact</strong> <code className="text-cyan-300">{"\\theta"}</code> between a
          liquid and a solid is defined as the angle enclosed between the tangent to the liquid surface
          at the point of contact and the solid surface, <strong>measured through the liquid</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 space-y-2 text-xs">
            <span className="font-bold text-cyan-300 font-heading block">1. Acute Angle (θ &lt; 90°)</span>
            <p className="text-white/70 font-sans leading-relaxed">
              <strong>Complete Wetting:</strong> Adhesive forces between liquid and solid molecules exceed
              cohesive forces. Liquid climbs upward, creating a <strong>concave meniscus</strong>.
              <br />
              <em>Examples:</em> Pure water on clean glass (<code className="text-cyan-300">{"\\theta \\approx 0^\\circ"}</code>),
              kerosene on glass.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-white/20 space-y-2 text-xs">
            <span className="font-bold text-white font-heading block">2. Right Angle (θ = 90°)</span>
            <p className="text-white/70 font-sans leading-relaxed">
              <strong>Neutral Wetting:</strong> Adhesive and cohesive force components balance exactly along
              the surface. The meniscus is <strong>plane (flat)</strong>.
              <br />
              <em>Example:</em> Pure water in a clean silver capillary tube (<code className="text-white">{"\\theta = 90^\\circ"}</code>).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D1D] border border-amber-500/30 space-y-2 text-xs">
            <span className="font-bold text-amber-300 font-heading block">3. Obtuse Angle (θ &gt; 90°)</span>
            <p className="text-white/70 font-sans leading-relaxed">
              <strong>Non-Wetting:</strong> Cohesive forces between liquid molecules dominate over adhesion.
              Liquid pulls away, creating a <strong>convex meniscus</strong>.
              <br />
              <em>Example:</em> Mercury on clean glass (<code className="text-amber-300">{"\\theta \\approx 138^\\circ"}</code>).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: JURIN'S LAW OF CAPILLARY RISE ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Jurin's Law &amp; Capillarity
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Jurin's Law: Capillary Rise and Depression
        </h3>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a very narrow glass tube (capillary tube of radius <code className="text-cyan-300">r</code>)
          is dipped vertically into a wetting liquid, the liquid spontaneously ascends the tube to a height{' '}
          <code className="text-cyan-300">h</code> above the outside reservoir surface. This phenomenon is
          called <strong>capillarity</strong>.
        </p>

        {/* Master Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3 font-sans">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block font-heading">
            Jurin's Formula for Capillary Elevation
          </span>
          <div
            className="py-3 px-4 rounded-xl bg-[#080D1D] border border-cyan-500/30 text-center font-bold text-cyan-300 overflow-x-auto text-base sm:text-lg"
            dangerouslySetInnerHTML={{
              __html: renderMath('h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}')
            }}
          />
          <p className="text-xs text-white/70 leading-relaxed">
            where <code className="text-cyan-300">{"\\gamma"}</code> is surface tension,{' '}
            <code className="text-cyan-300">{"\\theta"}</code> is the liquid-solid contact angle,{' '}
            <code className="text-cyan-300">{"\\rho"}</code> is fluid density,{' '}
            <code className="text-cyan-300">g</code> is gravitational acceleration, and{' '}
            <code className="text-cyan-300">r</code> is the internal capillary radius.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white/70 space-y-1">
              <span className="font-bold text-cyan-300">Method A: Direct Force Balance</span>
              <p>
                Upward vertical component of surface tension around circumference equals weight of liquid column:
              </p>
              <div
                className="py-0.5 text-center font-mono text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('(2\\pi r)\\gamma \\cos\\theta = mg = (\\pi r^2 h \\rho) g')
                }}
              />
              <div
                className="py-0.5 text-center font-mono text-emerald-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\implies h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}')
                }}
              />
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white/70 space-y-1">
              <span className="font-bold text-cyan-300">Method B: Pressure Deficit Balance</span>
              <p>
                Meniscus radius of curvature is <code className="text-cyan-300">{"R = r / \\cos\\theta"}</code>.
                Pressure just below the concave meniscus is reduced by <code className="text-cyan-300">{"2\\gamma / R"}</code>:
              </p>
              <div
                className="py-0.5 text-center font-mono text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\Delta P = \\frac{2\\gamma}{R} = \\frac{2\\gamma \\cos\\theta}{r} = \\rho g h')
                }}
              />
              <div
                className="py-0.5 text-center font-mono text-emerald-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\implies h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}')
                }}
              />
            </div>
          </div>
        </div>

        {/* Insufficient Tube Length Paradox */}
        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <span className="font-bold text-amber-300 font-heading block">
            The Classic Capillary Tube Truncation Paradox (IISER Must-Know!)
          </span>
          <p className="leading-relaxed">
            Suppose a capillary tube is capable of raising water to height <code className="text-cyan-300">{"h = 6\\text{ cm}"}</code>.
            If the tube is cut short to a length of only <code className="text-amber-300">{"h' = 4\\text{ cm}"}</code>,{' '}
            <strong>will water overflow out of the top like a fountain?</strong>
          </p>
          <p className="leading-relaxed text-amber-200/90 font-bold">
            No! Water will NEVER overflow. Perpetual motion is thermodynamically impossible.
          </p>
          <p className="leading-relaxed text-white/70">
            Instead, water climbs to the very top rim and remains there. As it touches the edge, the meniscus
            automatically flattens, increasing its radius of curvature <code className="text-cyan-300">R' &gt; R</code>{' '}
            such that the product of height and meniscus radius remains constant:
          </p>
          <div
            className="py-1 text-center font-mono text-amber-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('h \\cdot R = h\' \\cdot R\' = \\frac{2\\gamma}{\\rho g} = \\text{constant}')
            }}
          />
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
          Surface Tension &amp; Capillarity Simulator
        </h3>
        <p className="text-sm text-white/70 leading-relaxed font-sans">
          Switch between Jurin's Capillary Rise lab and the Laplace Bubble Pressure gauge. Test water,
          mercury, ethanol, and soap solutions, vary tube radii, and observe the 50% energy dissipation law!
        </p>

        {/* Embedded Lab Component */}
        <SurfaceTensionCapillarityLab />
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

        {/* Example 5.1: Soap Bubble Blowing Work */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 5.1 • Work Required to Inflate a Soap Bubble
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Benchmark</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> Calculate the work done in blowing a soap bubble from an initial
              radius <code className="text-cyan-300">{"r_1 = 3.0\\text{ cm}"}</code> to a final radius{' '}
              <code className="text-cyan-300">{"r_2 = 6.0\\text{ cm}"}</code>. The surface tension of the soap
              solution is <code className="text-cyan-300">{"\\gamma = 0.030\\text{ N/m}"}</code>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Account for Both Free Surfaces of a Soap Film</strong>
            </p>
            <p className="text-white/70">
              A soap bubble in air possesses <strong>two surfaces</strong> (an inner air-liquid interface
              and an outer liquid-air interface). The total surface area of the bubble is:
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('A_{\\text{total}} = 2 \\times (4\\pi r^2) = 8\\pi r^2')
              }}
            />

            <p>
              <strong>Step 2: Total Increase in Surface Area</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta A = 8\\pi (r_2^2 - r_1^2) = 8\\pi \\left[(0.06)^2 - (0.03)^2\\right] = 8\\pi [0.0036 - 0.0009] = 8\\pi (0.0027)')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta A = 0.0216\\pi\\text{ m}^2 \\approx 0.06786\\text{ m}^2')
              }}
            />

            <p>
              <strong>Step 3: Work Done W = γ ΔA</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('W = \\gamma \\Delta A = (0.030\\text{ N/m}) \\times 0.06786\\text{ m}^2 = 2.036 \\times 10^{-3}\\text{ J} = 2.04\\text{ mJ}')
              }}
            />
          </div>
        </div>

        {/* Example 5.2: Coalescence of 10⁶ Droplets & Temperature Rise */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 5.2 • Droplet Coalescence &amp; Adiabatic Temperature Rise
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Classic</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> <code className="text-cyan-300">{"n = 10^6"}</code> identical microscopic
              water droplets, each of radius <code className="text-cyan-300">{"r = 1.0\\\\ \\mu\\\\text{m} = 10^{-6}\\text{ m}"}</code>,
              coalesce into a single large drop. Given:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-white/80 text-xs">
              <li>Surface tension of water: <code className="text-white">{"\\gamma = 0.072\\text{ N/m}"}</code></li>
              <li>Density of water: <code className="text-white">{"\\rho = 1000\\text{ kg/m}^3"}</code></li>
              <li>Specific heat capacity of water: <code className="text-white">{"c = 4184\\text{ J}/(\\\\text{kg}\\\\cdot\\\\text{K})"}</code></li>
            </ul>
            <p>Calculate: (1) the radius of the large drop, (2) the surface energy released, and (3) the resulting temperature rise of the water.</p>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Radius of the Coalesced Drop by Volume Conservation</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\frac{4}{3}\\pi R^3 = n \\left(\\frac{4}{3}\\pi r^3\\right) \\implies R = n^{1/3}r = (10^6)^{1/3}(10^{-6}) = 10^2 \\times 10^{-6} = 10^{-4}\\text{ m} = 0.10\\text{ mm}')
              }}
            />

            <p>
              <strong>Step 2: Surface Area Reduction and Released Energy</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('A_{\\text{initial}} = n(4\\pi r^2) = 10^6 \\times 4\\pi (10^{-6})^2 = 4\\pi \\times 10^{-6}\\text{ m}^2')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('A_{\\text{final}} = 4\\pi R^2 = 4\\pi (10^{-4})^2 = 4\\pi \\times 10^{-8}\\text{ m}^2')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta A = A_{\\text{initial}} - A_{\\text{final}} = 4\\pi \\times 10^{-6}(1 - 0.01) = 3.96\\pi \\times 10^{-6}\\text{ m}^2 \\approx 1.244 \\times 10^{-5}\\text{ m}^2')
              }}
            />
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta U = \\gamma \\Delta A = 0.072 \\times 1.244 \\times 10^{-5} = 8.957 \\times 10^{-7}\\text{ J}')
              }}
            />

            <p>
              <strong>Step 3: Total Mass of Water and Temperature Rise</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('m = \\rho V = 1000 \\times \\frac{4}{3}\\pi R^3 = 1000 \\times \\frac{4}{3}\\pi (10^{-4})^3 = \\frac{4}{3}\\pi \\times 10^{-9}\\text{ kg} \\approx 4.189 \\times 10^{-9}\\text{ kg}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta T = \\frac{\\Delta U}{m c} = \\frac{8.957 \\times 10^{-7}\\text{ J}}{(4.189 \\times 10^{-9}\\text{ kg}) \\times 4184\\text{ J/(kg}\\cdot\\text{K)}} = \\frac{8.957 \\times 10^{-7}}{1.7527 \\times 10^{-5}} \\approx 0.0511\\text{ K} = 0.051\\ ^\\circ\\text{C}')
              }}
            />
            <p className="text-center text-white/70">
              The coalescence liberates thermal energy, warming the combined droplet by ~0.051°C!
            </p>
          </div>
        </div>

        {/* Example 5.3: Jurin Capillary Elevation */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 5.3 • Capillary Elevation in a Fine Glass Bore
            </span>
            <span className="text-xs font-mono text-white/50">IISER IAT Essential</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> A clean glass capillary tube of internal bore diameter{' '}
              <code className="text-cyan-300">{"d = 0.40\\text{ mm}"}</code> is held vertically with its lower
              end immersed in pure water (<code className="text-cyan-300">{"\\gamma = 0.073\\text{ N/m}"}</code>,{' '}
              <code className="text-cyan-300">{"\\rho = 1000\\text{ kg/m}^3"}</code>, contact angle{' '}
              <code className="text-cyan-300">{"\\theta = 0^\\circ"}</code>). Taking <code className="text-cyan-300">{"g = 9.8\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Calculate the height <code className="text-white">h</code> to which water rises in the tube.</li>
              <li>Calculate the mass of the lifted water column.</li>
              <li>Verify that exactly 50% of the surface tension work was dissipated as heat.</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: Capillary Rise via Jurin's Law</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('r = \\frac{d}{2} = 0.20\\text{ mm} = 2.0 \\times 10^{-4}\\text{ m}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('h = \\frac{2\\gamma \\cos\\theta}{\\rho g r} = \\frac{2(0.073)\\cos(0^\\circ)}{1000 \\times 9.8 \\times (2.0 \\times 10^{-4})} = \\frac{0.146}{1.96} = 0.07449\\text{ m} \\approx 7.45\\text{ cm}')
              }}
            />

            <p>
              <strong>Step 2: Mass of Lifted Water Column</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('m = \\rho (\\pi r^2 h) = 1000 \\times \\pi (2.0 \\times 10^{-4})^2 \\times 0.07449 = 1000 \\times (1.2566 \\times 10^{-7}) \\times 0.07449 \\approx 9.36 \\times 10^{-6}\\text{ kg} = 9.36\\text{ mg}')
              }}
            />

            <p>
              <strong>Step 3: Verification of 50% Energy Dissipation Theorem</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('W_{\\text{tension}} = (2\\pi r \\gamma)h = 2\\pi(2.0 \\times 10^{-4})(0.073)(0.07449) = 6.834 \\times 10^{-6}\\text{ J}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('U_{\\text{grav}} = m g \\left(\\frac{h}{2}\\right) = \\frac{1}{2}mgh = \\frac{1}{2}(9.36 \\times 10^{-6})(9.8)(0.07449) = 3.417 \\times 10^{-6}\\text{ J}')
              }}
            />
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('U_{\\text{grav}} / W_{\\text{tension}} = \\frac{3.417}{6.834} = 0.5000')
              }}
            />
            <p className="text-center text-emerald-300 font-bold font-sans">
              Exactly 50.0% converted to PE, and 50.0% dissipated as heat!
            </p>
          </div>
        </div>

        {/* Example 5.4: Submerged Bubble Absolute Pressure */}
        <div className="p-5 rounded-2xl bg-[#080D1D] border border-cyan-500/20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
              Example 5.4 • Absolute Pressure in a Deeply Submerged Bubble
            </span>
            <span className="text-xs font-mono text-white/50">Compound Hydrostatics &amp; Laplace</span>
          </div>
          <div className="text-sm text-white/90 space-y-2 font-sans">
            <p>
              <strong>Problem:</strong> An air bubble of radius <code className="text-cyan-300">{"r = 0.10\\text{ mm}"}</code>{' '}
              is located at a depth of <code className="text-cyan-300">{"h = 10.0\\text{ m}"}</code> below the surface of a
              freshwater lake. Given atmospheric pressure is <code className="text-cyan-300">{"P_0 = 1.013 \\times 10^5\\text{ Pa}"}</code>,
              density of water <code className="text-cyan-300">{"\\rho = 1000\\text{ kg/m}^3"}</code>, surface tension{' '}
              <code className="text-cyan-300">{"\\gamma = 0.073\\text{ N/m}"}</code>, and <code className="text-cyan-300">{"g = 9.8\\text{ m/s}^2"}</code>:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-white/80">
              <li>Find the hydrostatic gauge pressure and absolute liquid pressure at depth <code className="text-white">h</code>.</li>
              <li>Find the excess pressure inside the air bubble due to surface tension.</li>
              <li>Calculate the absolute pressure inside the air bubble.</li>
            </ol>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-white/80 space-y-3 font-sans">
            <span className="font-bold text-cyan-300 font-heading block">Complete Step-by-Step Solution:</span>

            <p>
              <strong>Step 1: External Liquid Pressure at Depth 10 m</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_{\\text{liquid}} = P_0 + \\rho g h = 101,300 + (1000 \\times 9.8 \\times 10.0) = 101,300 + 98,000 = 199,300\\text{ Pa} = 1.993 \\times 10^5\\text{ Pa}')
              }}
            />

            <p>
              <strong>Step 2: Laplace Excess Pressure for a Bubble in Liquid (Single Interface)</strong>
            </p>
            <p className="text-white/70">
              Because this is an air cavity inside liquid (not a soap bubble with two surfaces!),{' '}
              <code className="text-cyan-300">{"\\Delta P = \\frac{2\\gamma}{r}"}</code>:
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\Delta P = \\frac{2(0.073)}{1.0 \\times 10^{-4}\\text{ m}} = \\frac{0.146}{10^{-4}} = 1460\\text{ Pa} = 1.46\\text{ kPa}')
              }}
            />

            <p>
              <strong>Step 3: Total Absolute Pressure Inside the Bubble</strong>
            </p>
            <div
              className="py-1 text-center font-mono text-emerald-300 font-bold"
              dangerouslySetInnerHTML={{
                __html: renderMath('P_{\\text{inside}} = P_{\\text{liquid}} + \\Delta P = 199,300 + 1460 = 200,760\\text{ Pa} \\approx 2.01 \\times 10^5\\text{ Pa} = 2.01\\text{ bar}')
              }}
            />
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
          What Students Get Wrong in Surface Tension Questions
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Mixing up Drop (2γ/r) vs Soap Bubble (4γ/r)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Always inspect whether the object is a liquid drop in air / air bubble in liquid (<strong>single surface</strong>,{' '}
              <code className="text-cyan-300">{"\\Delta P = 2\\gamma/r"}</code>) or a soap bubble in air (<strong>two surfaces</strong>,{' '}
              <code className="text-amber-300">{"\\Delta P = 4\\gamma/r"}</code>). Using 4γ/r for an underwater bubble loses full credit!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Assuming Truncated Tubes Overflow</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              If a capillary of natural rise height <code className="text-white">h</code> is cut to length{' '}
              <code className="text-white">h' &lt; h</code>, liquid does not squirt out. It forms a flatter
              meniscus at the rim (<code className="text-amber-300">h' R' = h R</code>) with zero overflow.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Capillary Behavior in Zero Gravity (Space Station)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              The standard Jurin formula <code className="text-cyan-300">{"h = \\frac{2\\gamma \\cos\\theta}{\\rho g r}"}</code> is derived by equating the upward surface tension force to the hydrostatic weight of the lifted column. In zero gravity (<code className="text-cyan-300">g = 0</code>), weight vanishes, meaning the ordinary hydrostatic formula is <strong>not valid as an infinite-height prediction</strong>. Without gravitational resistance to balance the Laplace pressure deficit, wetting forces draw liquid along the tube until it reaches the open end, where it arrests at the rim and forms a spherical drop or cap to minimize surface energy.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              <span>Effect of Temperature &amp; Contaminants</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Surface tension decreases with temperature and vanishes at the <strong>critical temperature</strong>.
              Adding detergents or soaps significantly reduces surface tension (facilitating wetting and cleaning),
              whereas dissolving highly soluble inorganic salts (like NaCl) slightly increases surface tension!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: FINAL MODULE & CHAPTER COMPLETION BANNER ─────────── */}
      <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs text-emerald-400 font-bold block font-sans">
              Completed Module 05 of 05 • Full Chapter Mastered!
            </span>
            <span className="text-sm font-bold text-white">
              Surface Tension &amp; Capillary Phenomena
            </span>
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
        </div>
      </div>
    </article>
  );
}
