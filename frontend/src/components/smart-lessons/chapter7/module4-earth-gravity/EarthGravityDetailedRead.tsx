import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Globe,
  Lightbulb
} from 'lucide-react';
import { EarthGravityLabWidget } from './EarthGravityLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function EarthGravityDetailedRead({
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
      {/* ── SECTION 01: DERIVATION OF g ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 01 • Derivation of Surface Acceleration g
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Acceleration Due to Gravity on Earth's Surface
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          Consider a test object of mass m resting on or near the surface of Earth (mass M, radius R). By Newton's Shell Theorem, Earth attracts the object as if Earth's entire mass were concentrated at its center:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-violet-500/20 text-center space-y-2">
          <div className="font-mono text-xl sm:text-2xl font-bold text-violet-300">
            F = GMm / R² = m · g ⟹ g = GM / R²
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            The mass m of the falling object cancels out completely. In vacuum, all bodies—regardless of mass, size, or density—experience the exact same gravitational acceleration g.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80">
          <h4 className="text-xs font-mono font-bold uppercase text-amber-400">Density Formulation</h4>
          <p>
            Modeling Earth as a uniform sphere of density ρ and volume V = (4/3)πR³, mass M = (4/3)πR³ρ. Substituting into g:
          </p>
          <div className="font-mono text-cyan-300 text-sm my-1">
            g = [ G · (4/3)π R³ ρ ] / R² = (4/3) π G ρ R
          </div>
          <p>
            Notice: If two planets have the same mean density, their surface gravities are directly proportional to their radii (g ∝ R).
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MASS VS WEIGHT ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 02 • Invariant Mass vs Variable Weight
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Mass (Scalar kg) Versus Weight (Vector N)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-white/80">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-cyan-400 font-bold font-mono block">Inertial Mass (m)</span>
            <p className="leading-relaxed">
              Intrinsic scalar measure of matter and resistance to acceleration. Invariable across the universe; measured in kilograms (kg) using an inertial or equal-arm beam balance.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono block">Weight (W = m g)</span>
            <p className="leading-relaxed">
              Downwards gravitational force exerted on the body by the local planet. Variable depending on local g; measured in newtons (N) using a spring scale.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 03 • Interactive Planetary Gravity Simulator
          </span>
        </div>
        <EarthGravityLabWidget />
      </section>

      {/* ── SECTION 04: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 04 • Fully Solved Exemplars
          </span>
        </div>

        {/* Exemplar 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-violet-400 uppercase">Exemplar 01 • Planetary Scaling</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Comparing Surface Gravity of Earth and Moon
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> The mass of the Moon is 1/81 of Earth's mass, and its radius is 1/3.7 of Earth's radius. If g on Earth is 9.8 m/s², find g on the Moon.</div>
              <div><strong>Formula:</strong> g_moon / g_earth = (M_moon / M_earth) / (R_moon / R_earth)².</div>
              <div><strong>Calculation:</strong> g_moon / 9.8 = (1 / 81) / (1 / 3.7)² = (3.7)² / 81 = 13.69 / 81 ≈ 0.169.</div>
              <div><strong>Value:</strong> g_moon = 0.169 × 9.8 ≈ 1.66 m/s² (approximately 1/6 of Earth's gravity).</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: g_Moon ≈ 1.66 m/s² (~ g_Earth / 6).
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
              Ready to see how gravity changes with height and depth?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Gravity Above and Below Earth's Surface.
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
