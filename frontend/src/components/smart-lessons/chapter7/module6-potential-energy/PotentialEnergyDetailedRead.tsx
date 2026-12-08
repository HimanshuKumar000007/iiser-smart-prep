import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Zap,
  Lightbulb
} from 'lucide-react';
import { PotentialEnergyLabWidget } from './PotentialEnergyLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function PotentialEnergyDetailedRead({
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
      {/* ── SECTION 01: DEFINITION & INFINITY DATUM ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Definition &amp; Reference Datum
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Gravitational Potential Energy Beyond Near-Surface "mgh"
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          In introductory physics, potential energy is written as U = mgh. However, this is strictly a local approximation valid only when elevation changes h are negligible compared to Earth's radius (h &lt;&lt; R). On astronomical scales, where gravitational force varies as 1/r², we must integrate the variable gravitational work.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Gravitational Potential Energy</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            The gravitational potential energy U(r) of a two-body system is defined as the work done by an external agent in bringing the masses from an infinite separation (where interaction vanishes, U(∞) = 0) to their current separation r without accelerating them.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: DERIVATION OF U = -GMm/r ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Calculus Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Deriving U(r) via Definite Work Integration
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          The attractive gravitational force on mass m at distance x from source mass M is F_g = -GMm/x² (directed inwards). An external agent must exert F_ext = +GMm/x² to move the mass quasi-statically without acceleration:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center space-y-2">
          <div className="font-mono text-xl sm:text-2xl font-bold text-amber-300">
            U(r) = ∫ [ GMm / x² ] dx = -GMm / r
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            The negative sign is physically fundamental: it proves the system is gravitationally <strong>bound</strong>. An external agent must do positive work to separate the masses back to infinity.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: RECOVERING mgh ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Work Done Raising Mass to Height h
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Exact Work Done and the Recovery of Near-Surface "mgh"
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          Consider lifting a mass m from Earth's surface (r₁ = R) to an altitude h (r₂ = R + h). The change in potential energy is:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80 font-mono">
          <div>ΔU = U(R+h) - U(R) = -GMm / (R+h) - [ -GMm / R ] = GMm · [ 1/R - 1/(R+h) ]</div>
          <div className="text-cyan-300 text-sm my-1">
            ΔU = GMm·h / [ R(R+h) ] = [ (GM/R²) · m · h ] / [ 1 + h/R ] = (mgh) / [ 1 + h/R ]
          </div>
          <p className="text-white/70 font-sans text-xs">
            When height is small compared to Earth's radius (<span className="font-mono text-amber-300">h &lt;&lt; R</span>), the denominator <span className="font-mono">(1 + h/R) → 1</span>, recovering precisely: <strong className="text-emerald-400 font-mono">ΔU ≈ mgh</strong>!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Interactive Potential Well Simulation
          </span>
        </div>
        <PotentialEnergyLabWidget />
      </section>

      {/* ── SECTION 05: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Fully Solved Exemplars
          </span>
        </div>

        {/* Exemplar 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">Exemplar 01 • Work Calculation</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Work Done in Lifting a Mass to Height h = R
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> Calculate the work done in elevating a satellite of mass m from Earth's surface to an altitude h = R (where R is Earth radius and g is surface gravity).</div>
              <div><strong>Formula:</strong> W = ΔU = mgh / (1 + h/R).</div>
              <div><strong>Substitution:</strong> For h = R: W = mgR / (1 + R/R) = mgR / 2 = ½ mgR.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: W = ½ mgR (Notice: naive mgh would incorrectly predict mgR, overestimating the true work by 100%!).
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
              Ready to calculate escape velocity?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Escape Speed.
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
