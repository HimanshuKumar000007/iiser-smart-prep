import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Scale,
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { HookesLawLab } from './HookesLawLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function HookesLawDetailedRead({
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
      return `<code class="font-mono text-cyan-300">${latex}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: HISTORICAL & ATOMIC ORIGIN ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Origin &amp; Physical Formulation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Hooke's Law: The Fundamental Constitutive Relation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1676, English natural philosopher Robert Hooke published his discovery as an anagram (<em>ceiiinosssttuv</em>), which he later revealed in 1678 as the Latin aphorism: <strong>"Ut tensio, sic vis"</strong> (&ldquo;As the extension, so the force&rdquo;). In modern continuum mechanics, Hooke's law is the governing constitutive relationship stating that for sufficiently small deformations, mechanical stress developed within a material is directly proportional to the strain produced.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span>Microscopic Basis: Taylor Expansion of Interatomic Potential</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            Consider two neighboring atoms with potential energy <span className="font-mono text-cyan-300">U(r)</span>. Near equilibrium separation <span className="font-mono text-cyan-300">r₀</span>, the first derivative vanishes: <span className="font-mono text-cyan-300">dU/dr |_(r₀) = 0</span>. Expanding <span className="font-mono text-cyan-300">U(r)</span> in a Taylor series about <span className="font-mono text-cyan-300">r₀</span>:
          </p>
          <div
            className="overflow-x-auto py-2 text-center text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('U(r) \\approx U(r_0) + \\frac{1}{2} k_a (r - r_0)^2 + \\mathcal{O}((r-r_0)^3)')
            }}
          />
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            The interatomic restoring force is the negative gradient: <span className="font-mono text-cyan-300">F_r = -dU/dr = -k_a (r - r_0) = -k_a \\Delta r</span>. Because the potential energy curve is parabolic near its minimum, every solid crystalline bond naturally behaves like an ideal microscopic spring for small displacements!
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL STATEMENT ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Modern Continuum Mechanics Statement
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Constitutive Form &amp; Modulus of Elasticity
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Within the elastic proportional limit of a material, mechanical stress is directly proportional to strain:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Hooke's Law (Continuum Form)
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\sigma \\propto \\epsilon \\implies \\sigma = E \\cdot \\epsilon')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-white/90 text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('E = \\frac{\\text{Stress}}{\\text{Strain}}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            The constant of proportionality <span className="font-mono text-cyan-300">E</span> is the <strong>Modulus of Elasticity</strong> of the material. Since strain is dimensionless, the modulus of elasticity has the exact same dimensions and SI units as stress: <span className="font-mono text-cyan-300">N/m²</span> or <span className="font-mono text-cyan-300">Pa</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-300 font-mono">
              Proportional Limit (Point A)
            </h4>
            <p className="text-xs text-white/75 font-sans leading-relaxed">
              Hooke's law is valid <strong>strictly up to the proportional limit</strong>. Along this linear segment, the stress-strain curve is an exact straight line passing through the origin. The slope of this line equals the modulus of elasticity.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-300 font-mono">
              Elastic Limit vs Proportional Limit
            </h4>
            <p className="text-xs text-white/75 font-sans leading-relaxed">
              Between the proportional limit and the elastic limit (yield point), the material remains elastic (it completely recovers its original dimensions upon unloading), but <em>stress is no longer strictly linear with strain</em>. Hooke's law does not apply in this curved sub-regime!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: WIRE STIFFNESS DERIVATION ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Axial Stiffness of a Wire
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation: Connecting Continuum Modulus to Spring Constant
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider an elastic wire of uniform cross-sectional area <span className="font-mono text-cyan-300">A</span>, original length <span className="font-mono text-cyan-300">L</span>, and Young's modulus <span className="font-mono text-cyan-300">Y</span>. When stretched by tensile force <span className="font-mono text-cyan-300">F</span>, producing elongation <span className="font-mono text-cyan-300">ΔL</span>:
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1E] border border-cyan-500/20 space-y-3 font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
          <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono">
            <Scale className="w-4 h-4" />
            <span>Step-by-Step Mathematical Derivation</span>
          </div>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              Apply the definitions of normal stress and longitudinal strain:
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\sigma = \\frac{F}{A}, \\quad \\epsilon = \\frac{\\Delta L}{L}')
                }}
              />
            </li>
            <li>
              Substitute into Hooke's law (<span className="font-mono">σ = Y ε</span>):
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('\\frac{F}{A} = Y \\cdot \\left(\\frac{\\Delta L}{L}\\right)')
                }}
              />
            </li>
            <li>
              Rearrange to isolate the deforming force <span className="font-mono">F</span>:
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('F = \\left( \\frac{Y A}{L} \\right) \\Delta L')
                }}
              />
            </li>
            <li>
              Compare directly with Hooke's scalar spring law, <span className="font-mono">F = k ΔL</span>:
              <div
                className="overflow-x-auto py-2 text-emerald-300 font-bold"
                dangerouslySetInnerHTML={{
                  __html: renderMath('k = \\frac{Y A}{L}')
                }}
              />
            </li>
          </ol>
          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-200">
            <strong>Key Insight for IAT:</strong> Young's modulus <span className="font-mono">Y</span> is an <em>intrinsic material property</em> (independent of wire length or thickness). In contrast, the spring stiffness <span className="font-mono">k</span> is an <em>extrinsic structural property</em> that scales directly with cross-sectional area (<span className="font-mono">k ∝ A ∝ d²</span>) and inversely with original length (<span className="font-mono">k ∝ 1/L</span>).
          </div>
        </div>

        {/* Series & Parallel Combinations Table */}
        <div className="space-y-2 pt-2">
          <h4 className="text-sm font-bold text-white font-mono flex items-center gap-2">
            <span>Combination of Elastic Wires &amp; Rods</span>
          </h4>
          <div className="w-full overflow-x-auto rounded-xl border border-white/10 bg-[#060919]">
            <table className="w-full text-left text-xs font-sans min-w-[500px]">
              <thead className="bg-[#0B1028] text-white/90 border-b border-white/10 font-mono">
                <tr>
                  <th className="p-3">Configuration</th>
                  <th className="p-3">Force &amp; Extension Condition</th>
                  <th className="p-3">Equivalent Stiffness (k_eq)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/70">
                <tr>
                  <td className="p-3 font-semibold text-cyan-300 font-mono">Series Connection (End-to-End)</td>
                  <td className="p-3">Same tension <span className="font-mono">F₁ = F₂ = F</span>, extensions add <span className="font-mono">ΔL_total = ΔL₁ + ΔL₂</span></td>
                  <td className="p-3 font-mono text-emerald-300">1 / k_eq = 1 / k₁ + 1 / k₂</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-cyan-300 font-mono">Parallel Connection (Side-by-Side)</td>
                  <td className="p-3">Same extension <span className="font-mono">ΔL₁ = ΔL₂ = ΔL</span>, forces add <span className="font-mono">F_total = F₁ + F₂</span></td>
                  <td className="p-3 font-mono text-emerald-300">k_eq = k₁ + k₂</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Interactive Simulation Lab
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Hooke's Law &amp; Axial Stiffness Visualizer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Adjust the applied load, original wire length, and wire diameter. Observe the real-time elongation of the spring/wire lattice, the calculated effective axial stiffness <span className="font-mono text-cyan-300">k = YA/L</span>, and watch the dynamic operating point move along the linear stress-strain trajectory up to the proportional limit.
        </p>

        {/* Embedded Lab */}
        <HookesLawLab />
      </section>

      {/* ── SECTION 05: WORKED EXAMPLES ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Fully Solved Numerical Demonstrations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Hooke's Law Problem-Solving
        </h2>

        {/* Example 2.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 2.1
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Axial Spring Constant and Tensile Stress in a Steel Guitar String
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A high-E steel guitar string has an active length <span className="font-mono text-cyan-300">L = 0.65 m</span>, a diameter <span className="font-mono text-cyan-300">d = 0.25 mm</span>, and Young's modulus <span className="font-mono text-cyan-300">Y = 2.0 × 10¹¹ Pa</span>. When tuned to pitch, it sustains a tensile tension of <span className="font-mono text-cyan-300">F = 75 N</span>. Calculate (a) the effective axial spring constant <span className="font-mono">k</span> of the string, (b) its elastic elongation <span className="font-mono">ΔL</span>, and (c) the actual tensile stress developed.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Cross-Sectional Area (A):</strong></div>
              <div className="pl-3 text-cyan-300">
                r = d / 2 = 0.125 mm = 1.25 × 10⁻⁴ m<br />
                A = π r² = π (1.25 × 10⁻⁴)² ≈ 4.909 × 10⁻⁸ m²
              </div>
              <div>• <strong>(a) Axial Spring Constant:</strong></div>
              <div className="pl-3 text-cyan-300">
                k = (Y · A) / L = (2.0 × 10¹¹ × 4.909 × 10⁻⁸) / 0.65<br />
                k = 9818 / 0.65 ≈ <span className="text-emerald-300 font-bold">1.51 × 10⁴ N/m</span>
              </div>
              <div>• <strong>(b) Elastic Elongation:</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL = F / k = 75 N / (1.5104 × 10⁴ N/m) ≈ 4.966 × 10⁻³ m = <span className="text-emerald-300 font-bold">4.97 mm</span>
              </div>
              <div>• <strong>(c) Working Tensile Stress:</strong></div>
              <div className="pl-3 text-cyan-300">
                σ = F / A = 75 N / (4.909 × 10⁻⁸ m²) ≈ <span className="text-emerald-300 font-bold">1.528 × 10⁹ Pa = 1,528 MPa</span>
              </div>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              <strong>Physical Verification &amp; Metallurgy Insight:</strong> The tensile stress developed is an intense <span className="font-mono text-amber-300 font-bold">1,528 MPa</span>. Standard structural carbon steel (yield strength ~250–350 MPa) would catastrophically rupture under this load. In physical reality, guitar strings are drawn from cold-worked, high-carbon music spring wire (ASTM A228 piano wire), whose cold-drawing microstructural grain alignment elevates the yield strength above 1,800–2,000 MPa (with tensile strength &gt; 2,400 MPa). This enables the wire to operate safely within the linear Hookean elastic regime without plastic necking or snapping.
            </p>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 2.2
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Geometric Scaling: Comparing Extensions of Two Distinct Wires
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> Two wires A and B are made of the exact same metallic alloy. Wire A has length <span className="font-mono text-cyan-300">L</span> and radius <span className="font-mono text-cyan-300">r</span>. Wire B has length <span className="font-mono text-cyan-300">2L</span> and radius <span className="font-mono text-cyan-300">2r</span>. Both wires are subjected to identical stretching forces <span className="font-mono text-cyan-300">F</span>. Determine the ratio of their extensions <span className="font-mono text-cyan-300">ΔL_A / ΔL_B</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>General Formula for Elongation:</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL = (F · L) / (A · Y) = (F · L) / (π r² Y) ∝ L / r²
              </div>
              <div>• <strong>Forming the Ratio:</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL_A / ΔL_B = (L_A / L_B) · (r_B / r_A)²
              </div>
              <div>• <strong>Substitute Given Dimensions:</strong></div>
              <div className="pl-3 text-cyan-300">
                L_A / L_B = L / (2L) = 1/2<br />
                r_B / r_A = (2r) / r = 2  ⟹ (r_B / r_A)² = 2² = 4<br />
                ΔL_A / ΔL_B = (1/2) × 4 = <span className="text-emerald-300 font-bold">2 : 1</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Insight:</strong> Doubling the length doubles extension (<span className="font-mono">×2</span>), but doubling the radius quadruples the cross-sectional area, reducing extension to one-fourth (<span className="font-mono">×1/4</span>). The net effect is <span className="font-mono">2 × (1/4) = 1/2</span>, meaning Wire B extends only half as much as Wire A. Thus <span className="font-mono">ΔL_A / ΔL_B = 2</span>.
            </p>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 2.3
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Composite Wire in Series: Combined Extension and Equivalent Stiffness
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A composite rod consists of a steel section (<span className="font-mono text-cyan-300">L₁ = 1.5 m, A₁ = 2.0 × 10⁻⁵ m², Y₁ = 2.0 × 10¹¹ Pa</span>) welded end-to-end to a brass section (<span className="font-mono text-cyan-300">L₂ = 1.0 m, A₂ = 1.0 × 10⁻⁵ m², Y₂ = 1.0 × 10¹¹ Pa</span>). A tensile load <span className="font-mono text-cyan-300">F = 4000 N</span> is suspended from the bottom. Find the total elongation of the composite rod.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Steel Section Elongation (ΔL₁):</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL₁ = (F · L₁) / (A₁ · Y₁)<br />
                ΔL₁ = (4000 × 1.5) / (2.0 × 10⁻⁵ × 2.0 × 10¹¹)<br />
                ΔL₁ = 6000 / (4.0 × 10⁶) = 1.5 × 10⁻³ m = 1.50 mm
              </div>
              <div>• <strong>Brass Section Elongation (ΔL₂):</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL₂ = (F · L₂) / (A₂ · Y₂)<br />
                ΔL₂ = (4000 × 1.0) / (1.0 × 10⁻⁵ × 1.0 × 10¹¹)<br />
                ΔL₂ = 4000 / (1.0 × 10⁶) = 4.0 × 10⁻³ m = 4.00 mm
              </div>
              <div>• <strong>Total Elongation:</strong></div>
              <div className="pl-3 text-emerald-300 font-bold">
                ΔL_total = ΔL₁ + ΔL₂ = 1.50 mm + 4.00 mm = 5.50 mm (5.5 × 10⁻³ m)
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Equivalent Spring Constant:</strong> k_eq = F / ΔL_total = 4000 / 0.0055 ≈ 7.27 × 10⁵ N/m. Notice that the brass section is much more compliant (extends 4 mm vs 1.5 mm), dominating the total flexibility of the system.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: COMMON TRAPS ────────────────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 06 • Common Conceptual Traps
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Extrapolating Hooke's Law to the Elastic Limit</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Many students erroneously assume Hooke's law holds across the entire elastic regime. <em>It does not.</em> Hooke's law strictly applies only up to the <strong>proportional limit (Point A)</strong>. Between Point A and the elastic limit (Point B), the material is still elastic, but the curve is non-linear.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Modulus (Y) with Spring Constant (k)</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              If a wire is cut in half, its Young's modulus <span className="font-mono">Y</span> does NOT change because <span className="font-mono">Y</span> is an intensive property of the metal. However, its spring constant <span className="font-mono">k = YA/L</span> doubles because length <span className="font-mono">L</span> is halved!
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
            Next Up: The Complete Stress–Strain Curve &amp; Material Regimes
          </h4>
          <p className="text-xs text-white/60 font-sans">
            {isCompleted
              ? 'Progress saved. Proceed to Module 03 to analyze yield points, plastic flow, permanent set, ultimate tensile strength, and fracture.'
              : 'Click "Mark Complete" to save your progress, then proceed to Module 03.'}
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
