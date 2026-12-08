import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Network,
  Award,
  Lightbulb,
  AlertTriangle
} from 'lucide-react';
import { SatelliteEnergyLabWidget } from './SatelliteEnergyLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
  allModulesCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export function SatelliteEnergyDetailedRead({
  isCompleted,
  onToggleComplete,
  allModulesCompleted,
  onNavigate
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: TOTAL MECHANICAL ENERGY ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 01 • Kinetic &amp; Potential Energy Formulations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Total Mechanical Energy of an Orbiting Satellite
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          A satellite orbiting Earth possesses both kinetic energy due to its orbital speed and gravitational potential energy due to its position in Earth's gravitational potential well.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs text-white/80">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <span className="text-emerald-400 font-bold font-mono text-sm block">1. Orbital Kinetic Energy (K &gt; 0)</span>
            <p>From circular centripetal equilibrium: m v_o² / r = GMm / r² ⟹ m v_o² = GMm / r:</p>
            <div className="font-mono text-emerald-300 text-sm font-bold my-1">
              K = ½ m v_o² = +GMm / (2r)
            </div>
            <p className="text-[11px] text-white/60">Kinetic energy is strictly positive and inversely proportional to orbital radius r.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="text-rose-400 font-bold font-mono text-sm block">2. Gravitational Potential Energy (U &lt; 0)</span>
            <p>With reference level U = 0 defined at infinite separation:</p>
            <div className="font-mono text-rose-300 text-sm font-bold my-1">
              U(r) = -GMm / r
            </div>
            <p className="text-[11px] text-white/60">Potential energy is strictly negative and twice the magnitude of kinetic energy!</p>
          </div>
        </div>

        {/* Total Mechanical Energy Formulation */}
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-violet-500/30 text-center space-y-2">
          <div className="text-xs text-white/60 font-mono">Total Mechanical Energy E = K + U:</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-violet-300">
            E = GMm / (2r) - GMm / r = -GMm / (2r)
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            The negative total energy (E &lt; 0) is the universal criterion that the satellite is in a <strong>closed, gravitationally bound orbit</strong>. If E ≥ 0, the trajectory would be an open parabola or hyperbola escaping Earth completely.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: THE FUNDAMENTAL ENERGY TRIAD ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 02 • The Universal Energy Triad
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Circular Orbit Triad Identities: K = -E, U = 2E, U = -2K
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          Comparing the three mathematical energy equations yields three exact algebraic identities that every IISER IAT student must master:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-xs font-mono">
          <div className="p-4 rounded-xl bg-[#040611] border border-emerald-500/30 space-y-1">
            <span className="text-emerald-400 font-bold block text-sm">Identity 1</span>
            <span className="text-white text-base font-bold block">K = -E</span>
            <span className="text-white/50 text-[10px]">Kinetic energy equals negative of total energy</span>
          </div>

          <div className="p-4 rounded-xl bg-[#040611] border border-rose-500/30 space-y-1">
            <span className="text-rose-400 font-bold block text-sm">Identity 2</span>
            <span className="text-white text-base font-bold block">U = 2E</span>
            <span className="text-white/50 text-[10px]">Potential energy is twice the total energy</span>
          </div>

          <div className="p-4 rounded-xl bg-[#040611] border border-amber-500/30 space-y-1">
            <span className="text-amber-400 font-bold block text-sm">Identity 3</span>
            <span className="text-white text-base font-bold block">U = -2K</span>
            <span className="text-white/50 text-[10px]">Potential energy is negative twice kinetic energy</span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200/90 leading-relaxed">
          <strong className="text-amber-400 font-mono block text-xs mb-0.5">Binding Energy (E_b):</strong>
          The minimum energy required to completely remove the satellite from its orbit to infinity is its binding energy:
          <span className="font-mono text-white text-xs block my-0.5">E_b = -E = +GMm / (2r) = +K</span>
        </div>
      </section>

      {/* ── SECTION 03: CIRCULAR VS ELLIPTICAL CAUTION ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 03 • Circular vs Elliptical Orbit Energetics
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80 leading-relaxed">
          <span className="text-cyan-400 font-bold font-mono text-sm block">
            Critical Physical Distinction (Never Confuse):
          </span>
          <div>
            • <strong>For Circular Orbits:</strong> Radius r is constant. Hence K, U, and E are all constant at every point in the orbit, and K = -E holds at every instant.
          </div>
          <div>
            • <strong>For Elliptical Orbits:</strong> Total mechanical energy is constant and depends exclusively on the semi-major axis a: <span className="font-mono text-amber-300">E = -GMm / (2a)</span>. However, the radial distance r varies continuously. As a result, <em>instantaneous K and U oscillate continuously</em> (via the Vis-Viva relation <span className="font-mono text-cyan-300">v² = GM(2/r - 1/a)</span>), exchanging kinetic and potential energy throughout the orbit! The instantaneous identity K = -E holds ONLY at the two points where r = a.
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
            Section 04 • Interactive Energy Triad Simulator
          </span>
        </div>
        <SatelliteEnergyLabWidget />
      </section>

      {/* ── SECTION 05: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-violet-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-violet-400">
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
              <span className="text-[10px] font-mono font-bold text-violet-400 uppercase">Exemplar 01 • Orbital Transfer Energy</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Energy Required to Transfer a Satellite to a Higher Circular Orbit
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> A satellite of mass m = 500 kg is in a circular orbit of radius r₁ = 2R. How much external energy must be supplied to move it to a circular orbit of radius r₂ = 3R (where R = 6.4 × 10⁶ m and g = 9.8 m/s²)?</div>
              <div><strong>Method:</strong> Energy required equals the change in total mechanical energy: ΔE = E₂ - E₁.</div>
              <div><strong>Step 1:</strong> Initial energy E₁ = -GMm / (2r₁) = -GMm / (4R).</div>
              <div><strong>Step 2:</strong> Final energy E₂ = -GMm / (2r₂) = -GMm / (6R).</div>
              <div><strong>Step 3:</strong> ΔE = E₂ - E₁ = (-GMm / 6R) - (-GMm / 4R) = GMm / R (1/4 - 1/6) = GMm / (12R) = (mgR) / 12.</div>
              <div><strong>Numerical Value:</strong> ΔE = (500 × 9.8 × 6.4 × 10⁶) / 12 = (3.136 × 10¹⁰) / 12 ≈ 2.61 × 10⁹ J = 2.61 GJ.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: Required Energy ΔE = (mgR) / 12 ≈ 2.61 GJ.
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── CHAPTER 07 GRAND COMPLETION ──────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center gap-2 justify-center sm:justify-start">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="text-sm sm:text-base font-bold text-white">
                {allModulesCompleted
                  ? 'Chapter 07 Complete: Gravitation Mastered!'
                  : "You've reached the final module of Chapter 07."}
              </h4>
            </div>
            <p className="text-xs text-white/50">
              {allModulesCompleted
                ? 'All 9 gravitation modules verified. Advance to Mechanical Properties of Solids.'
                : 'Mark this module complete, or review prior lessons to complete Chapter 07.'}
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

            <button
              onClick={() => onNavigate?.('lesson_reader:phy_mech_solid')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ch 08: Mechanical Properties of Solids</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
