import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Activity,
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { StressStrainCurveLab } from './StressStrainCurveLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function StressStrainCurveDetailedRead({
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
      {/* ── SECTION 01: EXPERIMENTAL TENSILE TESTING ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Experimental Tensile Testing
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Anatomy of a Stress–Strain Relationship
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          To experimentally characterize the complete mechanical behaviour of a solid material from initial loading to final catastrophic failure, a standard standardized cylindrical or dog-bone specimen is clamped inside a <strong>Universal Testing Machine (UTM)</strong>. As hydraulic or electromechanical crossheads pull the ends apart at a controlled strain rate, high-precision load cells and electronic extensometers continuously record applied tensile force and instantaneous gauge elongation.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/20 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span>Engineering Stress vs. True Stress</span>
          </div>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            In standard engineering practice (and the NCERT syllabus), stress is defined using original, undeformed cross-sectional area <span className="font-mono text-cyan-300">A₀</span>:
          </p>
          <div
            className="overflow-x-auto py-1 text-center text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\sigma_{\\text{eng}} = \\frac{F}{A_0}, \\quad \\epsilon_{\\text{eng}} = \\frac{\\Delta L}{L_0}')
            }}
          />
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
            In contrast, <strong>True Stress</strong> evaluates force against the instantaneous cross-sectional area <span className="font-mono text-cyan-300">A_i</span>: <span className="font-mono">σ_true = F / A_i</span>. Because the specimen necks down before fracture (<span className="font-mono">A_i &lt; A₀</span>), True Stress continues rising monotonically until rupture, whereas the Engineering Stress curve appears to droop after the Ultimate Tensile Strength point.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: LANDMARK REGIMES OF A DUCTILE METAL ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Critical Landmark Points (Mild Steel)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deconstructing the Six Zones of Tensile Deformation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A mild steel tensile curve is the universal gold standard for learning structural mechanics. It exhibits six distinct physical regimes:
        </p>

        <div className="space-y-3 font-sans text-xs sm:text-sm">
          {/* Point A */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-cyan-500/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-300 font-mono text-sm">
                1. Region O to A: Proportional Limit
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                Linear Elastic
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">
              Stress is precisely proportional to strain (<span className="font-mono">σ = Y ε</span>). Hooke's law is valid. The slope of this initial linear section represents the <strong>Young's Modulus (Y)</strong> of the material.
            </p>
          </div>

          {/* Point B */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-emerald-500/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-300 font-mono text-sm">
                2. Region A to B: Elastic Limit / Yield Point
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Non-Linear Elastic
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">
              Stress is no longer linear with strain, but if the load is completely removed at any point up to <strong>B</strong>, the material traces back along the curve to origin <span className="font-mono">O</span> with zero residual deformation. Point <strong>B</strong> is the <strong>Elastic Limit</strong>, and the corresponding stress is the <strong>Yield Strength (σ_y)</strong>.
            </p>
          </div>

          {/* Region B to D */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300 font-mono text-sm">
                3. Region B to D: Plastic Deformation &amp; Permanent Set
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Plastic Yield Flow
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">
              Beyond point B, strain increases rapidly even for small increments in stress. If the load is removed from an intermediate point C in this zone, the unloading path does NOT return along the loading curve; instead, it unloads along a straight line <strong>parallel to the original linear segment OA</strong>. When stress reaches zero, a residual strain remains (<span className="font-mono">OO'</span>), termed the <strong>Permanent Set</strong>.
            </p>
          </div>

          {/* Point D */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-orange-500/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-orange-300 font-mono text-sm">
                4. Point D: Ultimate Tensile Strength (UTS)
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-orange-500/10 text-orange-400 border border-orange-500/30">
                Max Nominal Load
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">
              Point <strong>D</strong> represents the absolute maximum engineering stress that the material can sustain without necking. This critical value is called the <strong>Ultimate Tensile Strength (σ_uts)</strong> or Tensile Strength. Up to this point, elongation is uniform throughout the entire gauge length.
            </p>
          </div>

          {/* Point E */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-rose-300 font-mono text-sm">
                5. Point E: Fracture / Rupture Point
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/30">
                Complete Failure
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">
              Beyond point D, a localized constriction known as a <strong>neck</strong> forms in the specimen. The cross-sectional area decreases locally so rapidly that a progressively lower nominal force is sufficient to stretch it further until the material finally snaps at point <strong>E</strong> (Fracture Point).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: COMPARATIVE MATERIAL CLASSES ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Material Classification: Ductile vs Brittle vs Elastomer
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Different Materials Behave Under Stress
        </h2>

        <div className="w-full overflow-x-auto rounded-xl border border-white/10 bg-[#060919]">
          <table className="w-full text-left text-xs font-sans min-w-[550px]">
            <thead className="bg-[#0B1028] text-white/90 border-b border-white/10 font-mono">
              <tr>
                <th className="p-3">Material Class</th>
                <th className="p-3">Plastic Region Extent</th>
                <th className="p-3">D vs E Separation</th>
                <th className="p-3">Typical Examples</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/70">
              <tr>
                <td className="p-3 font-semibold text-emerald-300 font-mono">Ductile Material</td>
                <td className="p-3">Broad, extensive plastic zone; undergoes high permanent deformation before failure</td>
                <td className="p-3 text-cyan-300 font-mono">Points D and E are far apart</td>
                <td className="p-3">Copper, Aluminium, Mild Steel, Silver, Gold</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-rose-300 font-mono">Brittle Material</td>
                <td className="p-3">Negligible or zero plastic zone; fractures almost instantaneously after elastic limit</td>
                <td className="p-3 text-rose-300 font-mono">Points D and E are virtually coincident</td>
                <td className="p-3">Cast Iron, Glass, Ceramics, Concrete, High-Carbon Steel</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-300 font-mono">Elastomers</td>
                <td className="p-3">Can sustain enormous elastic strains (up to 700%) with no distinct linear Hookean regime</td>
                <td className="p-3 text-amber-300 font-mono">Exhibits elastic hysteresis loop</td>
                <td className="p-3">Natural &amp; Vulcanized Rubber, Aorta tissue</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-xs">
            <Activity className="w-4 h-4" />
            <span>Elastic Hysteresis &amp; Vibration Dampers</span>
          </div>
          <p className="text-xs text-white/75 font-sans leading-relaxed">
            When an elastomer like vulcanized rubber is loaded and subsequently unloaded, the unloading curve lies beneath the loading curve, tracing out a closed loop called the <strong>Elastic Hysteresis Loop</strong>. The area enclosed within this loop is equal to the mechanical energy per unit volume transformed into internal heat. Materials with large hysteresis loops are engineered into automobile motor mounts and shock absorbers to dissipate vibrational energy!
          </p>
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
          Dynamic Stress–Strain Curve Analyzer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between Ductile Mild Steel, Brittle Cast Iron, and Non-Linear Elastomer. Drag the strain slider to watch the physical specimen stretch in real time, see the landmark badges illuminate, and click <strong>"Unload Material"</strong> to observe elastic recovery versus permanent plastic deformation!
        </p>

        {/* Embedded Lab */}
        <StressStrainCurveLab />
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
          Quantitative Analysis of Tensile Data
        </h2>

        {/* Example 3.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 3.1
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Determining Young's Modulus and Yield Strength from Tensile Test Data
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A cylindrical metal specimen of diameter <span className="font-mono text-cyan-300">d = 12.0 mm</span> and original gauge length <span className="font-mono text-cyan-300">L₀ = 50.0 mm</span> is tested in tension. At a tensile load of <span className="font-mono text-cyan-300">F = 22.6 kN</span>, the gauge elongation is <span className="font-mono text-cyan-300">ΔL = 0.050 mm</span>, and the response is linear. The specimen reaches its yield point at a load of <span className="font-mono text-cyan-300">F_y = 35.0 kN</span>. Determine (a) the Young's modulus, and (b) the yield strength of the metal.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Initial Cross-Sectional Area (A₀):</strong></div>
              <div className="pl-3 text-cyan-300">
                r = 6.0 mm = 6.0 × 10⁻³ m<br />
                A₀ = π r² = π (6.0 × 10⁻³)² ≈ 1.131 × 10⁻⁴ m²
              </div>
              <div>• <strong>(a) Young's Modulus (Y):</strong></div>
              <div className="pl-3 text-cyan-300">
                σ = F / A₀ = (22.6 × 10³ N) / (1.131 × 10⁻⁴ m²) ≈ 1.998 × 10⁸ Pa = 199.8 MPa<br />
                ε = ΔL / L₀ = (0.050 mm) / (50.0 mm) = 1.0 × 10⁻³<br />
                Y = σ / ε = (1.998 × 10⁸ Pa) / (1.0 × 10⁻³) ≈ <span className="text-emerald-300 font-bold">2.0 × 10¹¹ Pa (200 GPa)</span>
              </div>
              <div>• <strong>(b) Yield Strength (σ_y):</strong></div>
              <div className="pl-3 text-cyan-300">
                σ_y = F_y / A₀ = (35.0 × 10³ N) / (1.131 × 10⁻⁴ m²) ≈ <span className="text-emerald-300 font-bold">3.09 × 10⁸ Pa (309 MPa)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs leading-relaxed">
              <strong>Physical Interpretation:</strong> A Young's modulus of 200 GPa and yield strength of ~309 MPa are typical of structural carbon steels. In rigorous material science, identifying an exact commercial alloy grade requires chemical composition testing, grain-size micrography, and heat-treatment certification, rather than assigning a grade from two mechanical measurements alone.
            </p>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 3.2
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Permanent Plastic Set &amp; Elastic Recovery upon Unloading
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A structural steel alloy with <span className="font-mono text-cyan-300">Y = 2.0 × 10¹¹ Pa</span> and yield strength <span className="font-mono text-cyan-300">σ_y = 300 MPa</span> is stressed into the plastic domain up to a total strain of <span className="font-mono text-cyan-300">ε_total = 0.0080</span> (0.80%), where the stress is <span className="font-mono text-cyan-300">σ = 360 MPa</span>. The tensile load is then completely removed. Calculate (a) the elastic strain recovered during unloading, and (b) the remaining permanent plastic set.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Governing Principle of Unloading:</strong></div>
              <div className="pl-3 text-white/70">
                Unloading from the plastic zone occurs along a straight line whose slope is exactly equal to the initial Young's modulus Y.
              </div>
              <div>• <strong>(a) Elastic Strain Recovered (ε_rec):</strong></div>
              <div className="pl-3 text-cyan-300">
                ε_rec = σ / Y = (360 × 10⁶ Pa) / (2.0 × 10¹¹ Pa) = 1.8 × 10⁻³ = <span className="text-emerald-300 font-bold">0.0018 (0.18%)</span>
              </div>
              <div>• <strong>(b) Permanent Plastic Strain Set (ε_perm):</strong></div>
              <div className="pl-3 text-cyan-300">
                ε_perm = ε_total - ε_rec = 0.0080 - 0.0018 = <span className="text-emerald-300 font-bold">0.0062 (0.62%)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Takeaway:</strong> If the original rod was 1.000 meter long, its new un-stretched length after load removal will be exactly 1.0062 meters. The 1.8 mm elastic stretch collapsed back to zero, leaving a 6.2 mm permanent plastic extension!
            </p>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center gap-3 bg-[#0a0f26] border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
              Example 3.3
            </span>
            <span className="text-sm sm:text-base font-bold text-white font-heading">
              Modulus of Resilience: Elastic Energy Stored Per Unit Volume
            </span>
          </div>
          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> The modulus of resilience <span className="font-mono text-cyan-300">u_r</span> is defined as the maximum elastic strain energy per unit volume that a material can absorb without sustaining permanent plastic deformation. Show that <span className="font-mono text-cyan-300">u_r = σ_y² / (2Y)</span>, and evaluate it for a spring steel with <span className="font-mono text-cyan-300">σ_y = 1200 MPa</span> and <span className="font-mono text-cyan-300">Y = 2.0 × 10¹¹ Pa</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Resilience Formula Derivation:</strong></div>
              <div className="pl-3 text-cyan-300">
                Area under linear curve up to yield point = (1/2) · σ_y · ε_y<br />
                Since ε_y = σ_y / Y:  u_r = (1/2) · σ_y · (σ_y / Y) = σ_y² / (2Y)
              </div>
              <div>• <strong>Numerical Evaluation:</strong></div>
              <div className="pl-3 text-cyan-300">
                u_r = (1200 × 10⁶)² / (2 × 2.0 × 10¹¹)<br />
                u_r = (1.44 × 10¹⁸) / (4.0 × 10¹¹) = <span className="text-emerald-300 font-bold">3.6 × 10⁶ J/m³ (3.6 MJ/m³)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Engineering Application:</strong> High modulus of resilience is essential for mechanical springs, suspension coils, and high-impact sports equipment, where large amounts of kinetic energy must be temporarily absorbed and returned elastically.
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
              <span>Trap 1: Scientific Comparison of Steel vs Rubber</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Colloquially, rubber is described as &ldquo;more elastic&rdquo; because it stretches easily. In physics, the comparison requires distinguishing two distinct parameters: (1) <strong>Elastic Modulus / Rigidity</strong>: Steel has <span className="font-mono text-cyan-300">Y &approx; 200 GPa</span> compared to rubber&apos;s <span className="font-mono text-cyan-300">Y &approx; 0.01 GPa</span>, meaning steel requires 20,000 times greater stress per unit strain. (2) <strong>Reversible Elastic Range</strong>: Rubber can stretch by over 400%–700% and fully recover, whereas steel yields plastically beyond &sim;0.1%–0.2% strain. Thus steel has vastly higher elastic stiffness, while rubber has vastly greater reversible elongation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: True Stress &amp; Triaxiality in Post-Necking</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              On an engineering stress-strain curve, stress drops between Point D and Point E because force is divided by the <em>original area A₀</em>. In reality, the localized neck area <span className="font-mono text-cyan-300">A_neck</span> drops even faster than the force, so the true axial stress (<span className="font-mono text-cyan-300">F / A_neck</span>) continues increasing. However, post-necking deformation is no longer simple 1D uniaxial tension; complex multi-axial hydrostatic tension develops across the neck, requiring the Bridgman stress correction for exact constitutive analysis.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION BANNER ───────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
            {isCompleted ? 'Module 03 Marked Complete' : 'End of Lesson • Module 03'}
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Next Up: Young's Modulus &amp; Elastic Potential Energy
          </h4>
          <p className="text-xs text-white/60 font-sans">
            {isCompleted
              ? 'Progress saved. Proceed to Module 04 to calculate exact wire elongations, stored elastic strain energy, and energy density.'
              : 'Click "Mark Complete" to save your progress, then proceed to Module 04.'}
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
