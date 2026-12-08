import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Disc,
  Lightbulb
} from 'lucide-react';
import { SatellitesLabWidget } from './SatellitesLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SatellitesDetailedRead({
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
      {/* ── SECTION 01: CIRCULAR ORBITAL SPEED ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Circular Orbital Kinematics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Earth Satellites Maintain Stable Orbits
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          An artificial satellite is an object launched into space that continually revolves around Earth in a stable trajectory. The satellite is in perpetual free fall toward Earth, but because of its high tangential horizontal speed, the curvature of its falling path exactly matches the spherical curvature of the planet below.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 text-center space-y-2">
          <div className="text-xs text-white/60 font-mono">Centripetal Force = Gravitational Attraction:</div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-300">
            m v_o² / r = GMm / r² ⟹ v_o = √(GM / r) = √(GM / (R + h))
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            where r = R + h is the orbital radius measured strictly from Earth's center. For an orbit grazing Earth's surface (h ≈ 0): v_o = √(g₀R) ≈ 7.92 km/s.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: ORBITAL PERIOD ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Orbital Period &amp; Kepler Compatibility
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Time Period of Revolution
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          The time T required for a satellite to complete one full revolution is the orbital circumference divided by orbital speed:
        </p>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80 font-mono">
          <div>T = 2πr / v_o = 2πr / √(GM/r) = 2π√(r³ / GM) = 2π√((R+h)³ / (g₀ R²))</div>
          <p className="text-white/70 font-sans text-xs">
            Notice that squaring both sides gives <span className="font-mono text-amber-300">T² = (4π²/GM) r³</span>, rigorously recovering Kepler's Third Law from Newtonian principles! Near Earth's surface: T₀ ≈ 84.3 minutes.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: GEOSTATIONARY SATELLITES ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Geostationary Orbits (GEO)
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Exact Conditions for a Geostationary Satellite
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          A geostationary satellite appears permanently fixed at the same point in the sky relative to an observer on Earth. To achieve this, it must satisfy four mandatory conditions:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-amber-400 font-bold font-mono">1. Equatorial Plane:</span>
            <p>Orbit must lie strictly in Earth's equatorial plane (inclination i = 0°).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-cyan-400 font-bold font-mono">2. Sense of Rotation:</span>
            <p>Must rotate from West to East (prograde), matching Earth's axial spin.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-emerald-400 font-bold font-mono">3. Sidereal Period:</span>
            <p>Period must equal exactly one sidereal day: T ≈ 23h 56m 4s (86,164 s).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="text-purple-400 font-bold font-mono">4. Unique Height:</span>
            <p>Orbital radius r_GEO ≈ 42,164 km, corresponding to altitude h ≈ 35,786 km.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Interactive Satellite Orbit Simulator
          </span>
        </div>
        <SatellitesLabWidget />
      </section>

      {/* ── SECTION 05: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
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
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Exemplar 01 • LEO Speed &amp; Period</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Speed and Period of the International Space Station (h = 400 km)
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> Calculate the orbital speed and period of the ISS orbiting at altitude h = 400 km (Earth radius R = 6371 km, GM = 3.986 × 10¹⁴ m³/s²).</div>
              <div><strong>Step 1:</strong> Radial distance r = R + h = 6371 + 400 = 6771 km = 6.771 × 10⁶ m.</div>
              <div><strong>Step 2:</strong> Orbital speed v_o = √(GM / r) = √[(3.986 × 10¹⁴) / (6.771 × 10⁶)] = √[5.887 × 10⁷] ≈ 7,673 m/s ≈ 7.67 km/s.</div>
              <div><strong>Step 3:</strong> Period T = 2πr / v_o = (2 × 3.1416 × 6.771 × 10⁶) / 7673 ≈ 5546 s ≈ 92.4 minutes (~1.54 hours).</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: v_orbit ≈ 7.67 km/s; Period T ≈ 92.4 minutes.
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
              Ready for the grand climax: Orbital Energy Triad?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to Energy of an Orbiting Satellite.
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
