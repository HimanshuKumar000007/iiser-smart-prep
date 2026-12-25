import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { StressStrainLab } from './StressStrainLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function StressStrainDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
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
      {/* ── SECTION 01: PHYSICAL INTUITION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Physical Intuition &amp; Motivation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Do Solid Objects Deform?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In introductory Newtonian mechanics, bodies are frequently idealized as perfectly rigid objects that accelerate without changing shape. In physical reality, no material is infinitely rigid. When you stretch a rubber band, compress a concrete pillar, hang a crane payload from a steel wire, or twist a drive shaft, the constituent atoms and molecules are displaced from their equilibrium positions in the crystalline or polymeric lattice.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span>Atomic Origin of Elastic Restoring Forces</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            In a solid lattice at equilibrium separation <span className="font-mono text-cyan-300">r₀</span>, the net interatomic force is zero. If external forces pull atoms farther apart (<span className="font-mono">r &gt; r₀</span>), attractive electrostatic forces pull them back. If external forces push atoms closer (<span className="font-mono">r &lt; r₀</span>), powerful electron-cloud overlap repulsion pushes them apart. This internal resistance per unit area gives birth to mechanical stress.
          </p>
          <div className="flex items-center gap-2 text-xs text-amber-300/90 font-sans pt-1">
            <span className="font-bold">Crucial Distinction:</span>
            <span>A solid can deform without its center of mass accelerating (e.g. pulling both ends of a wire equally). Deformation measures internal relative displacement, not rigid-body motion.</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MECHANICAL STRESS ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Core Definitions &amp; Stress Formulation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mechanical Stress: Internal Force Intensity
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When an external deforming force is applied to a body, internal restoring forces arise across every internal section. Mechanical stress is formally defined as the <strong>restoring force per unit cross-sectional area</strong> developed inside the material.
        </p>

        {/* Master Stress Equation */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Average Normal Stress Formula
          </span>
          <div
            className="text-white text-lg sm:text-xl py-1 overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: renderMath('\\sigma = \\frac{F_\\perp}{A}', true) }}
          />
          <p className="text-xs text-white/60 font-sans">
            Where <span className="font-mono text-white">F_⊥</span> is the internal restoring force perpendicular to cross-section <span className="font-mono text-white">A</span>.
          </p>
        </div>

        {/* Units & Dimensions Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
            <span className="text-white/40 block">SI Unit of Stress:</span>
            <span className="text-emerald-400 font-bold text-sm">1 Pascal (Pa) = 1 N/m²</span>
            <p className="text-[11px] text-white/60 font-sans">Engineering stresses are usually expressed in megapascals: 1 MPa = 10⁶ Pa = 1 N/mm².</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080D20] border border-white/5 space-y-1">
            <span className="text-white/40 block">Dimensional Formula:</span>
            <span className="text-cyan-400 font-bold text-sm">[M L⁻¹ T⁻²]</span>
            <p className="text-[11px] text-white/60 font-sans">Identical dimensions to pressure and energy density (J/m³), though physically distinct.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CLASSIFICATION OF STRESS ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • The Three Mechanical Stress Classifications
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Tensile, Compressive, and Shear Stresses
        </h2>

        <div className="space-y-1.5">
          <div className="sm:hidden text-[11px] text-amber-300/70 flex items-center gap-1.5 font-mono">
            <span>← Scroll table horizontally →</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080D1D] shadow-xl">
            <table className="w-full min-w-[540px] text-left text-[13px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                  <th className="py-3 px-4">Stress Type</th>
                  <th className="py-3 px-3 font-mono text-cyan-300">Force Orientation</th>
                  <th className="py-3 px-3 font-mono text-emerald-300">Geometric Result</th>
                  <th className="py-3 px-4">Standard Physical Example</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/85 font-sans">
                <tr>
                  <td className="py-3 px-4 font-bold text-white">Tensile Stress</td>
                  <td className="py-3 px-3 font-mono text-cyan-300">Normal pulling outwards (⊥)</td>
                  <td className="py-3 px-3 text-emerald-300 font-mono">Length increases (ΔL &gt; 0)</td>
                  <td className="py-3 px-4 text-white/70">Crane suspension cable lifting cargo</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-white">Compressive Stress</td>
                  <td className="py-3 px-3 font-mono text-cyan-300">Normal pushing inwards (⊥)</td>
                  <td className="py-3 px-3 text-emerald-300 font-mono">Length shortens (ΔL &lt; 0)</td>
                  <td className="py-3 px-4 text-white/70">Concrete pillar supporting a bridge deck</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-white">Shear (Tangential) Stress</td>
                  <td className="py-3 px-3 font-mono text-cyan-300">Tangential to face (∥)</td>
                  <td className="py-3 px-3 text-emerald-300 font-mono">Shape distorts, volume constant</td>
                  <td className="py-3 px-4 text-white/70">Bolts in lap joints under lateral cutting forces</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: MECHANICAL STRAIN ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Quantitative Deformation: Strain Tensors
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Mechanical Strain: The Dimensionless Measure of Deformation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Strain is the fractional ratio of change in dimensions to original dimensions. Because it divides a length by a length (or a volume by a volume), <strong>strain is completely dimensionless</strong> ([M⁰ L⁰ T⁰]) and has no physical units.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#080D20] border border-white/5 space-y-2">
            <span className="font-bold text-cyan-300 block font-heading">Longitudinal Strain (ε)</span>
            <div
              className="py-1 text-center font-mono text-white text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('\\varepsilon = \\frac{\\Delta L}{L_0}', false) }}
            />
            <p className="text-white/70 font-sans text-[11.5px] leading-relaxed">
              Ratio of axial elongation or contraction to undeformed length. Tensile elongation is positive; compressive shortening is negative.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-white/5 space-y-2">
            <span className="font-bold text-emerald-300 block font-heading">Volumetric Strain (ε_v)</span>
            <div
              className="py-1 text-center font-mono text-white text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('\\varepsilon_v = \\frac{\\Delta V}{V_0}', false) }}
            />
            <p className="text-white/70 font-sans text-[11.5px] leading-relaxed">
              Fractional change in volume under uniform hydrostatic pressure. For hydrostatic compression, ΔV is negative, making ε_v negative.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-white/5 space-y-2">
            <span className="font-bold text-amber-300 block font-heading">Shear Strain (γ)</span>
            <div
              className="py-1 text-center font-mono text-white text-sm"
              dangerouslySetInnerHTML={{ __html: renderMath('\\gamma = \\tan\\phi \\approx \\phi = \\frac{x}{h}', false) }}
            />
            <p className="text-white/70 font-sans text-[11.5px] leading-relaxed">
              Angular tilt φ (in radians) of lines initially perpendicular. Ratio of lateral top displacement x to perpendicular height h.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LABORATORY ─────────────────────────────── */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 05 • Interactive Physics Demonstration
          </span>
        </div>
        <StressStrainLab />
      </section>

      {/* ── SECTION 06: FULLY SOLVED INSTRUCTIONAL EXAMPLES ────────────────── */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 06 • Fully Solved Teaching Examples
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Step-by-Step Numerical Demonstrations
        </h2>

        {/* Example 1.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 1.1
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Calculating Tensile Stress in a Suspended Wire
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Physical Scenario:</strong> A structural steel wire with circular radius <span className="font-mono text-cyan-300">r = 1.0 mm</span> supports a hanging mass of <span className="font-mono text-cyan-300">50 kg</span>. Calculate the tensile stress developed in the wire (take g = 9.8 m/s²).</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1 font-mono text-xs">
              <div>• <strong>Force:</strong> F = mg = 50 kg × 9.8 m/s² = 490 N.</div>
              <div>• <strong>Cross-Sectional Area:</strong> A = π r² = π (1.0 × 10⁻³ m)² = π × 10⁻⁶ m² ≈ 3.1416 × 10⁻⁶ m².</div>
              <div>• <strong>Tensile Stress Formula:</strong> σ = F / A = 490 N / (3.1416 × 10⁻⁶ m²) = 1.560 × 10⁸ Pa.</div>
              <div>• <strong>Result in Engineering Units:</strong> <span className="text-emerald-300 font-bold">σ = 156.0 MPa</span>.</div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Interpretation:</strong> The wire sustains a nominal tensile stress of 156.0 MPa. In engineering design, whether 156 MPa is acceptable depends strictly on the certified material yield strength and an applicable design Factor of Safety. For example, if a structural steel grade has yield strength <span className="font-mono text-cyan-300">&sigma;<sub>y</sub> &approx; 250 MPa</span>, a working stress of 156 MPa represents &approx; 62% of yield, which does not provide an adequate safety margin for critical lifting operations where safety factors of 3 to 5 are mandatory.
            </p>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 1.2
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Longitudinal Strain and Percentage Elongation
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Physical Scenario:</strong> A metal wire of original length <span className="font-mono text-cyan-300">L₀ = 4.0 m</span> stretches by <span className="font-mono text-cyan-300">ΔL = 2.4 mm</span> under a tensile load. Compute the longitudinal strain and the percentage elongation.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1 font-mono text-xs">
              <div>• <strong>Conversion:</strong> ΔL = 2.4 mm = 2.4 × 10⁻³ m.</div>
              <div>• <strong>Longitudinal Strain:</strong> ε = ΔL / L₀ = (2.4 × 10⁻³ m) / (4.0 m) = 6.0 × 10⁻⁴ (dimensionless).</div>
              <div>• <strong>Percentage Elongation:</strong> % strain = ε × 100% = 6.0 × 10⁻⁴ × 100 = <span className="text-emerald-300 font-bold">0.060%</span>.</div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Interpretation:</strong> Even though 2.4 mm is easily visible to the eye, the strain is small (0.06%), which is well within the linear elastic validity regime for crystalline metals.
            </p>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 1.3
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Shear Strain of an Anchored Rubber Block
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Physical Scenario:</strong> A vibration-damping rubber mounting pad has a thickness (height) of <span className="font-mono text-cyan-300">h = 5.0 cm</span>. A horizontal machinery force displaces the upper face laterally by <span className="font-mono text-cyan-300">x = 2.5 mm</span> while the bottom face is rigidly cemented to the floor. Determine the shear strain.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1 font-mono text-xs">
              <div>• <strong>Consistent Units:</strong> h = 5.0 cm = 50 mm, x = 2.5 mm.</div>
              <div>• <strong>Shear Strain Equation:</strong> γ = tan φ ≈ x / h = 2.5 mm / 50 mm = <span className="text-emerald-300 font-bold">0.050 rad</span>.</div>
              <div>• <strong>Angle in Degrees:</strong> φ = 0.050 × (180° / π) ≈ 2.86°.</div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Interpretation:</strong> The small angle approximation tan φ ≈ φ is accurate to four decimal places for φ ≈ 2.86° (tan 0.050 = 0.05004), demonstrating why x/h is universally employed for shear strain in engineering physics.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: CONCEPTUAL MISCONCEPTIONS ───────────────────────────── */}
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
              <span>Trap 1: Confusing Force with Stress</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              A force of 1000 N applied to a thick pillar generates negligible stress, whereas the same 1000 N applied to a fine sewing needle produces catastrophic stress that snaps the metal. <em>Materials fail due to stress, not total force alone.</em>
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Assuming Elongation Equals Strain</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              An extension of 5 mm in a 10 cm wire is massive strain (5%), likely causing plastic yield. The same 5 mm extension in a 100 m suspension cable is minuscule strain (0.005%). <em>Always normalize elongation by original length L₀.</em>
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
            Next Up: Hooke's Law &amp; Linear Elastic Response
          </h4>
          <p className="text-xs text-white/60 font-sans">
            {isCompleted
              ? 'Progress saved. Proceed to Module 02 to discover the constitutive proportionality between stress and strain and effective wire stiffness.'
              : 'Click "Mark Complete" to save your progress, then proceed to Module 02.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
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
