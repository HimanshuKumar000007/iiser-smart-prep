import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertTriangle,
  Lightbulb,
  Compass,
  Zap,
  Layers
} from 'lucide-react';
import { ThirdLawLabWidget } from './ThirdLawLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ThirdLawDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: THE THIRD LAW FORMALISM ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • Mutual Nature of Forces
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Newton's Third Law of Motion
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Forces in the physical universe never exist in isolation. You cannot push a wall without the wall pushing right back against your hand. A force is not a standalone entity possessed by an object; a force is an <strong className="text-amber-300">interaction between two distinct bodies</strong>.
        </p>

        {/* Master Law Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Formal Statement of Newton's Third Law</span>
          </div>
          <p className="text-sm text-white/95 leading-relaxed font-heading italic">
            "To every action there is always opposed an equal and opposite reaction; or the mutual actions of two bodies upon each other are always equal, and directed to contrary parts."
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono">
            <div className="text-amber-300 font-bold text-base sm:text-lg text-center">
              F_AB = -F_BA ⟹ |F_AB| = |F_BA|
            </div>
            <p className="text-white/70 text-[11.5px] pt-1">
              Where <span className="font-mono text-cyan-300">F_AB</span> denotes the force exerted by body A on body B, and <span className="font-mono text-rose-300">F_BA</span> denotes the simultaneous force exerted by body B on body A.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: WHY THIRD-LAW FORCES NEVER CANCEL! ────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mandatory FBD Separation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Action and Reaction NEVER Cancel Each Other
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          A perennial student confusion is: <em>"If action and reaction are always equal and opposite, why does anything in the universe ever accelerate? Don't they cancel out to zero?"</em>
        </p>

        {/* Highlighted Conceptual Distinction */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3 font-heading">
          <h4 className="text-sm font-bold text-amber-300 font-mono">
            The Fundamental Rule of Cancellation:
          </h4>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Forces can cancel each other if and only if they act on the <strong>SAME body</strong>. Two forces acting on different bodies can <strong>NEVER cancel each other</strong>!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
            <div className="p-3.5 rounded-xl bg-[#040611] border border-cyan-500/30 space-y-1.5">
              <span className="text-cyan-300 font-mono font-bold uppercase block">FBD of Body A</span>
              <p className="text-white/70 leading-relaxed">
                Contains ONLY forces acting ON Body A.<br />
                The force <span className="font-mono text-rose-300">F_BA</span> (force on A by B) appears here.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#040611] border border-emerald-500/30 space-y-1.5">
              <span className="text-emerald-300 font-mono font-bold uppercase block">FBD of Body B</span>
              <p className="text-white/70 leading-relaxed">
                Contains ONLY forces acting ON Body B.<br />
                The force <span className="font-mono text-emerald-300">F_AB</span> (force on B by A) appears here.
              </p>
            </div>
          </div>
          <p className="text-[11px] text-white/60 font-mono pt-1">
            Since F_AB and F_BA appear on separate diagrams for separate bodies, neither body experiences a canceling sum!
          </p>

          <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-1.5 text-xs text-white/80">
            <span className="text-purple-300 font-mono font-bold block">System Boundaries & Internal vs External Forces:</span>
            <p className="leading-relaxed font-heading text-[11.5px] text-white/70">
              When both interacting bodies are grouped together into a <strong>single combined system</strong>, their mutual forces <span className="font-mono text-cyan-300">F_AB</span> and <span className="font-mono text-emerald-300">F_BA</span> are <em>internal forces</em>. Under Newton's third law, the vector sum of all internal forces identically vanishes: <span className="font-mono text-amber-300">ΣF_internal = F_AB + F_BA = 0</span>. Consequently, only external forces can accelerate the system's center of mass (<span className="font-mono">ΣF_ext = M_total · a_cm</span>)—the exact conceptual bridge to Conservation of Momentum in Module 5!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CONTACT INTERACTIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Contact Pairs
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Contact Interaction Pairs in Everyday Mechanics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-amber-400 font-mono font-bold block">1. Hand Pushing Against a Wall</span>
            <p className="text-white/70 leading-relaxed">
              When your palm presses horizontally against a concrete wall with force <span className="font-mono text-cyan-300">F_HW</span> (+50 N î), the wall presses back on your palm with an identical normal reaction <span className="font-mono text-rose-300">F_WH</span> (-50 N î), deforming your skin until the bone feels the compression.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="text-cyan-400 font-mono font-bold block">2. Book Pressing a Tabletop</span>
            <p className="text-white/70 leading-relaxed">
              The bottom cover of the book pushes downward on the table surface with contact force <span className="font-mono text-cyan-300">F_BT</span>. Simultaneously, the compressed tabletop pushes upward on the book with normal force <span className="font-mono text-emerald-300">F_TB</span>. These two forces constitute a genuine third-law contact pair!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: NON-CONTACT INTERACTIONS ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Field Interactions
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Non-Contact Gravitational Pairs
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          Third-law action-reaction pairs operate just as rigorously through field forces across vacuum!
        </p>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs font-heading">
          <p className="text-white/80 leading-relaxed">
            When an apple falls from a tree branch:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-white/70">
            <li>
              Earth exerts a downward gravitational pull on the apple: <span className="font-mono text-cyan-300">F_EA = -1.96 N ĵ</span>.
            </li>
            <li>
              Simultaneously, the apple exerts an upward gravitational pull on Earth: <span className="font-mono text-amber-300">F_AE = +1.96 N ĵ</span>!
            </li>
          </ul>
          <p className="text-white/60 text-[11px] pt-1">
            Why doesn't the Earth noticeably move toward the apple? Because <span className="font-mono">a_Earth = 1.96 N / (5.97 × 10²⁴ kg) ≈ 3.3 × 10⁻²⁵ m/s²</span>, while <span className="font-mono">a_apple = 1.96 N / 0.20 kg = 9.80 m/s²</span>!
          </p>
        </div>
      </section>

      {/* ── SECTION 05: WALKING & ROCKET PROPULSION ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Walking & Propulsion Dynamics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How You Walk: The Ground Propels You Forward!
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          When you walk forward, your foot pushes backward against the ground. By Newton’s Third Law, the ground exerts an equal and opposite forward static friction force on your foot. It is this forward force from the ground that accelerates your entire body forward!
        </p>

        {/* Horse-Cart Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-purple-500/10 to-transparent border border-purple-500/30 space-y-2 text-xs font-heading">
          <span className="text-purple-300 font-mono font-bold uppercase block">The Famous "Horse-Cart Paradox" Resolved:</span>
          <p className="text-white/70 leading-relaxed">
            <em>"If the horse pulls the cart forward with force F, and the cart pulls the horse backward with force -F, how can the system ever accelerate?"</em>
          </p>
          <p className="text-white/80 leading-relaxed">
            <strong>Resolution:</strong> Look at the horizontal forces exerted by the ground on each body! The horse pushes backward on the ground with its hooves; the ground pushes forward on the horse with static friction <span className="font-mono text-emerald-400">f_horse</span>. The wheels of the cart experience rolling resistance <span className="font-mono text-rose-400">f_cart</span>. If <span className="font-mono text-amber-300">f_horse &gt; f_cart</span>, the net external force on the combined (horse + cart) system is forward, and the cart accelerates forward!
          </p>
        </div>
      </section>

      {/* ── SECTION 06: INTERACTIVE SIMULATOR WIDGET ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Interactive Dual-Body Laboratory
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Dual-Body Interaction Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Adjust the masses of Cart A and Cart B along with the interaction force. Notice that the forces are always identical and opposite, but the resulting accelerations depend inversely on each cart's mass!
        </p>

        <ThirdLawLabWidget />
      </section>

      {/* ── SECTION 07: FULLY SOLVED INSTRUCTIONAL EXAMPLES ──────────────── */}
      <section className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
              Section 07 • Fully Solved Step-by-Step Examples
            </span>
          </div>
          <span className="text-xs font-mono text-amber-400 font-bold">3 Worked Problems</span>
        </div>

        <div className="space-y-4">
          {/* Example 1 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(1)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 4.1 • Rigorous Force Pair Identification
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  All 4 Forces and 2 Third-Law Pairs for a Book on a Table
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A textbook of mass m = 1.5 kg rests motionless on a horizontal laboratory table. (a) Identify and enumerate all external physical forces acting in this situation. (b) Group them into their exact Newton's Third Law action-reaction pairs. (c) Explain why the book does not accelerate.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Enumerate the 4 Interacting Forces</span>
                  <p>
                    1. <span className="font-mono text-cyan-300">F_EB</span>: Gravitational force exerted by Earth ON the book (downward, -14.7 N ĵ).<br />
                    2. <span className="font-mono text-cyan-300">F_BE</span>: Gravitational force exerted by the book ON the Earth (upward, +14.7 N ĵ).<br />
                    3. <span className="font-mono text-emerald-300">F_TB</span>: Normal contact force exerted by the table ON the book (upward, +14.7 N ĵ).<br />
                    4. <span className="font-mono text-emerald-300">F_BT</span>: Normal contact force exerted by the book ON the table (downward, -14.7 N ĵ).
                  </p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Group into Third-Law Pairs</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300 space-y-1">
                    <div>Pair 1 (Gravitational): F_EB = -F_BE</div>
                    <div>Pair 2 (Contact Normal): F_TB = -F_BT</div>
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 3: Why Does the Book Stay at Rest?</span>
                  <p>
                    On the FBD of the book, exactly TWO forces act: <span className="font-mono text-cyan-300">F_EB</span> (downward) and <span className="font-mono text-emerald-300">F_TB</span> (upward). By Newton's First Law, <span className="font-mono">ΣF = F_EB + F_TB = 0</span>. They cancel because they act on the SAME body, NOT because of the Third Law!
                  </p>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: F_EB and F_TB are from two completely separate physical interactions (gravity vs electromagnetic surface repulsion).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 2 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(2)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 4.2 • Walking Mechanics
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Horizontal Ground Reaction Force While Sprinting
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A sprinter of mass m = 70.0 kg starts from the blocks and accelerates forward at a = 4.50 m/s². (a) What is the horizontal force acting on the sprinter? (b) Which physical object exerts this force, and what is its Third-Law reaction partner?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Horizontal Net Force on Sprinter</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F_net,x = m · a = 70.0 kg × 4.50 m/s² = 315.0 N (Forward!)
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Identify the Source of the Force</span>
                  <p>
                    The sprinter pushes backward against the starting block with their spiked shoes with a force of 315 N. By Newton's Third Law, the ground/starting block exerts an equal and opposite forward static friction force of 315 N ON the sprinter's feet.
                  </p>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: You cannot accelerate yourself with internal muscle forces alone; your muscles push against the Earth, and the Earth pushes you forward!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Example 3 */}
          <div className="rounded-2xl border border-white/10 bg-[#080C1F] overflow-hidden">
            <button
              onClick={() => toggleExample(3)}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 font-heading cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-wider block mb-0.5">
                  Example 4.3 • Earth-Apple Gravitational Reaction
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Equal Forces with Astoundingly Different Accelerations
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> An apple of mass m = 0.20 kg drops from a tree branch toward Earth (M_E = 5.97 × 10²⁴ kg). (a) Calculate the gravitational force exerted by Earth on the apple and by the apple on Earth. (b) Calculate the acceleration of the apple. (c) Calculate the acceleration of the Earth toward the apple.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Mutual Gravitational Force</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    F_grav = m · g = 0.20 kg × 9.80 m/s² = 1.96 N
                  </div>
                  <p>By Newton's Third Law, the apple pulls upward on the entire Earth with the exact same force: 1.96 N!</p>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Accelerations of the Two Bodies</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400">
                    a_apple = F / m = 1.96 N / 0.20 kg = 9.80 m/s² (Downward)
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-purple-300">
                    a_Earth = F / M_E = 1.96 N / (5.97 × 10²⁴ kg) ≈ 3.28 × 10⁻²⁵ m/s² (Upward)
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The forces are identical, but Earth's enormous mass renders its upward acceleration completely undetectable (less than a proton diameter over the lifetime of the universe!).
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
              Section 08 • Common Pitfalls in Newton's Third Law
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Action happens first, reaction follows later."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Action and reaction are <em>simultaneous</em>. There is zero time delay. Neither force is the "cause" of the other; they are two sides of a single mutual interaction.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Rockets push against the ambient air."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Rockets work <em>better</em> in vacuum! The combustion chamber pushes high-speed gas out the nozzle, and the departing gas exerts the equal and opposite forward thrust on the rocket.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 04 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Interaction Pair:</strong> F_AB = -F_BA (strictly equal magnitude, opposite direction, same line of action).
            </p>
            <p>
              • <strong>Different Bodies:</strong> Action and reaction act on separate bodies and can never cancel on a single FBD.
            </p>
            <p>
              • <strong>Different Accelerations:</strong> Equal interaction forces produce accelerations inversely proportional to mass: a_A / a_B = m_B / m_A.
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION ────────────────────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for Conservation of Momentum?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Learn how internal third-law forces cancel across a closed system, leading to the master conservation law.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {hasPrevConcept && (
              <button
                onClick={onPrevConcept}
                className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs sm:text-sm font-semibold font-heading transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            )}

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
