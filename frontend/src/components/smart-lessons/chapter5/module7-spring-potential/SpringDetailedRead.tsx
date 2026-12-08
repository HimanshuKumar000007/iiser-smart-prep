import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Zap,
  Activity,
  Layers
} from 'lucide-react';
import { SpringLabWidget } from './SpringLabWidget';
import { InlineMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SpringDetailedRead({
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
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Elastic Restoring Forces & Hooke's Law
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Take a steel helical spring in its natural, unstretched state. Pull it outward by a displacement x, and it pulls stubbornly backward against your hand. Push it inward to compress it by -x, and it pushes vigorously outward. In both cases, the spring exerts an internal mechanical force that attempts to restore the system back to its natural equilibrium length.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          For small to moderate deformations within the elastic limit, this restoring behavior is governed by <strong className="text-amber-300">Hooke's Law</strong>:
        </p>

        {/* Fundamental Hooke's Law Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Hooke's Law Formulation</span>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-xl sm:text-2xl font-bold text-amber-300">
            F_s = - k · x
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            where <strong>k</strong> is the spring constant (stiffness) in N/m, and <strong>x</strong> is the displacement of the spring's free end from its relaxed equilibrium position (x = 0).
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Minus Sign Meaning: When x &gt; 0 (stretched), F_s &lt; 0 (points inward). When x &lt; 0 (compressed), F_s &gt; 0 (points outward). The restoring force is ALWAYS opposite to displacement.
          </div>
        </div>
      </section>

      {/* ── SECTION 02: WORK DONE BY SPRING & EXTERNAL AGENT ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Work Computations
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          External Work vs Internal Spring Work
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          A frequent source of exam confusion is distinguishing the work done by the spring from the work done by the external pulling agent:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {/* External Agent Work */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Work by External Agent (W_ext)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Stretching Slowly (Quasi-Statically)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              To stretch the spring without accelerating it, the external applied force must balance the spring force: F_ext = +kx:
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-cyan-300 font-bold">
              W_ext = ∫₀ˣ (+kx') dx' = + ½ k x²
            </div>
            <p className="text-[11px] text-white/60 font-heading">Energy is delivered into the spring system.</p>
          </div>

          {/* Spring Restoring Work */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-rose-500/15 text-rose-300 border border-rose-500/30">
              Work Done by Spring Force (W_s)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Internal Restoring Action</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Integrating the internal conservative restoring force F_s = -kx from initial position x_i to final position x_f:
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-rose-300 font-bold">
              W_s = ∫ (from x_i to x_f) (-kx) dx = ½ k (x_i² - x_f²)
            </div>
            <p className="text-[11px] text-white/60 font-heading">Notice the order of terms: ½k(x_i² - x_f²)!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: ELASTIC POTENTIAL ENERGY FORMULA ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Elastic Potential Energy Formulation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          U_s = ½kx²: Stored Energy is Strictly Non-Negative
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Choosing the relaxed equilibrium configuration (x = 0) as our zero potential reference level U_s(0) ≡ 0, the elastic potential energy at any extension or compression x is defined as:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center space-y-3">
          <div className="font-mono text-2xl sm:text-3xl font-bold text-amber-300 tracking-wide">
            U_s(x) = - W_s(0 → x) = ½ k x²
          </div>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto font-heading leading-relaxed">
            Because displacement appears squared (x²), <strong className="text-white">elastic potential energy is non-negative (U_s ≥ 0)</strong> for both stretching (x &gt; 0) and compression (x &lt; 0).
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-amber-200/90 font-heading text-left max-w-2xl mx-auto space-y-1">
            <span className="text-amber-300 font-mono font-bold block">Convention Reminder:</span>
            <p className="leading-relaxed">
              U_s = ½ k x² ≥ 0 holds specifically under the standard reference convention U_s(0) ≡ 0 at natural length (x = 0). Like all potential energies, an arbitrary constant C could mathematically be added (U_s = ½ k x² + C). What is strictly measurable and physically invariant is the potential energy difference: ΔU_s = ½ k (x_f² - x_i²) = -W_s.
            </p>
          </div>
        </div>

        {/* Total Energy in SHM */}
        <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-xs font-mono font-bold uppercase text-cyan-300">
            Total Mechanical Energy of Spring–Mass Oscillator
          </span>
          <p className="text-white/80 font-heading text-xs sm:text-sm">
            For an undamped horizontal mass-spring oscillator with amplitude A, energy oscillates continuously between kinetic and elastic forms, with total energy remaining constant:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-cyan-400/20 text-center font-mono text-sm text-cyan-300 font-bold">
            E = K + U_s = ½ m v² + ½ k x² = ½ k A² = ½ m v_max²
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-center">
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-amber-300 font-bold block">At Equilibrium (x = 0):</span>
              <span className="text-white/70 text-[11px]">U_s = 0, &nbsp; K = K_max = ½kA² ⟹ v_max = A√(k/m)</span>
            </div>
            <div className="p-2 rounded bg-white/[0.02]">
              <span className="text-purple-300 font-bold block">At Extremes (x = ±A):</span>
              <span className="text-white/70 text-[11px]">K = 0, &nbsp; U_s = U_max = ½kA², &nbsp; v = 0</span>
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
          Dynamic Spring Oscillator Lab
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust spring constant k, attached mass m, and initial amplitude. Press Start to watch the spring oscillate, with live energy bars demonstrating the exact trade-off between ½mv² and ½kx².
        </p>

        <SpringLabWidget />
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
          Cutting Springs & Combining Springs (Series vs Parallel)
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              1. The Spring Cutting Rule: k · L = Constant
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              For a <strong>uniform ideal spring</strong> (constant wire thickness and coil diameter along its entire length), the spring constant k is inversely proportional to its relaxed length L (<InlineMath math="k \propto 1/L" />). If a uniform spring of constant k is cut into n equal segments, each shorter piece is <strong>n times stiffer</strong>, possessing spring constant <span className="font-mono text-cyan-300">k' = n · k</span>! If cut in length ratio 1:2, the pieces have lengths L/3 and 2L/3, yielding k₁ = 3k and k₂ = 1.5k. Note: Non-uniform springs (e.g. progressive conical springs) do not follow this simple inverse scaling.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              2. Combining Springs: Series vs Parallel
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-1">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="text-cyan-300 font-bold block">Parallel Combination</span>
                <p className="text-white/70 font-heading text-[11.5px]">Both springs share identical displacement: k_eq = k₁ + k₂. System becomes stiffer.</p>
              </div>
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                <span className="text-purple-300 font-bold block">Series Combination</span>
                <p className="text-white/70 font-heading text-[11.5px]">Both springs carry identical tension force: 1/k_eq = 1/k₁ + 1/k₂. System becomes softer.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Nanotechnology
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Microscopic Springs: Atomic Bonds & AFM Cantilevers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Zap className="w-4 h-4" />
              <span>Interatomic Spring Constant</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              At the bottom of an interatomic potential well, Taylor expansion yields U(r) ≈ U₀ + ½ k_atomic (r - r₀)². Chemical bonds behave identically to microscopic harmonic springs with effective spring constants of ~10 to 100 N/m, enabling infrared spectroscopy (FTIR) to detect molecular vibrations.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Activity className="w-4 h-4" />
              <span>Atomic Force Microscopy (AFM)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              In nanotechnology, AFM instruments scan surfaces using micro-fabricated silicon cantilevers with calibrated stiffness k ≈ 0.1 N/m. Deflections of sub-angstrom scale (Δx ~ 10⁻¹¹ m) are tracked by laser reflection, measuring piconewton intermolecular forces.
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
          Instructional Solved Problems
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
                  Example 7.1 • Block Launched by Compressed Spring
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating launch speed and height ascended on a smooth track
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass m = 0.50 kg is pushed against a horizontal spring of stiffness k = 800.0 N/m, compressing it by x = 10.0 cm (0.10 m). The block is released from rest on a frictionless horizontal floor that curves smoothly upward into a vertical frictionless ramp. Take g = 9.8 m/s². Find: (a) The speed of the block as it leaves the spring at x = 0, and (b) The maximum vertical height h reached by the block on the ramp.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Initial Elastic Potential Energy</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    U_s = ½ k x² = 0.5 × (800.0 N/m) × (0.10 m)² = 400.0 × 0.010 = 4.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Solve for Launch Speed at x = 0</span>
                  <p className="text-xs">
                    All spring potential energy converts into block kinetic energy:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    ½ m v² = U_s ⟹ ½ (0.50) v² = 4.0 ⟹ 0.25 v² = 4.0 ⟹ v² = 16.0 ⟹ v = 4.0 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Solve for Maximum Height on Ramp</span>
                  <p className="text-xs">
                    At peak height, kinetic energy converts fully into gravitational potential energy mgh:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    m g h = 4.0 J ⟹ h = 4.0 / (0.50 × 9.8) = 4.0 / 4.9 ≈ 0.816 m = 81.6 cm
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Energy effortlessly transferred from elastic potential (4 J) to kinetic (4 J) to gravitational potential (4 J).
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
                  Example 7.2 • Vertical Spring Drop from Unstretched State
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Why maximum extension is TWICE the static equilibrium extension!
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass m is gently attached to a vertical massless spring of stiffness k while the spring is in its natural unstretched length. The block is then released from rest. (a) What is the maximum extension x_max of the spring? (b) Compare x_max with the static equilibrium extension x_eq.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply Energy Conservation Between Release and Maximum Extension</span>
                  <p className="text-xs">
                    At release, block is at rest (K_i = 0), spring is unstretched (U_s = 0). Take release level as gravitational reference (U_g = 0).
                  </p>
                  <p className="text-xs">
                    At maximum extension x_max, the block momentarily comes to rest (K_f = 0). Gravitational potential is -mg·x_max, and spring potential is ½k(x_max)²:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    E_i = 0 = E_f = - m g x_max + ½ k x_max²
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Solve for Non-Zero Extension x_max</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    ½ k x_max² = m g x_max ⟹ x_max = (2 m g) / k
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Compare with Static Equilibrium Extension</span>
                  <p className="text-xs">
                    In static equilibrium (where the block hangs motionlessly without oscillating), net force is zero: k x_eq = mg ⟹ x_eq = mg / k.
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold">
                    x_max = 2 · x_eq
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Profound Takeaway: A released mass overshoots its equilibrium position by an amount equal to x_eq, oscillating symmetrically with amplitude A = x_eq around the equilibrium center!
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Spring potential energy is negative when compressed."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Compression corresponds to x &lt; 0, but U_s = ½kx² depends on the square! (-x)² = +x², so potential energy is strictly positive for both compression and tension.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Cutting a spring in half halves the spring constant."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                A shorter spring is STIFFER, not softer! Cutting a spring in half DOUBLES its spring constant (k' = 2k).
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 07 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Hooke's Law:</strong> F_s = -kx (restoring toward equilibrium).
            </p>
            <p>
              • <strong>Elastic Potential Energy:</strong> U_s = ½kx² (always non-negative).
            </p>
            <p>
              • <strong>Spring Work:</strong> W_s = ½k(x_i² - x_f²).
            </p>
            <p>
              • <strong>Spring Cutting:</strong> k · L = constant ⟹ halving length doubles stiffness.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to learn the Rate of Energy Transfer?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Power and Efficiency.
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
