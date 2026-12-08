import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Zap,
  Scale
} from 'lucide-react';
import { WorkLabWidget } from './WorkLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function WorkDetailedRead({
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
          What Exactly Counts as "Work" in Physics?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In everyday conversation, "work" describes any exertion of mental or physical effort. A student studying intensely for an examination for five hours says they have done heavy work. A security guard standing motionless for an eight-hour shift complains of exhaustion from work. A person pushing with all their might against a solid concrete wall feels their muscles burn and sweat pour, claiming they worked tirelessly.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In scientific mechanics, however, <strong className="text-amber-300">none of these qualify as mechanical work</strong>. No matter how exhausted the person becomes pushing the concrete wall, because the wall does not move, the physical work done on the wall is precisely zero.
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>The Scientific Definition of Work</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            <strong>Work is done by a force on an object only when the point of application of the force undergoes a displacement having a non-zero component along the direction of the force.</strong>
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Key Rule: Work requires TWO mandatory ingredients: (1) an applied force F, and (2) a spatial displacement s of the point of application such that F and s are not mutually perpendicular.
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL FORMULATION ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Formulation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Scalar Dot Product: W = F · s
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          When a constant force F acts on a particle while it moves through a displacement s, the work W done by the force is formally defined as the scalar (dot) product of the force vector and displacement vector:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 text-center space-y-3">
          <div className="font-mono text-xl sm:text-2xl font-bold text-amber-300 tracking-wide">
            W = F · s = F · s · cos(θ)
          </div>
          <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto font-heading">
            where F = |F| is the magnitude of the force, s = |s| is the magnitude of displacement, and θ is the angle between the directions of F and s (with 0° ≤ θ ≤ 180°).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-cyan-300">Alternative Geometric Interpretation 1</h4>
            <div className="font-mono text-sm text-amber-300">W = (F cos θ) · s</div>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Work equals the component of force in the direction of displacement multiplied by the magnitude of the displacement. Any force component perpendicular to displacement (F sin θ) does zero work.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-purple-300">Alternative Geometric Interpretation 2</h4>
            <div className="font-mono text-sm text-amber-300">W = F · (s cos θ)</div>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Work equals the magnitude of the force multiplied by the component of displacement in the direction of the force (the projection of displacement onto the line of action of the force).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: SIGN OF WORK & SI UNITS ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Sign of Work & SI Units
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Positive, Negative, and Zero Work
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Work is a <strong>scalar quantity</strong> (it has magnitude and algebraic sign, but NO direction in space). 
        </p>
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-white/80 leading-relaxed font-heading">
          <strong className="text-amber-300 font-mono block mb-1">Crucial Mechanical Principle:</strong>
          The work done by an individual force represents energy transfer through that specific interaction channel, while the <strong>algebraic sum of work done by ALL forces determines the change in kinetic energy</strong>:
          <div className="p-2 rounded bg-black/40 text-center font-mono text-cyan-300 font-bold my-1.5">
            W_net = ∑ W_i = ΔK
          </div>
          A force can perform positive work while another force performs greater negative work, resulting in an overall decrease in kinetic energy. Likewise, negative work by an individual force (such as friction) does not necessarily slow an object down if an external engine does greater positive work!
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          {/* Positive Work */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Positive Work (W &gt; 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">0° ≤ θ &lt; 90° (Acute Angle)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              cos(θ) &gt; 0. The force assists the displacement. The force transfers energy <em>into</em> the moving object through this force channel.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-emerald-200">
              Example: Gravity acting on a freely falling stone (θ = 0°, cos 0° = +1).
            </div>
          </div>

          {/* Zero Work */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Zero Work (W = 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">θ = 90° (Perpendicular)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              cos(90°) = 0. The force acts strictly normal to the displacement vector. No mechanical energy is transferred along the line of motion.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-amber-200">
              Example: Normal reaction on a sliding block; centripetal force in circular motion.
            </div>
          </div>

          {/* Negative Work */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-rose-500/15 text-rose-300 border border-rose-500/30">
              Negative Work (W &lt; 0)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">90° &lt; θ ≤ 180° (Obtuse Angle)</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              cos(θ) &lt; 0. The force opposes the displacement. The force removes mechanical energy <em>from</em> the object through this force channel.
            </p>
            <div className="p-2 rounded bg-black/40 text-[10.5px] font-mono text-rose-200">
              Example: Kinetic friction opposing a sliding block (θ = 180°, cos 180° = -1).
            </div>
          </div>
        </div>

        {/* Units Box */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold uppercase text-amber-300">SI Unit of Work</span>
            <div className="text-base sm:text-lg font-bold text-white font-mono">
              1 Joule (J) = 1 Newton · meter (N·m) = 1 kg·m²/s²
            </div>
            <p className="text-xs text-white/60 font-heading">
              One Joule is the work done by a constant force of 1 Newton causing a displacement of 1 meter in the direction of the force.
            </p>
          </div>
          <div className="px-3 py-2 rounded-lg bg-black/40 border border-white/5 font-mono text-[11px] text-cyan-300 shrink-0">
            CGS Unit: 1 erg = 1 dyn·cm = 10⁻⁷ J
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
          Scalar Product & Angle Explorer
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Experiment with the force magnitude, displacement, and the angle θ. Observe how the effective parallel component F cos(θ) directly determines the mechanical work done and whether energy is added or removed.
        </p>

        <WorkLabWidget />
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
          Three Critical Nuances Often Tested in IISER IAT
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              1. Can Normal Reaction Do Work?
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              A common high school myth asserts that "normal force never does work because it is perpendicular to the surface." While true for motion along a <em>stationary</em> incline, normal force <strong>can do non-zero work</strong> when the supporting surface itself moves! For example, inside an accelerating elevator, the floor's normal force on a passenger does positive work as the elevator ascends, transferring kinetic and potential energy to the person.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              2. Can Static Friction Do Positive Work?
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              Yes! Consider a small box resting on the flat bed of a pickup truck. When the truck accelerates forward from rest, static friction between the truck bed and the box accelerates the box forward without slipping. The displacement of the box is forward, and static friction points forward (θ = 0°). Hence, static friction does <strong>positive work</strong> on the box, increasing its kinetic energy!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              3. Vector Component Expression for Work
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
              In Cartesian coordinates, if F = F_x î + F_y ĵ + F_z k and s = Δx î + Δy ĵ + Δz k, the scalar product evaluates directly as:
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-amber-300">
              W = F_x · Δx + F_y · Δy + F_z · Δz
            </div>
            <p className="text-[11px] text-white/60 font-heading">
              Notice that cross-terms vanish identically because orthogonal unit vectors satisfy î · ĵ = ĵ · k = k · î = 0, while î · î = ĵ · ĵ = k · k = 1.
            </p>
          </div>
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
          Mechanical Work in Planetary & Cellular Systems
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Scale className="w-4 h-4" />
              <span>Planetary Orbit Mechanics</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              For a satellite in a circular orbit around Earth, the gravitational force acts strictly radially inward toward Earth's center, while the orbital displacement at every instant is tangential to the circular path (θ = 90°). Thus, Earth's gravity does <strong>zero work</strong> on the satellite over any arc of circular motion, keeping the orbital speed constant.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Zap className="w-4 h-4" />
              <span>Biological Molecular Motors</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              Inside living eukaryotic cells, kinesin and myosin motor proteins generate mechanical forces on the order of 5 to 7 piconewtons (pN) while stepping across 8 nanometer (nm) microtubule intervals. The mechanical work per step is approximately 40 to 56 × 10⁻²¹ J (around 10 to 14 k_B T), powered by the hydrolysis of single ATP molecules.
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
          Instructional Exam-Standard Problems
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
                  Example 1.1 • Inclined Pull on a Rough Floor
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Work done by applied pull, friction, gravity, and normal reaction
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A crate of mass m = 20.0 kg is dragged across a rough horizontal floor by a constant tension force F = 80.0 N directed at an angle θ = 37° above the horizontal (cos 37° = 0.80, sin 37° = 0.60). The coefficient of kinetic friction is μ_k = 0.25, and the crate is moved through a horizontal displacement s = 10.0 m. Take g = 9.8 m/s². Calculate: (a) Work done by applied force W_F, (b) Work done by normal force W_N, (c) Work done by gravity W_g, (d) Work done by kinetic friction W_f, and (e) Net work W_net done on the crate.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Work Done by Applied Pull W_F</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W_F = F · s · cos(37°) = (80.0 N) × (10.0 m) × 0.80 = +640.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Normal Force and Work Done by Gravity & Normal</span>
                  <p className="text-xs">
                    Vertical equilibrium requires: N + F sin(37°) = mg ⟹ N = mg - F sin(37°) = (20 × 9.8) - (80 × 0.6) = 196 - 48 = 148 N.
                  </p>
                  <p className="text-xs">
                    Both N and mg are perpendicular to horizontal displacement (θ = 90°):
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    W_N = N · s · cos(90°) = 0 J, &nbsp; W_g = mg · s · cos(90°) = 0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Kinetic Friction & Work Done by Friction</span>
                  <p className="text-xs">
                    Frictional force f_k = μ_k · N = 0.25 × 148 N = 37.0 N directed opposite to motion (θ = 180°):
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-rose-300">
                    W_f = f_k · s · cos(180°) = 37.0 × 10.0 × (-1) = -370.0 J
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 4: Net Work Done W_net</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    W_net = W_F + W_N + W_g + W_f = 640.0 + 0 + 0 - 370.0 = +270.0 J
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Positive net work (W_net = +270.0 J) means net energy is transferred into the crate, increasing its kinetic energy by exactly ΔK = +270.0 J regardless of its initial speed.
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
                  Example 1.2 • Vector Form 3D Dot Product
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Particle moving between arbitrary 3D position coordinates
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A constant force F = (3.0 î - 2.0 ĵ + 5.0 k) N acts on a particle as it moves from initial position r_1 = (2.0 î + 1.0 ĵ - 3.0 k) m to final position r_2 = (6.0 î - 3.0 ĵ + 2.0 k) m. Find the mechanical work done by this force.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Displacement Vector s = r_2 - r_1</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    s = (6.0 - 2.0)î + (-3.0 - 1.0)ĵ + (2.0 - (-3.0))k = (4.0 î - 4.0 ĵ + 5.0 k) m
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Evaluate Vector Dot Product W = F · s</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    W = (3.0 × 4.0) + [(-2.0) × (-4.0)] + (5.0 × 5.0) = 12.0 + 8.0 + 25.0 = +45.0 J
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The force does 45.0 J of positive work on the particle.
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Work has a direction because force is a vector."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Work is a SCALAR product. It possesses magnitude and sign, but absolutely NO spatial orientation. You cannot say "50 Joules to the right."
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Friction always does negative work."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                While kinetic friction between two sliding surfaces dissipates total mechanical energy into heat, static friction acting on an individual object frequently does positive work (e.g., walking, or a block accelerating atop a flatbed truck).
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 01 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Work Definition:</strong> W = F · s = F s cos θ. Requires both non-zero force and non-zero displacement with non-perpendicular alignment.
            </p>
            <p>
              • <strong>Sign Convention:</strong> W &gt; 0 for acute θ (energy input), W = 0 for θ = 90° (no energy exchange), W &lt; 0 for obtuse θ (energy extracted).
            </p>
            <p>
              • <strong>SI Unit:</strong> 1 Joule = 1 N·m = 1 kg·m²/s². Dimension: [M L² T⁻²].
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready to link Work to Energy?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Kinetic Energy and the Work–Energy Theorem.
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
