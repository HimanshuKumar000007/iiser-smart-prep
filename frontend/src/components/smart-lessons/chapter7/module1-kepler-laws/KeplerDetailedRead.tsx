import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Compass,
  Scale
} from 'lucide-react';
import { KeplerLabWidget } from './KeplerLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function KeplerDetailedRead({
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
      {/* ── SECTION 01: HISTORICAL & PHYSICAL MOTIVATION ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition &amp; Motivation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          From Circular Geocentrism to Elliptical Heliocentrism
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          For over a millennium, classical astronomy assumed celestial bodies moved in uniform circular orbits. However, Tycho Brahe's precision observational data on Mars revealed persistent 8-arcminute discrepancies that circular epicycles could not reconcile. Johannes Kepler deduced that planetary orbits are non-circular, variable-speed trajectories governed by three empirical laws.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Core Foundation: Central Force Motion</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Planetary orbits represent motion under an attractive central force directed toward the Sun. Because the gravitational force vector passes directly through the Sun, the net torque about the Sun is zero, guaranteeing strict conservation of planetary angular momentum.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: KEPLER'S FIRST LAW ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Kepler's First Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Law of Orbits: Elliptical Trajectories
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          Every planet revolves in an elliptical orbit around the Sun, with the Sun situated at one of the two foci of the ellipse (not at the geometric center).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-amber-400">Orbital Geometry Parameters</h4>
            <div className="space-y-1 text-xs text-white/70">
              <div>• <strong>Semi-major axis (a):</strong> Half of the longest diameter.</div>
              <div>• <strong>Semi-minor axis (b):</strong> Related by <span className="font-mono text-amber-300">b = a√(1 - e²)</span>.</div>
              <div>• <strong>Eccentricity (e):</strong> Dimensionless ratio <span className="font-mono text-cyan-300">0 ≤ e &lt; 1</span>.</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-cyan-400">Apsides (Distances of Closest &amp; Farthest Approach)</h4>
            <div className="space-y-1 text-xs text-white/70">
              <div>• <strong>Perihelion (closest):</strong> <span className="font-mono text-emerald-400">r_p = a(1 - e)</span>.</div>
              <div>• <strong>Aphelion (farthest):</strong> <span className="font-mono text-purple-400">r_a = a(1 + e)</span>.</div>
              <div>• <strong>Mean Distance:</strong> <span className="font-mono text-amber-300">(r_p + r_a)/2 = a</span>.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: KEPLER'S SECOND LAW ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Kepler's Second Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Law of Areas: Constant Areal Velocity
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          The line joining the planet to the Sun sweeps out equal areas in equal intervals of time. This signifies that the areal velocity dA/dt of the planet is constant.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center space-y-2">
          <div className="font-mono text-xl sm:text-2xl font-bold text-amber-300">
            dA / dt = L / (2m) = constant
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            Because gravitational force is strictly central (r ∥ F), the torque τ = r × F = 0. Angular momentum L = m(r × v) is rigorously conserved.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1 text-xs text-white/80">
          <span className="text-emerald-400 font-bold block mb-1">Consequence for Orbital Speed:</span>
          <div>At perihelion (distance r_p) and aphelion (distance r_a), velocity is perpendicular to the radius vector:</div>
          <div className="font-mono text-amber-300 text-sm my-1">m · r_p · v_p = m · r_a · v_a ⟹ v_p / v_a = r_a / r_p = (1 + e) / (1 - e)</div>
          <div>Thus, a planet moves fastest at perihelion and slowest at aphelion.</div>
        </div>
      </section>

      {/* ── SECTION 04: KEPLER'S THIRD LAW ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Kepler's Third Law
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Law of Periods: Harmonic Relationship
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          The square of the orbital period T of a planet is directly proportional to the cube of the semi-major axis a of its orbit:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 text-center space-y-2">
          <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-300">
            T² = [ 4π² / (GM) ] · a³
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            For circular orbits of radius r, centripetal balance gives GMm/r² = m(2π/T)² r ⟹ T² = (4π²/GM) r³. Newton proved this holds universally for elliptical orbits when r is replaced by the semi-major axis a.
          </p>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Simulation
          </span>
        </div>
        <KeplerLabWidget />
      </section>

      {/* ── SECTION 06: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Fully Solved Exemplars
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Step-by-Step IISER IAT Worked Examples
        </h2>

        {/* Exemplar 1 */}
        <div className="rounded-2xl bg-[#080C1F] border border-white/10 overflow-hidden">
          <button
            onClick={() => toggleExample(1)}
            className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02]"
          >
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">Exemplar 01 • Orbital Ratio</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Ratio of Aphelion and Perihelion Velocities for an Eccentric Orbit
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> A planet orbits the Sun with eccentricity e = 0.60. Find the ratio of its orbital speed at perihelion to that at aphelion.</div>
              <div><strong>Principle:</strong> Conservation of angular momentum about the central attracting focus: L = m r_p v_p = m r_a v_a.</div>
              <div><strong>Step 1:</strong> Distance at perihelion r_p = a(1 - e) = a(1 - 0.60) = 0.40 a.</div>
              <div><strong>Step 2:</strong> Distance at aphelion r_a = a(1 + e) = a(1 + 0.60) = 1.60 a.</div>
              <div><strong>Step 3:</strong> Equating angular momentum: v_p / v_a = r_a / r_p = (1.60 a) / (0.40 a) = 4.0.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: v_p / v_a = 4.00 (Speed at perihelion is 4 times speed at aphelion).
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
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Exemplar 02 • Period Calculation</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Determining Planetary Semi-Major Axis from Orbital Period
              </h4>
            </div>
            {openExampleId === 2 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 2 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> An asteroid takes 8.0 Earth years to complete one orbit around the Sun. What is its orbital semi-major axis?</div>
              <div><strong>Principle:</strong> Kepler's Third Law normalized to Earth units: (T / 1 yr)² = (a / 1 AU)³.</div>
              <div><strong>Calculation:</strong> a³ = T² = (8.0)² = 64.0 ⟹ a = (64.0)^(1/3) = 4.0 AU.</div>
              <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs">
                Final Result: a = 4.0 AU (Semi-major axis is 4.0 Astronomical Units).
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION 07: COMMON MISCONCEPTIONS ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Common Misconceptions
          </span>
        </div>
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm text-white/80 leading-relaxed">
          <div>• <strong>Sun at Center:</strong> The Sun is NOT at the center of the ellipse; it is located at one of the two foci.</div>
          <div>• <strong>Constant Speed:</strong> Planetary orbital speed is NOT constant; it varies continuously along the orbit, reaching maximum at perihelion.</div>
          <div>• <strong>Third Law Distance:</strong> Kepler's 3rd Law relates period T to the semi-major axis a, NOT to perihelion or aphelion distances.</div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ───────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white">
              Ready to explore Newton's Force Law?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to the Universal Law of Gravitation.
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
