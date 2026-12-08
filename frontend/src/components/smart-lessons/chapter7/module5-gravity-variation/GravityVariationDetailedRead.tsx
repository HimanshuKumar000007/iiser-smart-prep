import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { GravityVariationLabWidget } from './GravityVariationLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function GravityVariationDetailedRead({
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
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: WHY DOES g VARY? ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 01 • Physical Mechanisms of Variation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Does Gravitational Acceleration Change With Position?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          The surface acceleration g₀ = GM/R² ≈ 9.81 m/s² is not a cosmic constant. Because gravity is an inverse-square force and Earth's mass distribution is distributed across a finite volume, gravitational acceleration changes dramatically as one moves above the atmosphere or descends into Earth's interior.
        </p>
      </section>

      {/* ── SECTION 02: VARIATION WITH ALTITUDE (EXACT VS APPROXIMATE) ─────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 02 • Variation of Gravity with Altitude
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Exact Inverse-Square Law vs Linear Approximation
        </h2>

        {/* Exact Altitude Box */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-rose-400">
              1. Exact Formula (Valid for ANY Altitude h ≥ 0)
            </span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Universal Validity
            </span>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-rose-300 text-center py-2">
            g(h) = GM / (R + h)² = g₀ · [ R / (R + h) ]²
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Because radial distance from Earth's center is r = R + h, gravity falls off strictly as 1/(R+h)². At h = R (one Earth radius above surface), g = g₀ / (1 + 1)² = g₀ / 4 = 0.25 g₀. At h = 2R, g = g₀ / 9.
          </p>
        </div>

        {/* Binomial Approximation Box */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-amber-400">
              2. First-Order Binomial Approximation (Valid ONLY for h &lt;&lt; R)
            </span>
            <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              h &lt;&lt; R (e.g. h &lt; 300 km)
            </span>
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Rewriting the exact formula as g(h) = g₀ (1 + h/R)⁻² and applying the binomial theorem (1 + x)ⁿ ≈ 1 + nx for |x| &lt;&lt; 1:
          </p>
          <div className="font-mono text-lg sm:text-xl font-bold text-amber-300 text-center py-1">
            g(h) ≈ g₀ · [ 1 - 2h / R ]
          </div>
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200/90 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong>Catastrophic Misapplication Warning:</strong> Never use g ≈ g₀(1 - 2h/R) when h is a significant fraction of R! For example, at h = R, the linear approximation absurdly predicts g ≈ g₀(1 - 2) = -g₀ (negative gravity!), whereas the real value is +g₀/4.
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: VARIATION WITH DEPTH ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 03 • Variation of Gravity with Depth
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Uniform-Density Interior Model
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          At a depth d below Earth's surface (distance r = R - d from center), the outer spherical shell of thickness d exerts <strong>zero net gravitational force</strong> by Newton's Second Shell Theorem. Only the inner core of radius r attracts the object.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-indigo-500/30 space-y-3">
          <div className="text-xs font-mono font-bold uppercase text-indigo-400">
            Mathematical Derivation via Enclosed Mass
          </div>
          <div className="space-y-1.5 text-xs text-white/80 leading-relaxed">
            <div>1. Under the assumption of uniform planetary density ρ = M / [(4/3)πR³], the enclosed mass inside radius r is:</div>
            <div className="font-mono text-cyan-300 text-sm my-1">
              M_enc(r) = (4/3)π r³ ρ = M · (r / R)³ = M · [ (R - d) / R ]³
            </div>
            <div>2. Applying Newton's gravitational law to the enclosed mass:</div>
            <div className="font-mono text-indigo-300 text-base sm:text-lg my-1 text-center font-bold">
              g(d) = G · M_enc / r² = [ G · M (r/R)³ ] / r² = (GM / R³) · r = g₀ · (r / R) = g₀ · [ 1 - d / R ]
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80">
          <h4 className="text-xs font-mono font-bold uppercase text-emerald-400">Gravity at Earth's Center (d = R, r = 0)</h4>
          <p>
            At the center of Earth, d = R ⟹ g(R) = g₀ (1 - 1) = 0 m/s². By complete spherical symmetry, gravitational pulls from all opposing directions cancel out entirely.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 text-[11px] font-mono text-amber-200">
            Important Distinction: While acceleration g = 0 at the center, gravitational potential V is NOT zero! The potential is at its deepest minimum: V(0) = -1.5 GM/R.
          </div>
        </div>
      </section>

      {/* ── SECTION 04: COMPARISON ALTITUDE VS DEPTH ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 04 • High-Yield IISER Comparison Rule
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-transparent border border-amber-500/30 space-y-2 text-xs text-white/90 leading-relaxed">
          <span className="font-bold text-amber-300 font-mono text-sm block">
            ★ The 2:1 Fractional Loss Ratio (for small h and d):
          </span>
          <div>• Fractional reduction at small height h: <span className="font-mono text-amber-300">Δg / g₀ = 2h / R</span>.</div>
          <div>• Fractional reduction at depth d: <span className="font-mono text-cyan-300">Δg / g₀ = d / R</span>.</div>
          <div>
            • Therefore: <strong className="text-emerald-400">For small distances, the decrease in g at altitude h equals the decrease in g at depth d = 2h</strong>.
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 05 • Interactive Simulation
          </span>
        </div>
        <GravityVariationLabWidget />
      </section>

      {/* ── SECTION 06: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-rose-400">
            Section 06 • Fully Solved Exemplars
          </span>
        </div>

        {/* Exemplar 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">Exemplar 01 • Altitude Calculation</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Finding Altitude Where Gravity Drops to One-Ninth of Surface Value
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> At what height h above Earth's surface does the acceleration due to gravity become g₀ / 9? (R = radius of Earth).</div>
              <div><strong>Method:</strong> Use the exact formula g(h) = g₀ [R / (R + h)]².</div>
              <div><strong>Calculation:</strong> g₀ / 9 = g₀ [R / (R + h)]² ⟹ [R / (R + h)]² = 1/9 ⟹ R / (R + h) = 1/3 ⟹ R + h = 3R ⟹ h = 2R.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: h = 2R (Altitude must equal two Earth radii, ~12,742 km).
              </div>
            </div>
          )}
        </div>

        {/* Exemplar 2 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(2)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase">Exemplar 02 • Depth Calculation</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Weight of a Body at Half-Way to Earth's Center
              </h4>
            </div>
            {openExampleId === 2 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 2 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> A body weighs 200 N on Earth's surface. What will it weigh at a depth d = R / 2 below the surface under the uniform-density model?</div>
              <div><strong>Formula:</strong> g(d) = g₀ (1 - d/R) ⟹ W(d) = W₀ (1 - d/R).</div>
              <div><strong>Calculation:</strong> W(d) = 200 × (1 - (R/2)/R) = 200 × (1 - 0.5) = 200 × 0.5 = 100 N.</div>
              <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 font-mono text-xs">
                Final Result: W = 100 N (The weight is halved).
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ───────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white">
              Ready to explore Gravitational Potential Energy?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Gravitational Potential Energy.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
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
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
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
