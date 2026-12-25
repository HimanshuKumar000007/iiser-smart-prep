import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Box,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ThreeModuliLab } from './ThreeModuliLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ElasticModuliPoissonDetailedRead({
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
      {/* ── SECTION 01: BULK MODULUS & COMPRESSIBILITY ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Hydrostatic Pressure &amp; Bulk Modulus
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Bulk Modulus (K) and Compressibility (β)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When an object is submerged in a fluid, the fluid exerts a uniform inward perpendicular force per unit area over every point of its surface. This state of uniform compression is characterized by hydrostatic pressure <span className="font-mono text-cyan-300">ΔP</span>. The resistance of a substance to volumetric compression without changing shape is quantified by the <strong>Bulk Modulus (K)</strong>.
        </p>

        {/* Bulk Modulus Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Bulk Modulus &amp; Compressibility Formulation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('K = -\\frac{\\Delta P}{\\Delta V / V} = -V \\frac{dP}{dV}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\beta = \\frac{1}{K} = -\\frac{1}{V}\\frac{dV}{dP}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            The negative sign ensures that <span className="font-mono text-cyan-300">K &gt; 0</span>, because an increase in external pressure (<span className="font-mono">ΔP &gt; 0</span>) inevitably causes a decrease in volume (<span className="font-mono">ΔV &lt; 0</span>). The reciprocal of Bulk Modulus is <strong>Compressibility (β)</strong>, with SI units of <span className="font-mono text-cyan-300">Pa⁻¹</span> or <span className="font-mono text-cyan-300">m²/N</span>.
          </p>
        </div>

        {/* State of matter comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Solids (Highest K)</span>
            <p className="text-white/70">Very tightly bound atomic lattices. Steel has <span className="font-mono">K ≈ 160 GPa</span>, making solids nearly incompressible under ordinary pressures.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Liquids (Intermediate K)</span>
            <p className="text-white/70">Molecules in close contact. Water has <span className="font-mono">K ≈ 2.2 GPa</span>. Water compresses slightly at oceanic depths (~4% at Mariana Trench).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Gases (Lowest K)</span>
            <p className="text-white/70">Vast intermolecular voids. Highly compressible. For an ideal gas at atmospheric pressure, isothermal bulk modulus is simply <span className="font-mono">K_T = P ≈ 10⁵ Pa</span>.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: SHEAR MODULUS ────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Tangential Rigidity &amp; Shear Modulus
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Shear Modulus (G or η): Modulus of Rigidity
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When equal and opposite deforming forces are applied tangentially to opposite parallel faces of a solid block, the shape of the body distorts while its volume remains strictly unchanged. The material property resisting this angular distortion is the <strong>Shear Modulus (G)</strong>, also designated <strong>Modulus of Rigidity (η)</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Shear Modulus Formulation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('G = \\frac{\\tau}{\\gamma} = \\frac{F_{\\parallel} / A}{\\tan \\theta} \\approx \\frac{F_{\\parallel} / A}{x / h} = \\frac{F_{\\parallel} \\cdot h}{A \\cdot x}')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            Where <span className="font-mono text-cyan-300">F_∥</span> is the tangential force, <span className="font-mono text-cyan-300">A</span> is the shear face area, <span className="font-mono text-cyan-300">h</span> is the vertical height of the block, and <span className="font-mono text-cyan-300">x</span> is the lateral relative displacement of the top face.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs font-sans text-cyan-200">
          <strong>Fundamental Distinction:</strong> Fluids (liquids and gases) have zero static shear modulus (<span className="font-mono">G = 0</span>). Any non-zero shear stress applied to a fluid initiates continuous irreversible fluid flow rather than static elastic resistance.
        </div>
      </section>

      {/* ── SECTION 03: POISSON'S RATIO ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Lateral Contraction &amp; Poisson's Ratio
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Poisson's Ratio (ν or σ)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a rubber cylinder or metallic rod is stretched lengthwise, its length increases (<span className="font-mono text-cyan-300">ΔL &gt; 0</span>), but its lateral diameter simultaneously contracts (<span className="font-mono text-cyan-300">Δd &lt; 0</span>). The ratio of lateral strain to longitudinal strain is governed by <strong>Poisson's Ratio (ν)</strong>:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Poisson's Ratio Definition &amp; Volume Strain Relation
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\nu = -\\frac{\\epsilon_{\\text{lateral}}}{\\epsilon_{\\text{longitudinal}}} = -\\frac{\\Delta d / d}{\\Delta L / L}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-emerald-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{\\Delta V}{V} \\approx \\epsilon_{\\text{long}} (1 - 2\\nu)')
            }}
          />
          <p className="text-xs text-white/60 font-sans max-w-xl mx-auto">
            Since <span className="font-mono">Δd &lt; 0</span> when <span className="font-mono">ΔL &gt; 0</span>, the leading minus sign ensures <span className="font-mono text-cyan-300">ν</span> is positive for standard materials. Because both lateral and longitudinal strains are dimensionless, Poisson's ratio is a <strong>pure dimensionless scalar</strong> with neither units nor dimensional formula (<span className="font-mono">[M⁰ L⁰ T⁰]</span>).
          </p>
          <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-[11px] text-white/70 max-w-xl mx-auto text-left font-sans">
            <strong>Small-Strain Approximation:</strong> The exact volumetric ratio of a stretched cylinder of initial radius <span className="font-mono">r</span> and length <span className="font-mono">L</span> is <span className="font-mono">V&apos; / V = (1 + ε)(1 - νε)² = 1 + ε(1 - 2ν) + O(ε²)</span>. For engineering strains (<span className="font-mono">ε &lt;&lt; 1</span>), higher-order terms <span className="font-mono">ε²</span> and <span className="font-mono">ε³</span> are negligible, yielding the celebrated first-order law <span className="font-mono text-cyan-300">ΔV / V ≈ ε(1 - 2ν)</span>.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="font-mono font-bold text-cyan-300">Thermodynamic Stability Limits: -1 ≤ ν ≤ 0.5</h4>
            <p className="text-white/75 leading-relaxed">
              For an isotropic elastic body to remain mechanically stable, its internal strain energy must be strictly positive definite under any arbitrary deformation. This requires:
            </p>
            <div
              className="py-1 text-center text-cyan-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('K > 0 \\implies 1 - 2\\nu > 0 \\implies \\nu < 0.5')
              }}
            />
            <div
              className="py-1 text-center text-cyan-300 font-mono"
              dangerouslySetInnerHTML={{
                __html: renderMath('G > 0 \\implies 1 + \\nu > 0 \\implies \\nu > -1')
              }}
            />
            <p className="text-white/70 leading-relaxed">
              Hence the rigorous theoretical bounds are <span className="font-mono text-cyan-300">-1 ≤ ν ≤ 0.5</span>. In common practice, conventional engineering solids occupy <span className="font-mono">0.20 &lt; ν &lt; 0.35</span> (Structural Steel: 0.28–0.30, Aluminium: 0.33, Pyrex Glass: 0.20–0.22).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <h4 className="font-mono font-bold text-emerald-300">Physical Limiting Cases &amp; Auxetics</h4>
            <p className="text-white/75 leading-relaxed">
              • <strong>Incompressible Limit (ν = 0.5):</strong> When <span className="font-mono">ν = 0.5</span>, <span className="font-mono">ΔV / V = ε(1 - 2(0.5)) = 0</span>. The material maintains strictly constant physical volume upon deformation. Natural rubber (<span className="font-mono">ν ≈ 0.499</span>) and saturated biological soft tissues behave virtually incompressibly.<br />
              • <strong>Zero Lateral Strain (ν ≈ 0):</strong> Compressing a cork stopper produces virtually zero lateral bulging (<span className="font-mono">Δd ≈ 0</span>), allowing it to slide into narrow wine bottle necks without locking against the glass walls.<br />
              • <strong>Negative Poisson's Ratio (ν &lt; 0, Auxetics):</strong> Specialized cellular metamaterials, expanded PTFE (Gore-Tex), and re-entrant honeycomb foams actually expand laterally when pulled longitudinally (<span className="font-mono">Δd &gt; 0</span>), offering outstanding shock absorption and indentation resistance.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: ISOTROPIC INTERRELATIONS ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Universal Isotropic Moduli Interrelations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Connecting Y, K, G, and ν for Isotropic Solids
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          For any homogeneous, isotropic elastic solid (identical elastic properties in all directions), only <strong>two</strong> of the four elastic parameters are mathematically independent. The remaining two can be computed using the four fundamental master relations:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs text-center">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-1">
            <span className="text-white/60 block text-[11px]">Relation 1: Young's, Rigidity &amp; Poisson</span>
            <div
              className="py-1 text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('Y = 2G (1 + \\nu)')
              }}
            />
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-1">
            <span className="text-white/60 block text-[11px]">Relation 2: Young's, Bulk &amp; Poisson</span>
            <div
              className="py-1 text-cyan-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('Y = 3K (1 - 2\\nu)')
              }}
            />
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-1">
            <span className="text-white/60 block text-[11px]">Relation 3: Eliminating Poisson's Ratio</span>
            <div
              className="py-1 text-emerald-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\frac{9}{Y} = \\frac{1}{K} + \\frac{3}{G} \\implies Y = \\frac{9KG}{3K + G}')
              }}
            />
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-1">
            <span className="text-white/60 block text-[11px]">Relation 4: Poisson's Ratio in Terms of K &amp; G</span>
            <div
              className="py-1 text-emerald-300"
              dangerouslySetInnerHTML={{
                __html: renderMath('\\nu = \\frac{3K - 2G}{2(3K + G)} = \\frac{3K - 2G}{6K + 2G}')
              }}
            />
          </div>
        </div>

        {/* Concrete Numerical Demonstration for Steel */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#060D20] border border-emerald-500/30 space-y-3 font-sans text-xs">
          <div className="flex items-center gap-2 text-emerald-400 font-bold font-heading text-sm">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Master Consistency Test: Structural Carbon Steel (Y = 200 GPa, ν = 0.30)</span>
          </div>
          <p className="text-white/80 leading-relaxed">
            Let us verify the four isotropic master relations by substituting measured benchmark values for standard steel (<span className="font-mono text-cyan-300">Y = 200 GPa</span> and <span className="font-mono text-cyan-300">ν = 0.30</span>):
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="p-3 rounded-xl bg-[#09112A] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold">1. Calculate Rigidity Modulus (G):</span>
              <p className="text-white/90">
                G = Y / [2(1 + ν)] = 200 / [2(1 + 0.30)] = 200 / 2.60<br />
                <strong className="text-emerald-300">G = 76.92 GPa</strong> (≈ 77 GPa)
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#09112A] border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold">2. Calculate Bulk Modulus (K):</span>
              <p className="text-white/90">
                K = Y / [3(1 - 2ν)] = 200 / [3(1 - 0.60)] = 200 / 1.20<br />
                <strong className="text-emerald-300">K = 166.67 GPa</strong> (≈ 167 GPa)
              </p>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#09112A] border border-white/5 font-mono text-[11px] space-y-1">
            <span className="text-cyan-400 font-bold">3. Cross-Checking Relations 3 and 4:</span>
            <p className="text-white/80">
              • Relation 3: Y = (9 · K · G) / (3K + G) = [9 × 166.67 × 76.92] / [3(166.67) + 76.92] = 115,380 / 576.93 = <strong className="text-emerald-300">200.0 GPa ✓</strong><br />
              • Relation 4: ν = (3K - 2G) / [2(3K + G)] = [3(166.67) - 2(76.92)] / [2 × 576.93] = [500.01 - 153.84] / 1153.86 = 346.17 / 1153.86 = <strong className="text-emerald-300">0.3000 ✓</strong>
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
          Unified Three Moduli &amp; Poisson Lab
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between <strong>Stretch Mode</strong> (testing Young's modulus and lateral Poisson contraction), <strong>Compress Mode</strong> (hydrostatic bulk chamber testing <span className="font-mono text-cyan-300">K</span> and compressibility), and <strong>Shear Mode</strong> (tangential distortion testing <span className="font-mono text-cyan-300">G = τ/γ</span>).
        </p>

        {/* Embedded Lab */}
        <ThreeModuliLab />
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
          Mastering Bulk, Shear &amp; Poisson Calculations
        </h2>

        {/* Example 5.1 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 5.1
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Hydrostatic Volume Contraction at the Deepest Oceanic Trench
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A solid aluminium sphere of original volume <span className="font-mono text-cyan-300">V = 0.50 m³</span> is lowered into the Challenger Deep (depth <span className="font-mono text-cyan-300">h = 11.0 km = 1.1 × 10⁴ m</span>). Take average sea-water density <span className="font-mono text-cyan-300">ρ = 1.03 × 10³ kg/m³</span>, <span className="font-mono text-cyan-300">g = 9.8 m/s²</span>, and the Bulk Modulus of aluminium as <span className="font-mono text-cyan-300">K = 7.0 × 10¹⁰ Pa</span>. Calculate (a) the hydrostatic gauge pressure, (b) the fractional volume decrease <span className="font-mono">|ΔV| / V</span>, and (c) the absolute volume loss <span className="font-mono">|ΔV|</span>.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>(a) Hydrostatic Gauge Pressure (ΔP):</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔP = ρ · g · h = (1.03 × 10³) × 9.8 × (1.1 × 10⁴)<br />
                ΔP ≈ 1.11 × 10⁸ Pa = <span className="text-emerald-300 font-bold">111 MPa (~1100 atmospheres)</span>
              </div>
              <div>• <strong>(b) Fractional Volume Decrease:</strong></div>
              <div className="pl-3 text-cyan-300">
                |ΔV| / V = ΔP / K = (1.11 × 10⁸ Pa) / (7.0 × 10¹⁰ Pa)<br />
                |ΔV| / V ≈ 1.586 × 10⁻³ = <span className="text-emerald-300 font-bold">0.159%</span>
              </div>
              <div>• <strong>(c) Absolute Volume Decrease (|ΔV|):</strong></div>
              <div className="pl-3 text-cyan-300">
                |ΔV| = 0.50 m³ × (1.586 × 10⁻³) ≈ <span className="text-emerald-300 font-bold">7.93 × 10⁻⁴ m³ (0.793 liters)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Verification:</strong> Despite 1100 atmospheres of crushing pressure, the dense metallic lattice of aluminium compresses by less than two-tenths of one percent, illustrating the colossal bulk modulus of solid metals!
            </p>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 5.2
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Lateral Displacement of a Sheared Lead Block
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A square lead cube of side length <span className="font-mono text-cyan-300">s = 50 cm</span> has its bottom face rigidly fastened to the floor. A tangential horizontal shear force of <span className="font-mono text-cyan-300">F_∥ = 9.0 × 10⁴ N</span> is applied to its upper face. The Shear Modulus of lead is <span className="font-mono text-cyan-300">G = 5.6 × 10⁹ Pa</span>. Find (a) the shear stress, (b) the shear strain, and (c) the lateral horizontal displacement <span className="font-mono">x</span> of the upper face.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Top Face Area:</strong></div>
              <div className="pl-3 text-cyan-300">
                A = s² = (0.50 m)² = 0.25 m²
              </div>
              <div>• <strong>(a) Tangential Shear Stress:</strong></div>
              <div className="pl-3 text-cyan-300">
                τ = F_∥ / A = (9.0 × 10⁴ N) / 0.25 m² = <span className="text-emerald-300 font-bold">3.6 × 10⁵ Pa (0.36 MPa)</span>
              </div>
              <div>• <strong>(b) Shear Strain (γ):</strong></div>
              <div className="pl-3 text-cyan-300">
                γ = τ / G = (3.6 × 10⁵ Pa) / (5.6 × 10⁹ Pa) ≈ <span className="text-emerald-300 font-bold">6.43 × 10⁻⁵ rad</span>
              </div>
              <div>• <strong>(c) Lateral Displacement (x):</strong></div>
              <div className="pl-3 text-cyan-300">
                x = γ · h = (6.43 × 10⁻⁵) × 0.50 m ≈ <span className="text-emerald-300 font-bold">3.21 × 10⁻⁵ m = 0.0321 mm (32.1 μm)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Physical Insight:</strong> Although 90,000 N is a massive force (~9 tons-force), the 50 cm cube distorts by only 32 micrometers laterally.
            </p>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
          <div className="p-4 sm:p-5 flex items-center justify-between text-left border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/20">
                Example 5.3
              </span>
              <span className="text-sm sm:text-base font-bold text-white font-heading">
                Volume Change of a Stretched Metallic Cylinder under Poisson Contraction
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-400 font-semibold">Fully Solved</span>
          </div>

          <div className="p-4 sm:p-6 bg-[#050814] space-y-3 text-xs sm:text-sm font-sans text-white/80 leading-relaxed">
            <p><strong>Problem Statement:</strong> A cylindrical copper rod with Poisson's ratio <span className="font-mono text-cyan-300">ν = 0.34</span> is subjected to longitudinal tensile strain <span className="font-mono text-cyan-300">ε = 1.0 × 10⁻³</span> (0.10%). Prove that the fractional change in volume is <span className="font-mono">ΔV / V ≈ ε (1 - 2ν)</span>, and calculate its numerical percentage value.</p>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2 font-mono text-xs">
              <div>• <strong>Volume Derivation of a Cylinder:</strong></div>
              <div className="pl-3 text-cyan-300">
                V = π r² L<br />
                Take natural log: ln V = ln π + 2 ln r + ln L<br />
                Differentiate: dV / V = 2 (dr / r) + (dL / L)
              </div>
              <div>• <strong>Substitute Poisson's Ratio (dr / r = -ν dL / L):</strong></div>
              <div className="pl-3 text-cyan-300">
                dV / V = 2 (-ν ε) + ε = ε (1 - 2ν)
              </div>
              <div>• <strong>Numerical Calculation:</strong></div>
              <div className="pl-3 text-cyan-300">
                ΔV / V = (1.0 × 10⁻³) × [1 - 2(0.34)] = (1.0 × 10⁻³) × (1 - 0.68) = <span className="text-emerald-300 font-bold">3.2 × 10⁻⁴ (0.032%)</span>
              </div>
            </div>
            <p className="text-white/60 text-xs">
              <strong>Why Volume Increases on Tensile Pull:</strong> For any material with <span className="font-mono">ν &lt; 0.5</span>, the longitudinal extension outpaces the cross-sectional shrinkage, leading to a net positive increase in total physical volume (<span className="font-mono">ΔV &gt; 0</span>). Only when <span className="font-mono">ν = 0.5</span> does <span className="font-mono">ΔV = 0</span>.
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
              <span>Trap 1: Expecting Fluids to Have Shear Modulus</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Students sometimes try to calculate shear modulus for water or air. <em>Fluids cannot resist static shear stress at all.</em> Static shear modulus for any liquid or gas is strictly <span className="font-mono">G = 0</span>. Only solids possess rigidity.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080D20] border border-rose-500/20 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-400 font-bold font-heading">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Forgetting the Factor of 2 in Volume Strain</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Because cross-sectional area depends on radius squared (<span className="font-mono">A = π r²</span>), lateral strain acts along both transverse orthogonal axes (x and y). Hence <span className="font-mono">ΔV/V = ε - 2νε = ε(1 - 2ν)</span>. Forgetting the factor of 2 leads to an incorrect fractional volume expression.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION BANNER ───────────────────────────── */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-[#0B1024] to-[#070A18] border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-cyan-400 font-bold">
            {isCompleted ? 'Module 05 Marked Complete' : 'End of Lesson • Module 05'}
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Next Up: Practical Applications of Elastic Behaviour
          </h4>
          <p className="text-xs text-white/60 font-sans">
            Proceed to Module 06 to master crane hoist cable engineering, beam bending, I-beam cross sections, and the geophysical limit of mountain heights!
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
