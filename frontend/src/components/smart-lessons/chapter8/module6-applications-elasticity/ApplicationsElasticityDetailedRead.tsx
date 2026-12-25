import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Building2,
  Mountain,
  Wrench,
  Award,
  ShieldAlert
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ElasticMaterialDesignLab } from './ElasticMaterialDesignLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onPrevConcept?: () => void;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
}

export function ApplicationsElasticityDetailedRead({
  isCompleted,
  onToggleComplete,
  onPrevConcept,
  hasPrevConcept,
  allModulesCompleted
}: Props) {
  const renderMath = (latex: string, isBlock = true) => {
    try {
      return katex.renderToString(latex, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<code class="font-mono text-cyan-300">${latex}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: CRANE CABLES & FACTOR OF SAFETY ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Structural Engineering &amp; Crane Cables
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Designing Crane Hoist Cables: The Factor of Safety
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In industrial cranes, offshore drilling rigs, and suspension bridges, steel cables hoist hundreds of metric tons. A catastrophic cable failure would be disastrous. Consequently, engineering designs never permit the operating stress to approach the yield point of the metal. Instead, an allowable working stress is enforced using a <strong>Factor of Safety (FoS)</strong>:
        </p>

        {/* Master FoS & Cable Sizing Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Factor of Safety &amp; Minimum Cable Sizing Formulation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\sigma_{\\text{allowable}} = \\frac{\\sigma_y}{\\text{FoS}}, \\quad A_{\\text{min}} = \\frac{F_{\\text{load}}}{\\sigma_{\\text{allowable}}} = \\frac{M \\cdot g}{\\sigma_{\\text{allowable}}}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('r_{\\text{min}} = \\sqrt{\\frac{A_{\\text{min}}}{\\pi}} = \\sqrt{\\frac{M \\cdot g \\cdot \\text{FoS}}{\\pi \\cdot \\sigma_y}}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            In typical construction cranes, <span className="font-mono text-cyan-300">FoS &approx; 3 to 10</span> to safely absorb sudden dynamic shock loading (e.g. rapid braking or crane acceleration).
          </p>
        </div>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Wrench className="w-4 h-4 text-cyan-400" />
            <span>Why Are Crane Cables Braided Strands Rather than Single Solid Rods?</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            A single solid steel rod of 3 cm radius would have sufficient tensile area, but it would be practically impossible to bend around crane pulleys and winch drums! When a cylinder of radius <span className="font-mono text-cyan-300">R</span> is bent into a radius of curvature <span className="font-mono text-cyan-300">\rho</span>, the outermost fiber experiences severe tensile bending strain <span className="font-mono text-cyan-300">\epsilon = R / \rho</span>. By braiding dozens of ultra-thin flexible wires together, each individual wire has a microscopic radius <span className="font-mono text-cyan-300">r_i \ll R</span>, allowing effortless bending with negligible internal bending stress while matching the total cross-sectional area!
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-white/70 space-y-1 font-sans">
            <span className="font-bold text-amber-300">Engineering Note on Fill Factor:</span>
            <p>
              In practical wire ropes, the voids between round strands yield a metallic fill factor <span className="font-mono">k ≈ 0.50–0.65</span>, meaning the nominal outer diameter overstates the load-bearing steel area. True industrial rigging designs rely on certified Minimum Breaking Force (MBF) rather than solid rod formulas.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: BEAM BENDING & DEPRESSION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Bending of Beams &amp; Midpoint Sag
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Beam Deflection: The Cubic Power of Depth
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider a uniform horizontal beam of length <span className="font-mono text-cyan-300">L</span>, simply supported at both ends on knife-edges, subjected to a concentrated vertical load <span className="font-mono text-cyan-300">W = M g</span> applied at its exact midpoint. Under Euler-Bernoulli beam theory (assuming small slopes and pure elastic bending):
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-3 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            General Euler-Bernoulli Midpoint Depression Formulation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\delta = \\frac{W \\cdot L^3}{48 \\cdot Y \\cdot I_g}')
            }}
          />
          <p className="text-xs text-white/70 font-sans max-w-xl mx-auto">
            Where <span className="font-mono text-cyan-300">I_g</span> is the geometric second moment of area of the beam cross-section about its neutral axis.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left font-sans text-xs">
            <div className="p-3 rounded-xl bg-[#091026] border border-white/5 space-y-1">
              <span className="font-mono font-bold text-emerald-300">Rectangular Cross-Section (b × d):</span>
              <p className="text-white/70">
                With breadth <span className="font-mono">b</span> (horizontal) and depth <span className="font-mono">d</span> (vertical): <span className="font-mono text-cyan-300">I_g = b d³ / 12</span>.
              </p>
              <div
                className="py-1 text-emerald-300 font-mono font-bold"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\delta = \\frac{W L^3}{48 Y (b d^3 / 12)} = \\frac{W L^3}{4 Y b d^3}')
                }}
              />
            </div>
            <div className="p-3 rounded-xl bg-[#091026] border border-white/5 space-y-1">
              <span className="font-mono font-bold text-emerald-300">Circular Rod Cross-Section (Radius r):</span>
              <p className="text-white/70">
                With radius <span className="font-mono">r</span>: <span className="font-mono text-cyan-300">I_g = \\pi r⁴ / 4</span>.
              </p>
              <div
                className="py-1 text-emerald-300 font-mono font-bold"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\delta = \\frac{W L^3}{48 Y (\\pi r^4 / 4)} = \\frac{W L^3}{12 \\pi Y r^4}')
                }}
              />
            </div>
          </div>
        </div>

        {/* Deep vs Broad Beam Insight */}
        <div className="p-4 rounded-xl bg-[#080D20] border border-cyan-500/20 space-y-2 font-sans text-xs">
          <h4 className="font-mono font-bold text-cyan-300">
            The Fundamental Architectural Principle: Why Depth Outweighs Breadth
          </h4>
          <p className="text-white/75 leading-relaxed">
            In the denominator, breadth <span className="font-mono">b</span> appears to the <strong>first power</strong>, whereas depth <span className="font-mono">d</span> appears to the <strong>third power (d³)</strong>!
          </p>
          <ul className="list-disc pl-5 space-y-1 text-white/70">
            <li>Doubling breadth <span className="font-mono">b</span> merely cuts deflection in half (<span className="font-mono">δ → δ/2</span>).</li>
            <li>Doubling depth <span className="font-mono">d</span> reduces deflection by an astonishing factor of eight (<span className="font-mono">δ → δ/8</span>)!</li>
          </ul>
          <p className="text-amber-200/90 font-medium pt-1">
            This is why floor joists, railway bridge spans, and roof rafters are always placed on edge (tall and deep) rather than flat!
          </p>
        </div>
      </section>

      {/* ── SECTION 03: I-BEAM GIRDERS ──────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Mechanics of the I-Section Girder
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Bridge Girders Have an I-Shaped Cross Section
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a deep rectangular beam bends downward under heavy traffic, internal stress is not uniform across its cross-section:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-rose-500/20 space-y-1">
            <span className="font-mono font-bold text-rose-300">Upper Flange</span>
            <p className="text-white/70">Fibers are squeezed together, sustaining maximum compressive stress.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-300">Neutral Axis (Center)</span>
            <p className="text-white/70">Fibers undergo zero change in length, carrying zero bending stress!</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-mono font-bold text-emerald-300">Lower Flange</span>
            <p className="text-white/70">Fibers are stretched apart, sustaining maximum tensile stress.</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#070D1F] border border-cyan-500/20 space-y-2 font-sans text-xs sm:text-sm text-white/80">
          <p className="leading-relaxed">
            Since material near the neutral axis carries almost zero stress, solid rectangular steel beams waste huge amounts of costly, heavy metal. The <strong>I-section girder</strong> concentrates the vast majority of steel into wide, heavy <strong>horizontal flanges</strong> at the top and bottom where bending stresses are maximal, connecting them with a <strong>thin vertical web</strong> that carries vertical shear forces.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs text-cyan-300 pt-1">
            <div>✓ Maximum Second Moment of Area (Ig)</div>
            <div>✓ Minimum Structural Weight &amp; Cost</div>
            <div>✓ Exceptional Resistance to Midpoint Sag</div>
            <div>✓ Wide Flanges Increase Lateral Stiffness</div>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-white/70 space-y-1">
            <span className="font-bold text-amber-300">Structural Safety Qualification: Lateral-Torsional Buckling</span>
            <p>
              While wide flanges significantly increase horizontal moment of inertia (<span className="font-mono">I_y</span>) compared to a thin plate, deep beams loaded in bending remain susceptible to lateral-torsional buckling unless appropriately supported with lateral cross-bracing along the span.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: GEOPHYSICAL MOUNTAIN HEIGHT ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Planetary Geophysics &amp; Mountain Limits
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Mountains on Earth Cannot Exceed ~10 Kilometers
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          One of the most elegant applications of solid mechanics in the NCERT syllabus explains why Mount Everest (~8,849 m) represents near the absolute maximum altitude a mountain can attain on planet Earth:
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1E] border border-cyan-500/20 space-y-3 font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
          <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono">
            <Mountain className="w-4 h-4" />
            <span>Order-of-Magnitude Scaling Derivation</span>
          </div>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              Consider a mountain of height <span className="font-mono text-cyan-300">h</span> and average continental rock density <span className="font-mono text-cyan-300">ρ ≈ 3.0 × 10³ kg/m³</span>. The vertical compressive stress exerted on the base rocks by the weight of the column is:
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\sigma_{\\text{base}} = \\rho \\cdot g \\cdot h')
                }}
              />
            </li>
            <li>
              Because the rocks are surrounded laterally by surrounding earth, the lateral support is non-uniform, inducing substantial shear stress of order <span className="font-mono text-cyan-300">&tau; &approx; &rho;gh</span>.
            </li>
            <li>
              When this shear stress exceeds the elastic limit / shear yield strength of crystalline rock (<span className="font-mono text-cyan-300">&sigma;<sub>y</sub> &approx; 3.0 &times; 10<sup>8</sup> Pa</span>), the base rock plastically shears and flows outward like a viscous paste, causing the mountain to sink until pressure equilibrium is restored.
            </li>
            <li>
              Setting the base stress equal to rock yield strength yields an order-of-magnitude ceiling for mountain height:
              <div
                className="overflow-x-auto py-2 text-emerald-300 font-bold"
                dangerouslySetInnerHTML={{
                  __html: renderMath('h_{\\text{max}} \\approx \\frac{\\sigma_y}{\\rho \\cdot g} = \\frac{3.0 \\times 10^8 \\text{ Pa}}{(3.0 \\times 10^3 \\text{ kg/m}^3) \\cdot (9.8 \\text{ m/s}^2)} \\approx 10{,}200 \\text{ m} \\approx 10 \\text{ km}')
                }}
              />
            </li>
          </ol>
          <div className="p-3 rounded-xl bg-[#070D1F] border border-amber-500/20 text-xs text-amber-300/90 space-y-1">
            <span className="font-bold">Geophysical Realities &amp; Planetary Comparisons:</span>
            <p>
              In real geophysics, maximum mountain height is governed by an interplay between tectonic uplift, Airy isostatic crustal roots (the crust buoyant on denser mantle asthenosphere), geothermal heating at depth, and glacial/weathering erosion. On Mars, where surface gravity is weaker (<span className="font-mono">g_Mars ≈ 3.7 m/s²</span>) and plate tectonics are absent, volcanic mountains reach colossal scales: <strong>Olympus Mons</strong> stands ~22 km high—over twice Everest!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Interactive Simulation Lab
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Crane Hoist Cable &amp; Safety Design Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Act as a structural engineer! Adjust the payload mass, choose between industrial steel grades, and set the cable diameter. Observe the calculated stress, instantaneous Factor of Safety, and live Safe/Warning/Danger status badges!
        </p>

        {/* Embedded Lab */}
        <ElasticMaterialDesignLab />
      </section>

      {/* ── SECTION 06: WORKED EXAMPLES ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 06 • Fully Solved Numerical Demonstrations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Practical Problem-Solving in Elastic Applications
        </h2>

        {/* Example 6.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 6.1
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Crane Cable Sizing for a 10-Metric-Ton Heavy Container
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A harbor gantry crane is rated to lift shipping containers of mass up to <span className="font-mono text-cyan-300">M = 1.0 × 10⁴ kg</span> (10 metric tons). The high-tensile steel cable has a yield strength of <span className="font-mono text-cyan-300">σ_y = 3.0 × 10⁸ Pa</span> (300 MPa). Maritime safety standards require a Factor of Safety of <span className="font-mono text-cyan-300">FoS = 3.0</span>. Taking <span className="font-mono text-cyan-300">g = 9.8 m/s²</span>, determine (a) the maximum allowable working stress, and (b) the minimum safe cable radius <span className="font-mono">r_min</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Maximum Allowable Stress:</strong></div>
              <div className="pl-3 text-cyan-300">
                σ_allowable = σ_y / FoS = (3.0 × 10⁸ Pa) / 3.0 = <span className="text-emerald-300 font-bold">1.0 × 10⁸ Pa (100 MPa)</span>
              </div>
              <div>• <strong>(b) Suspended Load &amp; Minimum Area:</strong></div>
              <div className="pl-3 text-cyan-300">
                F = M · g = 1.0 × 10⁴ × 9.8 = 9.8 × 10⁴ N<br />
                A_min = F / σ_allowable = (9.8 × 10⁴ N) / (1.0 × 10⁸ Pa) = 9.8 × 10⁻⁴ m²
              </div>
              <div>• <strong>Minimum Cable Radius:</strong></div>
              <div className="pl-3 text-cyan-300">
                r_min = √(A_min / π) = √(9.8 × 10⁻⁴ / 3.1416) ≈ √(3.119 × 10⁻⁴)<br />
                r_min ≈ 1.766 × 10⁻² m = <span className="text-emerald-300 font-bold">1.77 cm (diameter ≈ 3.53 cm)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Engineering Practice:</strong> In real cranes, instead of a single 3.5 cm thick solid rod, this required area of 9.8 cm² is provided by a braided wire rope consisting of hundreds of high-strength steel strands wound around an oiled core.
            </p>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 6.2
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Midpoint Sag: Flat Wooden Plank vs Edge-Oriented Joist
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A rectangular timber beam of cross-sectional dimensions <span className="font-mono text-cyan-300">10 cm × 2 cm</span> spans a distance <span className="font-mono text-cyan-300">L = 3.0 m</span>. When laid flat (breadth <span className="font-mono text-cyan-300">b₁ = 10 cm</span>, depth <span className="font-mono text-cyan-300">d₁ = 2 cm</span>), a central load causes a midpoint sag of <span className="font-mono text-cyan-300">δ₁ = 25 mm</span>. Calculate the new midpoint sag <span className="font-mono">δ₂</span> if the exact same beam is turned on edge (breadth <span className="font-mono text-cyan-300">b₂ = 2 cm</span>, depth <span className="font-mono text-cyan-300">d₂ = 10 cm</span>).</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Deflection Proportionality:</strong></div>
              <div className="pl-3 text-cyan-300">
                δ ∝ 1 / (b · d³)
              </div>
              <div>• <strong>Forming the Ratio:</strong></div>
              <div className="pl-3 text-cyan-300">
                δ₂ / δ₁ = (b₁ · d₁³) / (b₂ · d₂³)<br />
                δ₂ / δ₁ = [10 × (2)³] / [2 × (10)³] = [10 × 8] / [2 × 1000] = 80 / 2000 = 1 / 25
              </div>
              <div>• <strong>New Deflection (δ₂):</strong></div>
              <div className="pl-3 text-cyan-300">
                δ₂ = δ₁ / 25 = 25 mm / 25 = <span className="text-emerald-300 font-bold">1.0 mm</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Practical Takeaway:</strong> Turning the beam on edge reduces the sag from 25 mm (a visible 1-inch dip) down to a barely perceptible 1 mm! The stiffness increases by 25 times without adding a single gram of extra wood!
            </p>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 6.3
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Maximum Mountain Height Comparison: Earth vs The Moon
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> Assuming lunar crustal rock has the same density (<span className="font-mono text-cyan-300">ρ = 3.0 × 10³ kg/m³</span>) and shear yield strength (<span className="font-mono text-cyan-300">σ_y = 3.0 × 10⁸ Pa</span>) as terrestrial granite, calculate the maximum possible mountain height on the Moon, where <span className="font-mono text-cyan-300">g_Moon ≈ 1.62 m/s²</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Formula:</strong></div>
              <div className="pl-3 text-cyan-300">
                h_max,Moon = σ_y / (ρ · g_Moon)
              </div>
              <div>• <strong>Calculation:</strong></div>
              <div className="pl-3 text-cyan-300">
                h_max,Moon = (3.0 × 10⁸ Pa) / (3.0 × 10³ kg/m³ × 1.62 m/s²)<br />
                h_max,Moon = (3.0 × 10⁸) / (4860) ≈ <span className="text-emerald-300 font-bold">61,700 m (~61.7 km)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Scientific Context:</strong> Because the Moon's gravity is roughly one-sixth of Earth's, its rocks can support mountains six times taller before plastic shear flow occurs at the base! (In reality, asteroid impacts limit lunar peaks to ~10 km).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: COMMON TRAPS ────────────────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 07 • Common Conceptual Traps
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Neglecting Dynamic Acceleration in Cranes</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              When a crane hoists an upward-accelerating payload with acceleration <span className="font-mono">a</span>, cable tension is <span className="font-mono">T = M(g + a)</span>, not merely <span className="font-mono">Mg</span>. Failing to apply a Factor of Safety means rapid hoisting will snap the cable even if the static load is below the yield strength!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Breadth and Depth in Beam Deflection</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              In <span className="font-mono">δ = WL³ / (4Y b d³)</span>, depth <span className="font-mono">d</span> is ALWAYS the dimension parallel to the plane of bending (the vertical thickness). Breadth <span className="font-mono">b</span> is the horizontal width perpendicular to load. Swapping them leads to an error factor of <span className="font-mono">(d/b)²</span>!
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE / CHAPTER COMPLETION BANNER ──────────────────────────────── */}
      {allModulesCompleted ? (
        <div className="p-6 rounded-3xl bg-gradient-to-br from-cyan-950/40 via-[#0B1028] to-[#060919] border border-cyan-500/40 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold block">
                Chapter 08 Completed
              </span>
              <h3 className="text-lg font-bold text-white font-heading">
                Mastery of Mechanical Properties of Solids Achieved
              </h3>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            You have mastered all six core modules of Chapter 08: Stress &amp; Strain tensors, Hooke's Constitutive Law, the complete Stress–Strain curve landmarks, Young's Modulus &amp; elastic strain energy, the three elastic moduli (K, G, ν) and isotropic interrelations, and engineering applications spanning crane cables, beam sags, and mountain limits!
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-4 py-2 rounded-xl text-xs font-semibold font-mono bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Module</span>
              </button>
            )}

            <button
              onClick={onToggleComplete}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-black shadow-lg shadow-cyan-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Module 06 Complete' : 'Complete Module 06'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
              {isCompleted ? 'Module 06 Marked Complete' : 'End of Lesson • Module 06'}
            </span>
            <h4 className="text-base font-bold text-white font-heading">
              Practical Applications of Elastic Behaviour
            </h4>
            <p className="text-xs text-white/60 font-sans">
              Mark this module complete to update your chapter progress. Complete all 6 modules to finish Chapter 08.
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
          </div>
        </div>
      )}
    </article>
  );
}
