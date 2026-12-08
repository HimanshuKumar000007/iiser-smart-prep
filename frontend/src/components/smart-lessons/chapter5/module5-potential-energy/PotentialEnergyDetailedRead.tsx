import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Compass,
  Anchor,
  Layers,
  Sparkles
} from 'lucide-react';
import { PotentialEnergyLabWidget } from './PotentialEnergyLabWidget';
import { InlineMath } from '../MathView';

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
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Intuition
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Stored Energy of Position: Configuration Energy
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          When an archer pulls back an elastic bowstring, their muscles perform mechanical work. When the bowstring is fully drawn and held stationary, its kinetic energy is zero (v = 0). Yet the system possesses an extraordinary capacity to do work: release the string, and an arrow accelerates instantly to lethal velocity.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Where was that work stored while the archer held the drawn bow? It was stored in the physical spatial arrangement of the system's parts—known as <strong className="text-amber-300">Potential Energy (U)</strong>. Potential energy is not a property of an isolated single particle, but rather the <em>internal configuration energy of a system</em> interacting via conservative forces.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Potential Energy</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            <strong>Potential Energy (U)</strong> is the energy possessed by a system of interacting particles by virtue of their relative spatial positions, mutual separation, or internal mechanical configuration.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Crucial Axiom: Potential energy can ONLY be defined for CONSERVATIVE forces! Non-conservative forces like friction have no associated potential energy.
          </div>
        </div>
      </section>

      {/* ── SECTION 02: CONSERVATIVE VS NONCONSERVATIVE FORCES ────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Conservative vs Non-Conservative Forces
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Two Golden Tests of a Conservative Force
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          A force F is mathematically defined as <strong>conservative</strong> if and only if it satisfies two completely equivalent physical criteria:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {/* Test 1 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Criterion 1 • Path Independence
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Work Depends Only on Endpoints</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              The work done by the force in moving a particle between two points A and B is completely independent of the actual geometric path taken:
            </p>
            <div className="p-2 rounded bg-black/40 text-center font-mono text-xs text-cyan-300">
              W_(Path 1) = W_(Path 2) = W_(Path 3)
            </div>
          </div>

          {/* Test 2 */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Criterion 2 • Closed Loop Identity
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Zero Work Over Closed Loop</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              The round-trip work done by the force as the particle moves around any closed loop returning to its initial position is identically zero:
            </p>
            <div className="p-2 rounded bg-black/40 text-center font-mono text-xs text-purple-300">
              ∮ F_c · dr = 0
            </div>
          </div>
        </div>

        {/* Examples Table */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-amber-300">Classification of Everyday Forces</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1">
              <span className="text-emerald-300 font-bold block">✓ Conservative Forces (Have U)</span>
              <p className="text-white/70">• Gravitational Force (F_g = -GMm / r²)<br />• Spring Restoring Force (F_s = -kx)<br />• Electrostatic Coulomb Force (F_e = kq₁q₂ / r²)</p>
            </div>
            <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-500/20 space-y-1">
              <span className="text-rose-300 font-bold block">✗ Non-Conservative Forces (No U)</span>
              <p className="text-white/70">• Kinetic Friction (always opposes displacement, W_loop &lt; 0)<br />• Aerodynamic Air Drag (dissipates to thermal energy)<br />• Viscous Drag in Fluids</p>
            </div>
          </div>
          {/* Note on Tension and Constraints */}
          <div className="p-3 rounded-lg bg-cyan-950/20 border border-cyan-500/20 text-xs font-heading text-white/80 space-y-1">
            <span className="text-cyan-300 font-mono font-bold block">Rigor Note: Tension and Constraint Forces</span>
            <p className="leading-relaxed">
              Ideal constraint forces (such as normal forces on stationary surfaces or string tension in a swinging simple pendulum) do <strong>zero work</strong> because they act perpendicular to instantaneous displacement (T · dr = 0). In connected multi-body systems (like Atwood machines), internal tension does net zero work (W_internal = 0) and merely transfers mechanical energy between bodies without dissipation.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: FUNDAMENTAL RELATION & GRADIENT ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Fundamental Relation & Force Gradient
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          ΔU = -W_conservative and F_x = -dU/dx
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          The change in potential energy ΔU of a system when it transitions from state A to state B is defined as the <strong>negative of the work done by the internal conservative force</strong>:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-lg sm:text-xl font-bold text-amber-300">
            ΔU = U_f - U_i = - W_c = - ∫ (from r_i to r_f) F_c · dr
          </div>
          <p className="text-xs text-white/70 font-heading">
            Notice the mandatory negative sign! When gravity does positive work on a falling stone (W_g &gt; 0), the system's potential energy decreases (ΔU &lt; 0). When you lift a stone against gravity, gravity does negative work (W_g &lt; 0), increasing potential energy (ΔU &gt; 0).
          </p>
        </div>

        {/* 1D Force Gradient */}
        <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
          <h4 className="text-xs font-mono font-bold uppercase text-cyan-300">
            1-Dimensional Force–Potential Gradient Relation
          </h4>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
            In differential form, dU = -F_x dx. Rearranging yields the paramount relation connecting force to the slope of the potential energy curve:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-cyan-400/20 text-center font-mono text-base font-bold text-cyan-300">
            F_x = - dU / dx
          </div>
          <p className="text-xs text-white/80 font-heading">
            <strong>Physical Meaning:</strong> Conservative forces always push bodies <em>downhill</em> toward regions of lower potential energy!
          </p>
        </div>

        {/* Equilibrium Types */}
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
          <span className="text-xs font-mono font-bold uppercase text-amber-300">The States of Mechanical Equilibrium &amp; Curvature Test</span>
          <p className="text-xs text-white/70 font-heading">
            Equilibrium occurs wherever net force vanishes: F_x = -dU/dx = 0 (the slope of U(x) is horizontal). The nature of stability is determined by the local curvature:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
            <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-1">
              <span className="text-emerald-300 font-bold block font-mono">1. Stable Equilibrium</span>
              <div className="font-mono text-cyan-300 text-[11px]">dU/dx = 0, &nbsp; d²U/dx² &gt; 0</div>
              <p className="text-white/70">Potential is at a <strong>local minimum</strong> (bottom of a bowl). Displacements induce restoring forces (<InlineMath math="F \propto -Δx" />).</p>
            </div>

            <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-500/30 space-y-1">
              <span className="text-rose-300 font-bold block font-mono">2. Unstable Equilibrium</span>
              <div className="font-mono text-rose-300 text-[11px]">dU/dx = 0, &nbsp; d²U/dx² &lt; 0</div>
              <p className="text-white/70">Potential is at a <strong>local maximum</strong> (hill crest). Displacements induce repulsive runaway forces.</p>
            </div>

            <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-1">
              <span className="text-amber-300 font-bold block font-mono">3. Neutral Equilibrium</span>
              <div className="font-mono text-amber-300 text-[11px]">U(x) = constant locally</div>
              <p className="text-white/70">Potential curve is a <strong>flat horizontal plateau</strong> over a finite range Δx. Net force remains zero everywhere in that zone.</p>
            </div>
          </div>

          {/* Advanced Curvature Inconclusive Box */}
          <div className="p-3 rounded-lg bg-purple-950/20 border border-purple-500/20 text-xs font-heading text-white/80 space-y-1.5">
            <span className="text-purple-300 font-mono font-bold block">
              High-Yield IISER IAT Trap: What if d²U/dx² = 0?
            </span>
            <p className="leading-relaxed">
              If dU/dx = 0 and d²U/dx² = 0, the 2nd derivative test is <strong>INCONCLUSIVE</strong>! You must check the first non-vanishing higher derivative dⁿU/dxⁿ:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] pt-0.5">
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-emerald-300 font-bold block">U(x) = x⁴ at x = 0</span>
                <span>d²U/dx² = 0, but d⁴U/dx⁴ = +24 &gt; 0 ⟹ <strong>STABLE</strong>!</span>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-rose-300 font-bold block">U(x) = -x⁴ at x = 0</span>
                <span>d²U/dx² = 0, but d⁴U/dx⁴ = -24 &lt; 0 ⟹ <strong>UNSTABLE</strong>!</span>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-amber-300 font-bold block">U(x) = x³ at x = 0</span>
                <span>d²U/dx² = 0, d³U/dx³ = +6 ≠ 0 ⟹ <strong>INFLECTION (UNSTABLE)</strong>!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB WIDGET ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Interactive Visual Lab
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Potential Well & Gradient Force Explorer
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Explore harmonic, double-well, and asymmetric potential curves. Slide the particle across the landscape to watch the force vector F_x = -dU/dx flip direction and identify stable and unstable equilibrium points.
        </p>

        <PotentialEnergyLabWidget />
      </section>

      {/* ── SECTION 05: DEEP-DIVE NUANCES ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Deep-Dive Nuances & Subtleties
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Arbitrary Reference Levels: Only ΔU is Physical
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          <p>
            A common student worry is: "Can potential energy be negative?" The answer is an emphatic <strong>YES</strong>! Because potential energy is defined via a definite integral from a chosen reference point r_ref where U(r_ref) ≡ 0:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300">
            U(r) = - ∫_{'{'}r_ref{'}'}^r F_c · dr
          </div>
          <p>
            The absolute numerical value of U(r) depends completely on where you decide to place the reference level U = 0. For gravitational potential near Earth, choosing the tabletop as U = 0 makes the floor have negative potential energy U = -mgh. In celestial mechanics, choosing U(∞) = 0 at infinite separation makes all bound orbits have negative gravitational potential U(r) = -GMm/r.
          </p>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono text-xs">
            Physical Invariance: In any real physical calculation (velocities, accelerations, work, trajectories), only the difference ΔU = U_f - U_i appears. Adding any arbitrary constant C to U(r) leaves F = -dU/dr unchanged because d(C)/dx = 0!
          </div>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Molecular Physics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Chemical Bonding & Protein Folding Energy Landscapes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Chemical Covalent Bond Well</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Two hydrogen atoms approaching each other experience a potential energy curve (Morse potential) with a deep minimum at r₀ = 0.074 nm. This minimum is a stable equilibrium: separating the atoms requires adding bond dissociation energy (+436 kJ/mol) to climb out of the potential well.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Layers className="w-4 h-4" />
              <span>Protein Folding Funnels</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              In molecular biophysics, a linear chain of amino acids navigates a rugged, multi-dimensional free energy landscape. The native, biologically active 3D conformation corresponds to the deepest global free-energy minimum at the funnel base, driving self-assembly.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ──────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 07 • Fully Solved Step-by-Step Examples
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Exam-Standard Instructional Examples
        </h2>

        <div className="space-y-3 pt-1">
          {/* Example 1 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 5.1 • Finding Force and Equilibrium from U(x)
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Analyzing the potential function U(x) = (a/x² - b/x)
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> The potential energy of a particle interacting with another particle is given by U(x) = (a / x²) - (b / x), where a and b are positive constants, and x &gt; 0 is their separation. (a) Derive the expression for the force F(x). (b) Determine the equilibrium separation x_eq. (c) Determine whether this equilibrium is stable or unstable. (d) What is the binding energy (minimum potential energy)?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Force F(x) = -dU/dx</span>
                  <p className="text-xs">
                    dU/dx = d/dx [ a x⁻² - b x⁻¹ ] = -2a x⁻³ - (-b x⁻²) = - (2a / x³) + (b / x²).
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F(x) = - dU/dx = + (2a / x³) - (b / x²)
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Find Equilibrium Separation (F = 0)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    (2a / x_eq³) - (b / x_eq²) = 0 ⟹ 2a / x_eq = b ⟹ x_eq = 2a / b
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Test Stability Using d²U/dx²</span>
                  <p className="text-xs">
                    d²U/dx² = d/dx [ -2a x⁻³ + b x⁻² ] = 6a x⁻⁴ - 2b x⁻³. Evaluate at x_eq = 2a/b:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    d²U/dx² = [ 6a / (2a/b)⁴ ] - [ 2b / (2a/b)³ ] = (b⁴ / a³) [ 6/16 - 2/8 ] = (b⁴ / 8a³) [ 3 - 2 ] = + b⁴ / (8a³) &gt; 0
                  </div>
                  <p className="text-emerald-300 text-xs">
                    Since d²U/dx² &gt; 0, the equilibrium is strictly <strong>STABLE</strong>.
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 4: Minimum Potential Energy</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-amber-300 font-bold">
                    U_min = a / (2a/b)² - b / (2a/b) = (b² / 4a) - (b² / 2a) = - b² / (4a)
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The binding energy of the pair is b² / (4a), representing the energy needed to dissociate them to infinity.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-[#080C1F]">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors cursor-pointer"
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase">
                  Example 5.2 • 3D Gradient Conservative Force Vector
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating F from U(x, y, z) = 3x²y - 5yz + 2z³
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> The potential energy of a particle in 3D space is given by U(x, y, z) = 3x²y - 5yz + 2z³. Find the force vector F acting on the particle at the coordinates (1, 2, -1) m.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Partial Derivatives</span>
                  <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-xs">
                    ∂U/∂x = 6xy ⟹ F_x = -∂U/∂x = -6xy
                  </div>
                  <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-xs">
                    ∂U/∂y = 3x² - 5z ⟹ F_y = -∂U/∂y = - (3x² - 5z)
                  </div>
                  <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-xs">
                    ∂U/∂z = -5y + 6z² ⟹ F_z = -∂U/∂z = - (-5y + 6z²) = 5y - 6z²
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Evaluate at Point (1, 2, -1)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300 text-xs">
                    F_x = -6(1)(2) = -12 N; &nbsp; F_y = - [3(1)² - 5(-1)] = - [3 + 5] = -8 N; &nbsp; F_z = 5(2) - 6(-1)² = 10 - 6 = +4 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Assemble Full Vector</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    F = (-12.0 î - 8.0 ĵ + 4.0 k) N
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON TRAPS & SUMMARY TAKEAWAY ──────────────────── */}
      <section className="space-y-6">
        <div className="p-4 sm:p-7 rounded-2xl bg-[#080C1F] border border-rose-500/20 shadow-xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-xl font-bold text-white font-heading">
              Section 08 • Common Conceptual Traps
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Forgetting the negative sign in F = -dU/dx."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Force points toward DECREASING potential energy (downhill). Omitting the minus sign flips the direction of the force 180°, turning a restoring force into a runaway force!
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Thinking potential energy of an isolated single particle exists."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Potential energy is a property of the MUTUAL INTERACTION between at least two bodies (e.g. Earth + apple, spring + block). An isolated particle in empty space has only kinetic energy.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 05 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Definition:</strong> ΔU = -W_c = -∫ F_c · dr. Defined only for conservative forces.
            </p>
            <p>
              • <strong>Gradient Relation:</strong> F_x = -dU/dx (in 1D) and F = -∇U (in 3D). Force points downhill.
            </p>
            <p>
              • <strong>Equilibrium &amp; Stability:</strong> dU/dx = 0; Stable if <InlineMath math="d^2U/dx^2 > 0" /> (or first non-zero higher derivative is positive even order); Unstable if <InlineMath math="d^2U/dx^2 < 0" />; Neutral if U(x) is flat over a neighborhood.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to unite Kinetic and Potential Energy?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Conservation of Mechanical Energy.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold font-heading transition-all cursor-pointer flex items-center gap-2 ${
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
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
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
