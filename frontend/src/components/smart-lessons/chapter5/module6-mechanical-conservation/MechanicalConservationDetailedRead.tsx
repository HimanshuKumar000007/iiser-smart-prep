import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  TrendingDown,
  Layers,
  Sparkles
} from 'lucide-react';
import { MechanicalConservationLabWidget } from './MechanicalConservationLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MechanicalConservationDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL MEANING ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Physical Meaning
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Grand Symphony: Total Mechanical Energy
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Throughout mechanics, energy manifests primarily in two complementary forms: the energy of movement (<strong className="text-emerald-300">Kinetic Energy, K</strong>) and the energy of position or mutual separation (<strong className="text-cyan-300">Potential Energy, U</strong>). In any mechanical system, these two energies are in ceaseless, dynamic dialogue.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          The sum of kinetic energy and potential energy is defined as the <strong className="text-amber-300">Total Mechanical Energy (E_mech)</strong>:
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Mechanical Energy</span>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-amber-500/30 text-center font-mono text-xl sm:text-2xl font-bold text-amber-300">
            E_mech = K + U
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            When all forces acting within a system are conservative, mechanical energy is neither created nor destroyed—it merely shifts continuously between kinetic and potential forms.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL DERIVATION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Derivation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Deriving the Law from the Work–Energy Theorem
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Let a system be acted upon by both conservative forces (F_c, such as gravity or springs) and non-conservative forces (F_nc, such as friction or air drag). The net work done is W_net = W_c + W_nc.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 text-xs sm:text-sm font-mono text-white/80">
          <div className="space-y-2">
            <p className="text-amber-300 font-bold">1. Start with the Universal Work–Energy Theorem:</p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
              W_net = W_c + W_nc = ΔK
            </div>

            <p className="text-amber-300 font-bold pt-1">2. Recall the definition of potential energy: W_c = -ΔU</p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-cyan-300">
              - ΔU + W_nc = ΔK
            </div>

            <p className="text-amber-300 font-bold pt-1">3. Rearrange to isolate non-conservative work:</p>
            <div className="p-2.5 rounded-lg bg-black/40 text-center text-amber-300 font-bold text-base">
              W_nc = ΔK + ΔU = (K_f - K_i) + (U_f - U_i) = (K_f + U_f) - (K_i + U_i) = ΔE_mech
            </div>

            <p className="text-amber-300 font-bold pt-1">4. For an isolated conservative system (W_nc = 0):</p>
            <div className="p-3 rounded-xl bg-black/40 border border-emerald-500/30 text-center text-base sm:text-lg font-bold text-emerald-300">
              ΔE_mech = 0 ⟹ K_i + U_i = K_f + U_f = Constant
            </div>
          </div>
          <p className="text-xs text-white/70 font-heading">
            <strong>Law of Conservation of Mechanical Energy:</strong> If only conservative forces perform work on or within a system, the total mechanical energy of the system remains strictly constant throughout the motion.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: CLASSIC CANONICAL APPLICATIONS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Canonical Physical Systems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Free Fall, Curved Tracks, and Vertical Loops
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          {/* Free Fall */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              1. Free Fall
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Dropped from Height h</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              At release (y = h): K = 0, U = mgh. At ground (y = 0): U = 0, K = ½mv². Equating energies yields:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-center text-cyan-300 text-xs">
              v = √(2gh)
            </div>
            <p className="text-[10.5px] text-white/50 font-heading">At any intermediate height y, E_mech = mgy + ½mv² = mgh.</p>
          </div>

          {/* Curved Ramp */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              2. Frictionless Curved Wire
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Trajectory Independence</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Normal force acts perpendicular to displacement at every point (W_N = 0). Thus, regardless of how complex the wire twists, speed at vertical drop h is strictly:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-center text-amber-300 text-xs">
              v = √(2gh)
            </div>
            <p className="text-[10.5px] text-white/50 font-heading">Geometry of the path does not affect final speed!</p>
          </div>

          {/* Vertical Loop */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-purple-500/15 text-purple-300 border border-purple-500/30">
              3. Vertical Loop (Radius R)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Completing the Loop</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              To not fall off at apex (T_top ≥ 0): v_top ≥ √(gR). By energy conservation from bottom to top:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-center text-purple-300 text-xs">
              v_bottom ≥ √(5gR), &nbsp; h_release ≥ 2.5 R
            </div>
            <p className="text-[10.5px] text-white/50 font-heading">Requires ideal assumptions: constant g, taut light string, point bob, and zero friction/drag.</p>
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
          Roller Coaster Energy Exchange Track
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Launch the cart down the track. Track the continuous trade-off between cyan (U_g) and emerald (K). Toggle friction to see mechanical dissipation into heat.
        </p>

        <MechanicalConservationLabWidget />
      </section>

      {/* ── SECTION 05: DISSIPATION & NONCONSERVATIVE WORK ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Non-Conservative Forces & Energy Loss
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          W_nc = ΔE_mech: Where Does Mechanical Energy Go?
        </h2>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3">
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            The master equation W_nc = ΔE_mech = E_final - E_initial governs all interactions involving non-conservative forces. It reveals two opposite physical regimes:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-heading pt-1">
            <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1">
              <strong className="text-rose-300 font-mono block">1. Dissipative Forces (W_nc &lt; 0)</strong>
              <p className="text-white/70">
                Kinetic friction and fluid drag oppose velocity (F_friction · dr &lt; 0), extracting mechanical energy and converting it into disorganized microscopic thermal energy (heat) and sound: E_final = E_initial - Q_dissipated.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1">
              <strong className="text-emerald-300 font-mono block">2. Driving / Active Forces (W_nc &gt; 0)</strong>
              <p className="text-white/70">
                Non-conservative driving mechanisms (e.g. accelerating automobile engines, biological muscles, expanding rocket gases) perform positive work along the displacement, injecting new mechanical energy into the system (E_final &gt; E_initial).
              </p>
            </div>
          </div>
          <p className="text-xs text-white/70 font-heading pt-1">
            This does NOT violate the universal conservation of energy! Mechanical energy has simply been converted from or into chemical, electrical, or thermal reserves.
          </p>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Real-World Systems
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Hydroelectric Megastructures & Orbital Maneuvers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Sparkles className="w-4 h-4" />
              <span>Hydroelectric Generation (Tehri Dam)</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Water stored at an elevation head of h = 260 m has potential energy U = mgh. Flowing down the penstock, U converts to kinetic energy K = ½mv² (reaching water speeds of ~71 m/s), which spins hydraulic Pelton or Francis turbines, converting kinetic energy into gigawatts of electrical power via electromagnetic induction.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Layers className="w-4 h-4" />
              <span>Hohmann Orbital Transfer</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              In astrodynamics, shifting a spacecraft between circular orbits requires changing total specific mechanical energy ε = -GM / (2a), where a is the semi-major axis. Rocket thrusters fire brief impulsive delta-v burns to transfer the craft into an elliptical trajectory conserving mechanical energy between periapsis and apoapsis.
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
          Exam-Caliber Solved Examples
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
                  Example 6.1 • Vertical Circular Motion Dynamics
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating speed and string tension at lowest and highest points
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A small bob of mass m = 0.5 kg attached to a light inextensible string of length L = 1.0 m is whirled in a vertical circle. Its speed at the lowest point A is v_A = 8.0 m/s. Take g = 9.8 m/s². (a) What is its speed v_B at the highest point B? (b) Find the tension in the string at the lowest point T_A and at the highest point T_B.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Energy Conservation between Lowest Point A and Highest Point B</span>
                  <p className="text-xs">
                    Choose point A as reference level (U_A = 0). Height of point B is h = 2L = 2.0 m:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    E_A = ½ m v_A² = 0.5 × (0.5 kg) × (8.0 m/s)² = 0.25 × 64 = 16.0 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    E_B = ½ m v_B² + mg(2L) = 16.0 J ⟹ ½ (0.5) v_B² + (0.5 × 9.8 × 2.0) = 16.0
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    0.25 v_B² + 9.8 = 16.0 ⟹ 0.25 v_B² = 6.2 ⟹ v_B² = 24.8 ⟹ v_B ≈ 4.98 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Tension at Lowest Point T_A</span>
                  <p className="text-xs">
                    At bottom, tension pulls up, gravity pulls down, net centripetal force is T_A - mg = m v_A² / L:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    T_A = mg + (m v_A² / L) = (0.5 × 9.8) + [0.5 × 64 / 1.0] = 4.9 + 32.0 = 36.9 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Tension at Highest Point T_B</span>
                  <p className="text-xs">
                    At top, both tension and gravity pull downward toward center: T_B + mg = m v_B² / L:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    T_B = (m v_B² / L) - mg = [0.5 × 24.8 / 1.0] - (0.5 × 9.8) = 12.4 - 4.9 = 7.5 N
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-300 font-heading space-y-1">
                    <p className="font-bold">
                      Notice: T_A - T_B = 36.9 - 7.5 = 29.4 N = 6 mg!
                    </p>
                    <p className="text-white/80">
                      This invariant ΔT = 6mg holds identically for any vertical circle under 5 physical assumptions: (1) uniform gravity field g, (2) light inextensible string of fixed length L, (3) point-mass bob, (4) taut string (T ≥ 0), and (5) zero non-conservative dissipation (W_nc = 0).
                    </p>
                  </div>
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
                  Example 6.2 • Sliding Down a Rough Incline with Friction Loss
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating speed at bottom when nonconservative work is present
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A block of mass m = 4.0 kg slides from rest down a rough incline of length s = 5.0 m and angle θ = 30° (sin 30° = 0.5, cos 30° = 0.866). The coefficient of kinetic friction is μ_k = 0.20. Take g = 9.8 m/s². What is the speed of the block at the bottom of the incline?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Initial Mechanical Energy (Height h = s sin θ)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    h = 5.0 × sin(30°) = 2.5 m ⟹ E_i = U_i = mgh = 4.0 × 9.8 × 2.5 = 98.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Compute Work Done by Friction W_nc</span>
                  <p className="text-xs">
                    Normal force N = mg cos(30°) = 4.0 × 9.8 × 0.866 = 33.95 N. Friction f_k = μ_k N = 0.20 × 33.95 = 6.79 N:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    W_nc = - f_k · s = - 6.79 × 5.0 = - 33.95 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Apply W_nc = E_f - E_i</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    E_f = E_i + W_nc = 98.0 - 33.95 = 64.05 J
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    ½ m v_f² = 64.05 ⟹ ½ (4.0) v_f² = 64.05 ⟹ v_f = √(64.05 / 2.0) = √32.025 ≈ 5.66 m/s
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Comparison: On a frictionless incline, speed would be √(2gh) = √(2 × 9.8 × 2.5) = 7.00 m/s. Friction reduced the speed to 5.66 m/s, dissipating 34.6% of the initial energy as heat.
                  </p>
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Conservation of Energy means Mechanical Energy is always conserved."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                TOTAL energy is always conserved in the universe, but MECHANICAL energy (K + U) is conserved ONLY when non-conservative forces do zero work! In real systems with friction, E_mech decreases.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "For vertical circle, setting v_top = 0."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                For a mass on a string, the bob CANNOT reach the top with zero speed! If v_top &lt; √(gR), string tension drops to zero and goes slack BEFORE the top, causing the bob to leave the circular path.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 06 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Mechanical Energy:</strong> E_mech = K + U.
            </p>
            <p>
              • <strong>Conservation Condition:</strong> When W_nc = 0, K_i + U_i = K_f + U_f = constant.
            </p>
            <p>
              • <strong>Dissipation Equation:</strong> W_nc = ΔE_mech. Frictional work dissipates mechanical energy into thermal energy.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to explore Elastic Systems?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Potential Energy of a Spring.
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
