import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import { CavendishLabWidget } from './CavendishLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function GravitationalConstantDetailedRead({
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
      {/* ── SECTION 01: NATURE OF G ──────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 01 • Nature &amp; Significance of G
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Universal Constant of Gravitation (G)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          The constant G in Newton's gravitational law is a universal scalar constant of nature. Unlike the acceleration due to gravity g (which changes with location, planet, altitude, and depth), G has the exact same value everywhere across space and time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-[10px] font-mono text-white/40 uppercase block">Numerical Value</span>
            <span className="text-lg font-mono font-bold text-amber-400">6.674 × 10⁻¹¹</span>
            <span className="text-[10px] text-white/50 block">CODATA Recommended</span>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-[10px] font-mono text-white/40 uppercase block">SI Units</span>
            <span className="text-lg font-mono font-bold text-cyan-400">N·m² / kg²</span>
            <span className="text-[10px] text-white/50 block">= m³ / (kg·s²)</span>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 text-center space-y-1">
            <span className="text-[10px] font-mono text-white/40 uppercase block">Dimensional Formula</span>
            <span className="text-lg font-mono font-bold text-emerald-400">[M⁻¹ L³ T⁻²]</span>
            <span className="text-[10px] text-white/50 block">Derived from F·r² / (m₁m₂)</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: CAVENDISH EXPERIMENT ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 02 • Cavendish Torsion Balance
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          "Weighing the Earth": The 1798 Cavendish Experiment
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          Henry Cavendish measured the tiny gravitational attraction between laboratory masses using an ultra-sensitive torsion balance:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80 leading-relaxed">
          <div>• <strong>Apparatus:</strong> A light horizontal wooden rod of length L carrying two identical small lead spheres of mass m is suspended from a thin quartz fiber of torsion constant κ.</div>
          <div>• <strong>Gravitational Couple:</strong> Two large stationary lead spheres of mass M are brought near the small spheres on opposite sides at separation distance d.</div>
          <div>• <strong>Torque Equilibrium:</strong> The gravitational couple produces torque τ_grav = 2 · F · (L/2) = F · L = (G M m / d²) · L. This twists the fiber until balanced by the restoring torque τ_restoring = κ · θ.</div>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-amber-300 text-xs">
            Equilibrium: (G · M · m / d²) · L = κ · θ ⟹ G = (κ · θ · d²) / (M · m · L)
          </div>
        </div>
      </section>

      {/* ── SECTION 03: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-emerald-400">
            Section 03 • Interactive Cavendish Simulation
          </span>
        </div>
        <CavendishLabWidget />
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
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Exemplar 01 • Weighing Earth</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Determining Earth's Mass from G and Surface Gravity g
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> Given g = 9.81 m/s², Earth radius R = 6.371 × 10⁶ m, and G = 6.674 × 10⁻¹¹ N·m²/kg², calculate the total mass M of the Earth.</div>
              <div><strong>Formula:</strong> g = GM / R² ⟹ M = g R² / G.</div>
              <div><strong>Calculation:</strong> M = [9.81 × (6.371 × 10⁶)²] / (6.674 × 10⁻¹¹) = (9.81 × 4.059 × 10¹³) / (6.674 × 10⁻¹¹) ≈ 5.97 × 10²⁴ kg.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: Mass of Earth M_Earth ≈ 5.97 × 10²⁴ kg.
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
              Ready to derive Earth's surface gravity?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Acceleration Due to Gravity on Earth.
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
