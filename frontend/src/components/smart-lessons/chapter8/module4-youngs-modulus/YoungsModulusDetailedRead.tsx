import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Zap,
  Scale
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { YoungsModulusLab } from './YoungsModulusLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function YoungsModulusDetailedRead({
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
      {/* ── SECTION 01: DEFINITION & ELONGATION FORMULA ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Definition &amp; Elongation Mechanics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Young's Modulus: Longitudinal Resistance
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Named after the British polymath Thomas Young, <strong>Young's Modulus (Y)</strong> quantifies the intrinsic stiffness of a solid material subjected to uniaxial tensile or compressive stress. It is defined as the ratio of longitudinal (tensile or compressive) stress to longitudinal strain within the elastic limit.
        </p>

        {/* Master Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Master Formula for Young's Modulus &amp; Elongation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('Y = \\frac{\\text{Longitudinal Stress}}{\\text{Longitudinal Strain}} = \\frac{F / A}{\\Delta L / L} = \\frac{F \\cdot L}{A \\cdot \\Delta L}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\Delta L = \\frac{F \\cdot L}{A \\cdot Y} = \\frac{4 F \\cdot L}{\\pi d^2 Y}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            Here, <span className="font-mono text-cyan-300">d</span> is the wire diameter, and <span className="font-mono text-cyan-300">A = \pi d^2 / 4</span>. Notice the critical inverse-square dependence: doubling the diameter reduces elongation by a factor of <strong>four</strong> (<span className="font-mono">ΔL ∝ 1/d²</span>).
          </p>
        </div>

        {/* Searle's Apparatus Context */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Scale className="w-4 h-4 text-cyan-400" />
            <span>Experimental Determination: Searle's Apparatus</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            In standard laboratory physics, Young's modulus of a metallic wire is determined using <strong>Searle's apparatus</strong>. Two identical wires (the <em>Reference Wire</em> and the <em>Experimental Wire</em>) are hung side-by-side from the exact same rigid ceiling support. This clever twin-wire design automatically compensates for ambient temperature expansion and support flexing. A spirit level supported between the two wires is tilted when the experimental wire stretches, and a micrometer screw adjusts the level back to horizontal, reading <span className="font-mono text-cyan-300">ΔL</span> with micrometer precision.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: STRAIN ENERGY DERIVATION ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Work Done &amp; Elastic Strain Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation: Energy Stored in a Stretched Wire
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When an external stretching force elongates a wire, it performs work against internal interatomic restoring forces. In the absence of plastic deformation, this mechanical work is conserved and stored completely as <strong>Elastic Potential Energy (U)</strong>.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1E] border border-cyan-500/20 space-y-3 font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
          <div className="flex items-center gap-2 text-cyan-400 font-bold font-mono">
            <Zap className="w-4 h-4" />
            <span>Calculus Derivation of Elastic Potential Energy</span>
          </div>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              At an intermediate extension <span className="font-mono text-cyan-300">x</span> (where <span className="font-mono">0 ≤ x ≤ ΔL</span>), the required restoring force is given by Hooke's law:
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('f(x) = \\left( \\frac{Y A}{L} \\right) x')
                }}
              />
            </li>
            <li>
              The infinitesimal work <span className="font-mono text-cyan-300">dW</span> done in extending the wire by an additional distance <span className="font-mono text-cyan-300">dx</span> is:
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('dW = f(x) \\, dx = \\left( \\frac{Y A}{L} \\right) x \\, dx')
                }}
              />
            </li>
            <li>
              Integrate from zero elongation (<span className="font-mono">x = 0</span>) to full elongation (<span className="font-mono">x = ΔL</span>):
              <div
                className="overflow-x-auto py-1 text-cyan-300"
                dangerouslySetInnerHTML={{
                  __html: renderMath('W = \\int_0^{\\Delta L} \\left( \\frac{Y A}{L} \\right) x \\, dx = \\frac{Y A}{L} \\left[ \\frac{x^2}{2} \\right]_0^{\\Delta L} = \\frac{1}{2} \\left( \\frac{Y A}{L} \\right) (\\Delta L)^2')
                }}
              />
            </li>
            <li>
              Express in terms of the final deforming force <span className="font-mono">F = (YA / L) ΔL</span>:
              <div
                className="overflow-x-auto py-2 text-emerald-300 font-bold"
                dangerouslySetInnerHTML={{
                  __html: renderMath('U = W = \\frac{1}{2} F \\cdot \\Delta L = \\frac{F^2 L}{2 A Y}')
                }}
              />
            </li>
          </ol>
        </div>

        {/* Energy Density Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Elastic Strain Energy Density (Energy per Unit Volume)
          </span>
          <p className="text-xs text-white/75 font-sans leading-relaxed">
            Dividing total stored strain energy <span className="font-mono text-cyan-300">U</span> by the total volume of the wire (<span className="font-mono text-cyan-300">V = A · L</span>):
          </p>
          <div
            className="overflow-x-auto py-1 text-center text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('u = \\frac{U}{V} = \\frac{\\frac{1}{2} F \\cdot \\Delta L}{A \\cdot L} = \\frac{1}{2} \\left(\\frac{F}{A}\\right) \\left(\\frac{\\Delta L}{L}\\right) = \\frac{1}{2} \\sigma \\cdot \\epsilon')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-center text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('u = \\frac{1}{2} Y \\cdot \\epsilon^2 = \\frac{\\sigma^2}{2 Y}')
            }}
          />
          <p className="text-xs text-white/60 font-sans text-center">
            Geometric Meaning: The strain energy density is precisely equal to the <strong>area under the stress-strain curve</strong> up to strain <span className="font-mono">ε</span>.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Interactive Simulation Lab
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Young's Modulus &amp; Strain Energy Rig
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Select between Structural Steel, Annealed Copper, Aircraft Aluminium, and Pyrex Glass. Alter the applied suspended load, wire length, and wire diameter. Verify the quadratic inverse scaling of elongation with diameter, and inspect the real-time calculated stored strain energy <span className="font-mono text-cyan-300">U = ½ F ΔL</span>!
        </p>

        {/* Embedded Lab */}
        <YoungsModulusLab />
      </section>

      {/* ── SECTION 04: WORKED EXAMPLES ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Fully Solved Numerical Demonstrations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mastering Quantitative Wire Elongation &amp; Energy
        </h2>

        {/* Example 4.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 4.1
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Extension of a Vertical Steel Wire Carrying a Heavy Suspended Mass
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A structural steel wire of length <span className="font-mono text-cyan-300">L = 2.0 m</span> and radius <span className="font-mono text-cyan-300">r = 1.0 mm</span> is clamped to a ceiling. A mass <span className="font-mono text-cyan-300">M = 10.0 kg</span> is attached to its lower end. Taking <span className="font-mono text-cyan-300">g = 9.8 m/s²</span> and <span className="font-mono text-cyan-300">Y = 2.0 × 10¹¹ Pa</span>, compute (a) the stress, (b) the elongation <span className="font-mono">ΔL</span>, and (c) the strain energy stored in the wire.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Tensile Load &amp; Area:</strong></div>
              <div className="pl-3 text-cyan-300">
                F = M · g = 10.0 × 9.8 = 98.0 N<br />
                A = π r² = π (1.0 × 10⁻³ m)² = 3.1416 × 10⁻⁶ m²
              </div>
              <div>• <strong>(a) Tensile Stress:</strong></div>
              <div className="pl-3 text-cyan-300">
                σ = F / A = 98.0 / (3.1416 × 10⁻⁶) = <span className="text-emerald-300 font-bold">3.12 × 10⁷ Pa (31.2 MPa)</span>
              </div>
              <div>• <strong>(b) Elongation (ΔL):</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔL = (F · L) / (A · Y) = (98.0 × 2.0) / (3.1416 × 10⁻⁶ × 2.0 × 10¹¹)<br />
                ΔL = 196.0 / (6.2832 × 10⁵) ≈ <span className="text-emerald-300 font-bold">3.12 × 10⁻⁴ m = 0.312 mm</span>
              </div>
              <div>• <strong>(c) Stored Elastic Strain Energy (U):</strong></div>
              <div className="pl-3 text-cyan-300">
                U = (1/2) · F · ΔL = 0.5 × 98.0 × (3.12 × 10⁻⁴) ≈ <span className="text-emerald-300 font-bold">1.53 × 10⁻² J (15.3 mJ)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Check:</strong> Stress of 31.2 MPa is roughly one-tenth of steel's yield point (~300 MPa), ensuring pure linear elastic Hookean response with negligible risk of permanent creep.
            </p>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 4.2
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Thermal Contraction &amp; Thermal Stress in a Constrained Rod
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A steel railway rail of cross-sectional area <span className="font-mono text-cyan-300">A = 50 cm²</span> is clamped rigidly between two immovable concrete abutments at <span className="font-mono text-cyan-300">T₁ = 20°C</span>. In summer, the temperature rises to <span className="font-mono text-cyan-300">T₂ = 45°C</span> (<span className="font-mono">ΔT = 25°C</span>). Given linear expansion coefficient <span className="font-mono text-cyan-300">α = 1.2 × 10⁻⁵ /°C</span> and <span className="font-mono text-cyan-300">Y = 2.0 × 10¹¹ Pa</span>, calculate (a) the compressive thermal stress, and (b) the enormous thermal thrust force exerted against the abutments.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Thermal Strain Prevented:</strong></div>
              <div className="pl-3 text-cyan-300">
                ε_thermal = ΔL_free / L = α · ΔT = (1.2 × 10⁻⁵) × 25 = 3.0 × 10⁻⁴
              </div>
              <div>• <strong>(a) Compressive Thermal Stress:</strong></div>
              <div className="pl-3 text-cyan-300">
                σ_thermal = Y · ε_thermal = Y · α · ΔT<br />
                σ_thermal = (2.0 × 10¹¹ Pa) × (3.0 × 10⁻⁴) = <span className="text-emerald-300 font-bold">6.0 × 10⁷ Pa (60 MPa)</span>
              </div>
              <div>• <strong>(b) Thermal Force Exerted on Abutments:</strong></div>
              <div className="pl-3 text-cyan-300">
                A = 50 cm² = 50 × 10⁻⁴ m² = 5.0 × 10⁻³ m²<br />
                F = σ_thermal · A = (6.0 × 10⁷ Pa) × (5.0 × 10⁻³ m²) = <span className="text-emerald-300 font-bold">3.0 × 10⁵ N (300 kN)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Why Expansion Gaps Exist:</strong> 300 kN is equivalent to supporting a 30-ton locomotive! Without expansion gaps or continuous pre-stressing, this massive compressive load causes dramatic lateral rail track buckling ("sun kinks").
            </p>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 4.3
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Work Done by Gravity vs Elastic Strain Energy Stored
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A mass <span className="font-mono text-cyan-300">M</span> is suspended gently from a wire, causing it to extend by <span className="font-mono text-cyan-300">ΔL</span> in static equilibrium. Show that the loss in gravitational potential energy of the mass is <em>twice</em> the elastic strain energy stored in the wire, and explain what happens to the remaining energy.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Loss of Gravitational Potential Energy:</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔU_grav = M · g · ΔL
              </div>
              <div>• <strong>Elastic Strain Energy Stored in the Wire:</strong></div>
              <div className="pl-3 text-cyan-300">
                U_wire = (1/2) · F · ΔL = (1/2) · (M g) · ΔL = 0.5 · ΔU_grav
              </div>
              <div>• <strong>Energy Discrepancy Accounting:</strong></div>
              <div className="pl-3 text-emerald-300 font-bold">
                ΔU_grav - U_wire = M g ΔL - 0.5 M g ΔL = 0.5 M g ΔL
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Explanation:</strong> While stretching, the mass accelerates downward, converting that remaining <span className="font-mono">0.5 Mg ΔL</span> into kinetic energy. The mass oscillates about the equilibrium point until internal friction (viscoelastic damping) dissipates exactly <span className="font-mono">0.5 Mg ΔL</span> as internal thermal heat in the wire.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: COMMON TRAPS ────────────────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Common Conceptual Traps
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: The "½ Factor" Omission in Strain Energy</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Students frequently write <span className="font-mono">U = F · ΔL</span>, forgetting that the restoring force increases linearly from 0 to F as the wire extends. The average force during stretching is <span className="font-mono">(0 + F)/2 = F/2</span>, making the true stored energy <span className="font-mono">U = ½ F ΔL</span>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Ignoring Self-Weight in Long Hanging Wires</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              When a heavy cable hangs under its own weight <span className="font-mono">W = mg</span> (without an external bottom load), the tension varies linearly from 0 at the bottom to W at the top clamp. The total elongation due to self-weight is <span className="font-mono">ΔL = (W L) / (2AY) = (ρ g L²) / (2Y)</span>, which is exactly <em>half</em> the elongation produced if the full weight W were concentrated at the lower tip!
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION BANNER ───────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
            {isCompleted ? 'Module 04 Marked Complete' : 'End of Lesson • Module 04'}
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Next Up: Bulk Modulus, Shear Modulus &amp; Poisson's Ratio
          </h4>
          <p className="text-xs text-white/60 font-sans">
            Proceed to Module 05 to master volumetric compression, rigidity modulus, lateral strain, and isotropic relations.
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
