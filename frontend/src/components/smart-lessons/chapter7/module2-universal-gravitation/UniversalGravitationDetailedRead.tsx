import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  Lightbulb,
  Scale
} from 'lucide-react';
import { UniversalGravitationLabWidget } from './UniversalGravitationLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function UniversalGravitationDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 01 • Physical Intuition &amp; Unified Mechanics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Unifying Terrestrial Fall and Celestial Orbit
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
          Newton's revolutionary insight was that the force pulling an apple toward the ground is the exact same fundamental interaction keeping the Moon in orbit around the Earth. Gravity is universal: every particle with mass attracts every other particle with mass across the universe.
        </p>

        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-cyan-500/5 to-transparent border border-cyan-500/30 space-y-2">
          <div className="flex items-center gap-2 text-cyan-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span>Newton's Apple-Moon Thought Experiment</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Earth's surface acceleration is g ≈ 9.8 m/s². The Moon orbits at radius r ≈ 60 R_Earth. If gravity weakens as 1/r², the Moon's centripetal acceleration should be g / 60² ≈ 9.8 / 3600 ≈ 0.00272 m/s². Calculating v²/r from the Moon's 27.3-day period yields exactly 0.00272 m/s², proving the inverse-square law.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL FORMULATION ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 02 • Newton's Universal Law of Gravitation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          The Inverse-Square Force Law
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
          For two point masses m₁ and m₂ separated by a center-to-center distance r, the mutual attractive gravitational force has magnitude:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 text-center space-y-2">
          <div className="font-mono text-xl sm:text-2xl font-bold text-cyan-300">
            F = G · m₁ · m₂ / r²
          </div>
          <p className="text-xs text-white/70 max-w-xl mx-auto">
            where G ≈ 6.674 × 10⁻¹¹ N·m²/kg² is the universal gravitational constant.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs text-white/80">
          <h4 className="text-xs font-mono font-bold uppercase text-amber-400">Vector Formulation &amp; Newton's Third Law</h4>
          <p>
            Let r₁ and r₂ be the position vectors of m₁ and m₂. The force F₁₂ exerted on m₂ by m₁ is:
          </p>
          <div className="font-mono text-cyan-300 text-sm my-1">
            F₁₂ = - [ G m₁ m₂ / r² ] r₁₂ = - [ G m₁ m₂ / |r₂ - r₁|³ ] (r₂ - r₁)
          </div>
          <p>
            Because the interaction is mutual, F₂₁ = -F₁₂. Gravitational forces constitute an action–reaction pair acting on two distinct bodies along the line joining their centers.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: SHELL THEOREM ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 03 • Superposition &amp; Newton's Shell Theorems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Gravitational Field of Spherical Shells
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-white/80">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-emerald-400 font-bold font-mono block">Theorem 1: Exterior Attraction</span>
            <p className="leading-relaxed">
              A uniform spherical shell of mass M attracts an external particle at distance r ≥ R as if the entire mass of the shell were concentrated at its geometric center: F = GMm / r².
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-rose-400 font-bold font-mono block">Theorem 2: Interior Cancellation</span>
            <p className="leading-relaxed">
              Inside a uniform hollow spherical shell (r &lt; R), the gravitational forces from opposing shell sectors cancel out completely due to the inverse-square law, resulting in F_net = 0 everywhere inside!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE SIMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-cyan-400">
            Section 04 • Interactive Simulation
          </span>
        </div>
        <UniversalGravitationLabWidget />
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
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Exemplar 01 • Superposition</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Net Gravitational Force on a Mass at the Center of an Equilateral Triangle
              </h4>
            </div>
            {openExampleId === 1 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 1 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> Three identical point masses M are placed at the vertices of an equilateral triangle of side L. What is the net gravitational force on a test mass m placed at the centroid of the triangle?</div>
              <div><strong>Principle:</strong> Vector superposition of gravitational forces: F_net = F₁ + F₂ + F₃.</div>
              <div><strong>Analysis:</strong> The centroid is equidistant from all three vertices at distance r = L / √3. Each vertex exerts an attractive force of magnitude F₀ = GMm / r² toward that vertex.</div>
              <div><strong>Vector Sum:</strong> The three force vectors are separated by mutual angles of 120° (2π/3 rad) in a plane. The vector sum of three equal coplanar vectors oriented at 120° intervals is identically zero: F_net = 0.</div>
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                Final Result: F_net = 0 N (By spatial three-fold rotational symmetry).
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
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">Exemplar 02 • Distance Scaling</span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Effect of Changing Separation on Gravitational Attraction
              </h4>
            </div>
            {openExampleId === 2 ? <ChevronUp className="w-4 h-4 text-white/60" /> : <ChevronDown className="w-4 h-4 text-white/60" />}
          </button>

          {openExampleId === 2 && (
            <div className="p-4 sm:p-6 border-t border-white/10 space-y-3 text-xs sm:text-sm text-white/80 bg-[#040611]/60 leading-relaxed font-heading">
              <div><strong>Problem:</strong> If the distance between two masses is halved while one mass is doubled and the other mass is tripled, by what factor does the mutual gravitational force change?</div>
              <div><strong>Formula:</strong> F = G m₁ m₂ / r².</div>
              <div><strong>Substitution:</strong> F_new = G (2 m₁) (3 m₂) / (r / 2)² = (6 G m₁ m₂) / (r² / 4) = 6 × 4 × (G m₁ m₂ / r²) = 24 F_initial.</div>
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs">
                Final Result: The force increases by a factor of 24.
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
              Ready to examine the constant G?
            </h4>
            <p className="text-xs text-white/50">
              Mark this module complete and proceed to the Gravitational Constant (G).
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
