import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Sigma,
  BarChart2,
  Atom
} from 'lucide-react';
import { VariableForceLabWidget } from './VariableForceLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function VariableForceDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  hasNextConcept
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Motivation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          When Constant Forces Fail: Real Nature is Variable
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Up to this point, our calculations assumed the applied force F remains perfectly constant in magnitude and direction throughout the displacement. While constant forces are useful approximations in introductory physics, <strong className="text-amber-300">almost every fundamental force in the real universe changes continuously from point to point</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          When you stretch an elastic spring, it resists gently at first, but pulling it further requires progressively immense force (Hooke's law F = -kx). As a rocket ascends toward orbit, Earth's gravitational pull weakens continuously with the inverse square of the distance (F = GMm/r²). When two neutral atoms approach each other, electrical van der Waals forces shift from weak attraction to fierce repulsion over sub-nanometer scales.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>The Dilemma of Changing Force</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            If F(x) varies at every single millimeter along the path, which value of force should be plugged into W = F · s · cos(θ)? The starting value? The ending value? The arithmetic mean? None of these are generally correct! To find the exact work done, we must invoke <strong>infinitesimal calculus</strong>.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: RIEMANN SUM & DEFINITE INTEGRAL ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Discretization
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Riemann Sum to Definite Integral: W = ∫ F_x(x) dx
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Suppose a 1-dimensional force F(x) acts on a particle as it moves along the x-axis from x_i to x_f. To calculate the total work:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 text-xs sm:text-sm font-mono text-white/80">
          <div className="space-y-2">
            <p className="text-amber-300 font-bold">1. Discretize the displacement into N tiny intervals Δx:</p>
            <p className="text-xs text-white/70 font-heading">
              Over any sufficiently tiny interval Δx_i, the force F(x_i) is virtually constant. The small work done in that interval is approximately ΔW_i ≈ F(x_i) · Δx_i.
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
              W ≈ ∑ (from i=1 to N) F(x_i) · Δx_i &nbsp; (Riemann Sum)
            </div>

            <p className="text-amber-300 font-bold pt-1">2. Take the infinite limit as interval width approaches zero (Δx → 0, N → ∞):</p>
            <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center text-base sm:text-lg font-bold text-amber-300">
              W = lim_(Δx→0) ∑ F(x_i) Δx_i = ∫ (from x_i to x_f) F_x(x) dx
            </div>
          </div>
          <p className="text-xs text-white/70 font-heading">
            This definite integral represents the exact sum of all infinitesimal increments of work dW = F_x dx performed along the trajectory.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: GRAPHICAL AREA INTERPRETATION ────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Graphical Interpretation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Signed Area Under the Force–Displacement Graph
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Just as the integral of any 1D function represents geometric area, the work done by a variable force equals the <strong>net signed area</strong> between the F(x) curve and the x-axis. Crucially, the area under an individual force's curve F_x(x) gives the work done by <em>that specific force</em> (W = ∫ F_x dx). It equals ΔK <strong>if and only if</strong> F_x is the total net force F_net acting on the particle:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Area Above x-axis (F &gt; 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Positive Work Done (+W)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              When the curve lies above the x-axis for forward motion (x_f &gt; x_i, so dx &gt; 0), the force points along the displacement. Energy is delivered to the object.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-rose-500/15 text-rose-300 border border-rose-500/30">
              Area Below x-axis (F &lt; 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Negative Work Done (-W)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              When the curve lies below the x-axis for forward motion (dx &gt; 0), the force opposes the displacement. Energy is extracted from the object.
            </p>
          </div>
        </div>

        {/* Direction of Integration Note */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1.5 text-xs font-heading text-white/80">
          <span className="text-amber-300 font-bold font-mono block">Direction of Motion &amp; Integration Limits</span>
          <p className="leading-relaxed">
            Reversing the direction of motion inverts the integration limits: <span className="font-mono text-cyan-300">∫(x_f → x_i) F_x dx = - ∫(x_i → x_f) F_x dx</span>. If a particle moves leftward (x_f &lt; x_i) while F_x &gt; 0, dx is negative, so the physical work done by that positive force is <strong>negative</strong> because force and displacement oppose each other.
          </p>
        </div>

        {/* Vital High-Yield Comparison */}
        <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-amber-500/15 via-purple-500/10 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-mono text-xs font-bold uppercase">
            <BarChart2 className="w-4 h-4 text-amber-400" />
            <span>Vital IISER IAT Distinction: F–x Area vs F–t Area</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-1">
            <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
              <span className="text-amber-300 font-bold block">Area Under F_net–x Graph</span>
              <p className="text-white/80 font-heading">∫ F_net dx = Net Work Done = ΔK (For single force: ∫ F_i dx = W_i)</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/10 space-y-1">
              <span className="text-cyan-300 font-bold block">Area Under F_net–t Graph</span>
              <p className="text-white/80 font-heading">∫ F_net dt = Net Impulse = Δp (Change in linear momentum)</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB WIDGET ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Interactive Visual Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Dynamic Variable Force Integration Lab
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Switch between Linear, Quadratic, and Harmonic force functions. Adjust the lower limit x_i and upper limit x_f to watch the shaded definite integral calculate in real-time.
        </p>

        <VariableForceLabWidget />
      </section>

      {/* ── SECTION 05: DEEP-DIVE NUANCES ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Deep-Dive Nuances & Subtleties
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Generalization to 3D Space: The Line Integral
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            When a particle follows an arbitrary curved trajectory C in 3-dimensional space under the action of a position-dependent force vector F(r) = F_x î + F_y ĵ + F_z k, the infinitesimal displacement vector is dr = dx î + dy ĵ + dz k. The work done is given by the <strong>line integral</strong> evaluated along that specific path C:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-cyan-400/30 text-center font-mono text-sm sm:text-base font-bold text-cyan-300">
            W = ∫_C F · dr = ∫_C (F_x dx + F_y dy + F_z dz)
          </div>
          <p className="text-xs text-white/70 font-heading leading-relaxed">
            When the path C is parameterized by time t ∈ [t_i, t_f] (or path parameter s), the line integral becomes:
          </p>
          <div className="p-2.5 rounded-lg bg-black/30 font-mono text-xs sm:text-sm text-center text-amber-300">
            W = ∫ (from t_i to t_f) [ F_x(r(t)) (dx/dt) + F_y(r(t)) (dy/dt) + F_z(r(t)) (dz/dt) ] dt
          </div>
          <p className="text-xs text-white/60 font-heading leading-relaxed">
            <strong>Key Rigor Note:</strong> Decomposing this into three separate single-variable integrals (∫ F_x dx + ∫ F_y dy + ∫ F_z dz) is only mathematically valid if each component depends strictly on its own coordinate (i.e. F_x(x), F_y(y), F_z(z)) or if F is conservative. Otherwise, all coordinates are coupled along the trajectory path C.
          </p>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Real-World Systems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interatomic Potentials & Spacecraft Escape Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Atom className="w-4 h-4" />
              <span>Molecular Lennard-Jones Force</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              In chemical physics, the force between two inert gas atoms is modeled by the Lennard-Jones gradient: F(r) = -dU/dr = (24ε/σ) [ 2(σ/r)¹³ - (σ/r)⁷ ]. Because the force changes sharply with separation distance r, finding the work done to dissociate two bonded atoms requires integrating this non-linear function from equilibrium separation r₀ to infinity.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Sigma className="w-4 h-4" />
              <span>Gravitational Escape Work</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              To launch an interplanetary probe of mass m from Earth's surface (radius R_E) to deep space (r → ∞), gravity exerts an inverse-square force F_g(r) = -G M_E m / r². The total work required is computed by definite integration: W = ∫_{'{'}R_E{'}'}^∞ (G M_E m / r²) dr = G M_E m / R_E.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Fully Solved Step-by-Step Examples
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Exam-Caliber Instructional Examples
        </h2>

        <div className="space-y-3 pt-1">
          {/* Example 1 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 3.1 • Polynomial Variable Force Integration
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating work done by F(x) = (3x² - 2x + 4) N
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A position-dependent force along the x-axis is given by F(x) = (3.0 x² - 2.0 x + 4.0) N, where x is in meters. Find the mechanical work done by this force as a particle moves from x = 1.0 m to x = 3.0 m.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Set Up the Definite Integral</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W = ∫ (from 1.0 to 3.0) (3.0 x² - 2.0 x + 4.0) dx
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Find the Antiderivative</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    ∫ 3.0 x² dx = x³, &nbsp; ∫ -2.0 x dx = -x², &nbsp; ∫ 4.0 dx = 4x
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Evaluate at the Limits [1.0, 3.0]</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    W = [ x³ - x² + 4x ]_{'{'}1.0{'}'}^{'{'}3.0{'}'} = [ (27 - 9 + 12) ] - [ (1 - 1 + 4) ] = 30 - 4 = +26.0 J
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The variable force performs +26.0 Joules of mechanical work on the particle.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 3.2 • Graphical Piecewise Trapezoid Area
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Finding work from a triangular and rectangular F–x profile
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A force F varies with position x as follows: from x = 0 to x = 4 m, F increases linearly from 0 to 20 N; from x = 4 m to x = 8 m, F remains constant at 20 N; from x = 8 m to x = 10 m, F decreases linearly from 20 N to -10 N (crossing zero at x = 9.33 m). What is the total work done by this force from x = 0 to x = 8 m?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Area of Triangle (x = 0 to 4 m)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    Area₁ = ½ × base × height = ½ × (4.0 m) × (20.0 N) = +40.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Area of Rectangle (x = 4 to 8 m)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    Area₂ = width × height = (8.0 - 4.0 m) × (20.0 N) = 4.0 × 20.0 = +80.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Sum the Areas</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    W = Area₁ + Area₂ = 40.0 J + 80.0 J = +120.0 J
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Using simple geometric formulas for triangles and rectangles avoids tedious manual integration when the profile consists of straight line segments!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON TRAPS & SUMMARY TAKEAWAY ──────────────────── */}
      <section className="space-y-6">
        <div className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-rose-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-xl font-bold text-white font-heading">
              Section 08 • Common Conceptual Traps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Area below the x-axis is still positive work."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Area below the x-axis represents negative force acting in the positive displacement direction, meaning cos(θ) = -1. It MUST be subtracted as negative work!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Confusing F–x area with F–t area."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Always check the horizontal axis! Area under an F–x curve is WORK (Joules), altering kinetic energy. Area under an F–t curve is IMPULSE (N·s), altering linear momentum.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 03 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Integral Form:</strong> W = ∫ (from x_i to x_f) F_x(x) dx. Arises from the limit of Riemann sums as Δx → 0.
            </p>
            <p>
              • <strong>Geometric Meaning:</strong> Signed area between F(x) curve and displacement axis.
            </p>
            <p>
              • <strong>3D Generalization:</strong> W = ∫_C F · dr = ∫_C (F_x dx + F_y dy + F_z dz) evaluated along the physical trajectory curve C.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to generalize the Work–Energy Theorem?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to the Work–Energy Theorem for a Variable Force.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all cursor-pointer flex items-center gap-2 ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
            </button>

            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Module</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
