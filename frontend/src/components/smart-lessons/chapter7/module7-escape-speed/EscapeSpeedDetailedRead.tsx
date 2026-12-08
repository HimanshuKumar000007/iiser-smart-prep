import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Shield,
  Lightbulb
} from 'lucide-react';
import { EscapeSpeedLabWidget } from './EscapeSpeedLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function EscapeSpeedDetailedRead({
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
      {/* ── SECTION 01: DEFINITION ───────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 01 • Concept &amp; Energetics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What Is Planetary Escape Speed?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          Escape speed is the minimum initial ballistic speed with which a body must be projected from the surface of a celestial body so that it overcomes the celestial body's gravitational attraction completely and never returns under its own inertia (reaching infinity with non-negative kinetic energy).
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/30 space-y-2">
          <div className="flex items-center gap-2 text-emerald-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-emerald-400" />
            <span>Energy Threshold Principle</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Escape speed is purely an energetic threshold, NOT a special force. It represents the speed where initial kinetic energy exactly balances the negative gravitational potential binding energy.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: DERIVATION OF ESCAPE SPEED ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 02 • Energy Conservation Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Deriving v_esc via Mechanical Energy Conservation
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          Let a projectile of mass m be projected from the surface of a planet (mass M, radius R) with initial speed v_esc:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 text-center space-y-3 font-mono">
          <div className="text-xs text-white/60">
            1. Total Initial Mechanical Energy at Surface:
          </div>
          <div className="text-base sm:text-lg text-white">
            E_initial = K + U = ½ m v_esc² - GMm / R
          </div>
          <div className="text-xs text-white/60 pt-1">
            2. For critical escape, speed at infinity is v_∞ = 0, and U(∞) = 0:
          </div>
          <div className="text-base sm:text-lg text-emerald-400 font-bold">
            E_final = 0 + 0 = 0
          </div>
          <div className="text-xs text-white/60 pt-1">
            3. By Conservation of Mechanical Energy (E_initial = E_final):
          </div>
          <div className="text-xl sm:text-2xl text-amber-300 font-bold py-1">
            v_esc = √(2GM / R) = √(2 g₀ R)
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs text-white/80">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-cyan-400 font-bold font-mono block">Numerical Earth Value:</span>
            <div>Taking g₀ = 9.807 m/s² and R = 6.371 × 10⁶ m:</div>
            <div className="font-mono text-emerald-300 text-sm my-1">v_esc = √(2 × 9.807 × 6.371 × 10⁶) ≈ 11,186 m/s ≈ 11.2 km/s</div>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-amber-400 font-bold font-mono block">Universal Key Properties:</span>
            <div>• <strong>Mass Independence:</strong> Independent of mass m of the projectile.</div>
            <div>• <strong>Angle Independence:</strong> Independent of launch angle θ (neglecting atmospheric drag).</div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 03 • Interactive Trajectory Simulator
          </span>
        </div>
        <EscapeSpeedLabWidget />
      </section>

      {/* ── SECTION 04: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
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
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Exemplar 01 • Altitude Escape</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Escape Speed from an Orbital Altitude of h = R
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> What is the escape speed of an object from an altitude h = R above Earth's surface (where v_e ≈ 11.2 km/s is surface escape speed)?</div>
              <div><strong>Formula:</strong> v_esc(r) = √(2GM / r). At h = R, radial distance is r = R + h = 2R.</div>
              <div><strong>Calculation:</strong> v_esc(2R) = √(2GM / 2R) = (1 / √2) √(2GM / R) = v_e / √2 = 11.2 / 1.414 ≈ 7.92 km/s.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: v_esc(2R) ≈ 7.92 km/s (Notice: this equals the circular orbital speed at Earth's surface!).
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
              Ready to launch artificial Earth satellites?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Earth Satellites.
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
