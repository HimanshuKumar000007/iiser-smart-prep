import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MicroscopicConductorLab } from './MicroscopicConductorLab';
import {
  Compass,
  ArrowRight,
  Activity,
  Layers,
  Sparkles,
  Zap,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

export const CurrentsInConductorsDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 02 • Microscopic Transport Physics
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 16 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Electric Currents in Conductors
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Microscopic structure of metallic conductors, isotropic thermal scattering versus directional drift, and resolving the paradox of instantaneous electrical signaling.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Thermal Motion <InlineMath math="v_{\text{th}} \sim 10^5\text{ m/s}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Drift Velocity <InlineMath math="v_d \sim 10^{-4}\text{ m/s}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Signal Wave <InlineMath math="c \sim 10^8\text{ m/s}" />
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 01 — PHYSICAL INTUITION                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Microscopic Architecture of a Metallic Conductor
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In a solid metallic conductor (such as copper, silver, or aluminium), valence electrons are not bound to individual parent atoms. Instead, the valence atomic orbitals overlap across the crystal lattice, delocalizing the electrons into a collective <strong className="text-white">conduction electron gas</strong> (or Fermi sea) with immense number density:
        </p>

        <BlockMath math="n \approx 10^{28} \text{ to } 10^{29} \text{ electrons per m}^3" />

        <p className="text-sm sm:text-base text-slate-300">
          The remaining positively charged atomic cores (nuclei plus core bound electrons) remain fixed in periodic equilibrium positions on the crystal lattice, executing small-amplitude thermal oscillations around their lattice sites.
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — THERMAL MOTION VS DRIFT                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Equilibrium Mechanics
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Thermal Agitation & Why Isolated Conductors Carry Zero Current
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            At room temperature (<InlineMath math="T \approx 300\text{ K}" />), free electrons possess substantial thermal kinetic energy. According to classical equipartition:
          </p>
          <BlockMath math="\frac{1}{2} m v_{\text{th}}^2 = \frac{3}{2} k_B T \implies v_{\text{th}} = \sqrt{\frac{3 k_B T}{m}} \approx 10^5 \text{ m/s}" />
          <p>
            Despite racing at astronomical speeds exceeding <InlineMath math="100\text{ km/s}" />, conduction electrons undergo frequent collisions with vibrating lattice ions (every <InlineMath math="\sim 10^{-14}\text{ s}" /> after traveling a mean free path <InlineMath math="\lambda \sim 10^{-8}\text{ m}" />).
          </p>
          <p>
            Because each collision randomizes the velocity vector in all directions with equal probability, the velocity distribution is completely isotropic in three dimensions:
          </p>
          <BlockMath math="\langle \vec{u} \rangle = \frac{1}{N} \sum_{i=1}^N \vec{u}_i = \vec{0}" />
          <p className="text-emerald-400 font-semibold">
            For every electron moving rightward across an imaginary cross-section, another electron moves leftward with the same speed. Consequently, the net rate of charge transport across any section is strictly zero, and an isolated conductor in thermal equilibrium carries zero electric current.
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — ACTION OF AN APPLIED ELECTRIC FIELD                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Dynamical Response
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Establishment of Steady Drift Motion Under an Applied Field
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          When an external electric field <InlineMath math="\vec{E}" /> is applied along the conductor, every electron experiences an electrostatic force:
        </p>
        <BlockMath math="\vec{F} = -e \vec{E}" />
        <p className="text-sm sm:text-base text-slate-300">
          This force accelerates the electron in the direction opposite to <InlineMath math="\vec{E}" /> with acceleration <InlineMath math="\vec{a} = -e\vec{E}/m" />. Between collisions, electrons gain a small incremental velocity component along <InlineMath math="-\vec{E}" />. Although subsequent lattice collisions scatter the electrons randomly, the constant field continuously re-accelerates them.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          The net outcome is that the chaotic thermal trajectory develops a tiny, persistent average directional migration known as the <strong className="text-white">drift velocity (<InlineMath math="\vec{v}_d" />)</strong>, typically of order <InlineMath math="10^{-4}\text{ m/s} = 0.1\text{ mm/s}" />.
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — THE THREE SPEEDS OF CONDUCTION                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Tripartite Velocity Paradigm
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Comparing the Three Fundamental Speeds in Electrical Conduction
        </h3>

        <div className="overflow-x-auto my-4">
          <table className="w-full text-left text-xs sm:text-sm border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-800 text-slate-200">
              <tr>
                <th className="p-3 border-b border-slate-700">Velocity Type</th>
                <th className="p-3 border-b border-slate-700">Typical Magnitude</th>
                <th className="p-3 border-b border-slate-700">Physical Origin & Character</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr>
                <td className="p-3 font-semibold text-white">1. Random Thermal Speed (<InlineMath math="v_{\text{th}}" />)</td>
                <td className="p-3 font-mono text-cyan-400">~10⁵ m/s (100 km/s)</td>
                <td className="p-3">Governed by thermal energy <InlineMath math="k_B T" />. Completely random in direction; contributes zero net current.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">2. Electron Drift Speed (<InlineMath math="v_d" />)</td>
                <td className="p-3 font-mono text-amber-400">~10⁻⁴ m/s (0.1 mm/s)</td>
                <td className="p-3">Orderly directional crawl imposed by <InlineMath math="\vec{E}" />. Responsible for macroscopic electric current.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">3. Signal Propagation Speed (<InlineMath math="v_{\text{signal}}" />)</td>
                <td className="p-3 font-mono text-emerald-400">~10⁸ m/s (near c)</td>
                <td className="p-3">Electromagnetic field wave establishing the potential gradient across the circuit wires.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Interactive Physics Laboratory
          </h2>
        </div>

        <MicroscopicConductorLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — MICROSCOPIC ORIGIN OF RESISTANCE                      */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Physical Origin of Resistance
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Conductors Resist: Electron–Phonon Scattering
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In a mathematically perfect, static periodic crystal lattice at absolute zero (<InlineMath math="T = 0\text{ K}" />), quantum wave mechanics proves that electron wavefunctions propagate without any scattering whatsoever—electrical resistance would be zero!
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p>
            At finite temperatures (<InlineMath math="T > 0\text{ K}" />), electrical resistance arises from two primary mechanisms that disrupt perfect lattice periodicity:
          </p>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm">
            <li>
              <strong className="text-amber-300">Thermal Lattice Vibrations (Phonons):</strong> As temperature increases, lattice ions oscillate with greater amplitude, presenting an enlarged effective collision cross-section that scatters electrons more frequently, reducing the mean relaxation time <InlineMath math="\tau" />.
            </li>
            <li>
              <strong className="text-amber-300">Impurities & Crystal Defects:</strong> Foreign atoms, vacancies, and grain boundaries disrupt the periodic potential, scattering electrons even at cryogenic temperatures (residual resistance).
            </li>
          </ol>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — COMMON MISCONCEPTIONS & TRAPS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: Confusing Drift Velocity with Signal Speed</strong>
            <p className="text-slate-300">
              A standard IAT question asks: &ldquo;If electrons drift at only <InlineMath math="0.1\text{ mm/s}" />, how does an electric bulb in a house turn on the instant the switch is pressed?&rdquo;
              The answer is that the switch initiates an electromagnetic field wave that propagates along the surface of the wires at <InlineMath math="\sim 10^8\text{ m/s}" />. This field instantly establishes forces on all electrons already present inside the bulb filament.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: Assuming Electric Field Inside a Current-Carrying Wire is Zero</strong>
            <p className="text-slate-300">
              In electrostatics, <InlineMath math="\vec{E}_{\text{in}} = \vec{0}" />. But inside a current-carrying conductor, <InlineMath math="\vec{E}_{\text{in}} = \vec{J}/\sigma \neq \vec{0}" />! A non-zero electric field is strictly required to continually accelerate electrons against lattice collisions to maintain steady current.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 02 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Conductors have free conduction electrons with density <InlineMath math="n \sim 10^{28}\text{ m}^{-3}" />.</li>
          <li>Thermal motion is chaotic (<InlineMath math="v_{\text{th}} \sim 10^5\text{ m/s}" />) with zero average velocity (<InlineMath math="\langle\vec{u}\rangle = \vec{0}" />).</li>
          <li>An applied field <InlineMath math="\vec{E}" /> superimposes a steady drift velocity <InlineMath math="v_d \sim 10^{-4}\text{ m/s}" /> opposing <InlineMath math="\vec{E}" />.</li>
          <li>Signal propagation occurs via electromagnetic field wavefronts at <InlineMath math="\sim 10^8\text{ m/s}" />.</li>
          <li>Electrical resistance is fundamentally caused by electron collisions with vibrating lattice ions (phonons) and impurities.</li>
        </ul>
      </footer>
    </article>
  );
};
