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
import { CircularDynamicsLabWidget } from './CircularDynamicsLabWidget';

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

export function CircularDynamicsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept,
  allModulesCompleted,
  onNavigate
}: Props) {
  const [openExampleId, setOpenExampleId] = useState<number | null>(1);

  const toggleExample = (id: number) => {
    setOpenExampleId(openExampleId === id ? null : id);
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16">
      {/* ── SECTION 01: FROM KINEMATICS TO DYNAMICS ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 01 • The Dynamic Requirement
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          From Kinematics to Dynamics: What Bends the Path?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In Chapter 3, we studied the <em>kinematics</em> of uniform circular motion: a particle traversing a circle of radius r at constant speed v experiences an inward radial acceleration of magnitude <span className="font-mono text-amber-300">a_c = v² / r</span>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Now, in Chapter 4, we ask the <em>dynamic question</em>: By Newton's Second Law (F_net = ma), what physical forces produce this centripetal acceleration?
        </p>

        {/* Master Radial Equation */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3 font-heading">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>The Radial Net Force Equation</span>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs font-mono text-center">
            <div className="text-amber-300 font-bold text-base sm:text-lg">
              ΣF_radial = m · a_c = m · (v² / r) = m · ω² · r
            </div>
            <p className="text-white/70 text-[11.5px] pt-1">
              Directed radially inward toward the instantaneous center of curvature at every moment.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: WHAT PROVIDES CENTRIPETAL FORCE? ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Physical Interaction Sources
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Centripetal Force is a Role, NOT a New Force!
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          This is the single most important conceptual principle in circular dynamics:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-rose-500/10 to-transparent border border-rose-500/30 space-y-3 text-xs sm:text-sm font-heading">
          <span className="text-rose-400 font-mono font-bold uppercase block">
            ⚠️ The "Extra Arrow" Fatal Error on FBDs:
          </span>
          <p className="text-white/90 leading-relaxed">
            "Centripetal force" is NOT a new physical interaction like gravity, friction, or tension. It is merely the <strong>label given to the net radial component</strong> of real physical forces already acting on the body!
          </p>
          <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5 text-xs">
            <span className="text-amber-300 font-bold font-mono">Real Physical Providers:</span>
            <ul className="list-disc pl-5 space-y-1 text-white/70">
              <li><strong className="text-white">Whirling stone on a string:</strong> Provided by <em>String Tension T</em>.</li>
              <li><strong className="text-white">Car turning on level asphalt:</strong> Provided by <em>Static Friction f_s</em> between tires and pavement.</li>
              <li><strong className="text-white">Moon orbiting Earth:</strong> Provided by <em>Earth's Gravitational Attraction W</em>.</li>
              <li><strong className="text-white">Car on a banked frictionless curve:</strong> Provided by the <em>horizontal component of Normal Reaction (N sin θ)</em>.</li>
            </ul>
          </div>
          <p className="text-rose-300 font-bold text-[11px] font-mono">
            NEVER draw an arrow labeled "F_centripetal" in addition to real forces on an FBD. Doing so counts the same physical force twice!
          </p>
        </div>
      </section>

      {/* ── SECTION 03: WHIRLING STONE & VERTICAL CIRCLES ─────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • String Tension Dynamics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Stone Whirling in a Circle: Horizontal vs Vertical
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-cyan-300 font-mono font-bold uppercase block">
              1. Horizontal Whirling on a Smooth Surface
            </span>
            <p className="text-white/70 leading-relaxed">
              For a stone whirling on a frictionless horizontal tabletop, the taut string lies strictly in the horizontal plane and provides the full radial force:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-cyan-300 font-bold">
              T = m · v² / r
            </div>
            <p className="text-white/50 text-[11px] leading-relaxed">
              Important Distinction: In a <em>conical pendulum</em> (whirling freely in air from a fixed ceiling pivot), the string is inclined at angle θ to vertical. Tension has two roles: its vertical component balances gravity (<span className="font-mono text-white">T cos θ = mg</span>), while its horizontal component supplies centripetal acceleration (<span className="font-mono text-white">T sin θ = m v² / r ⟹ tan θ = v² / (rg)</span>).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="text-purple-300 font-mono font-bold uppercase block">
              2. Vertical Circle Dynamics (Free Whirl Under Gravity)
            </span>
            <p className="text-white/70 leading-relaxed">
              For a mass tied to an inextensible light string whirling in a vertical plane subject only to gravity and tension:
            </p>
            <div className="p-2.5 rounded-lg bg-[#040611] font-mono text-center text-purple-300 font-bold space-y-1">
              <div>Bottom: T_bottom = m(v_b² / r) + mg</div>
              <div>Top: T_top = m(v_t² / r) - mg</div>
            </div>
            <p className="text-white/50 text-[11px] leading-relaxed">
              Under this unforced string-and-gravity model, bottom tension is maximal because the string simultaneously supports the object's full weight and provides centripetal acceleration. Loop completion requires <span className="font-mono text-white">T_top ≥ 0 ⟹ v_top,min = √(gr)</span>. (Note: In externally driven systems, tension distributions can differ).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: LEVEL ROAD TURNING ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Level Highway Turns
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Car Turning on a Flat Level Road
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          When a vehicle navigates a flat circular bend of radius r, the only horizontal force acting on the tires is <strong className="text-amber-300">static friction</strong> pointing toward the center of the curve:
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2.5 text-xs font-mono">
          <div className="space-y-1 text-white/70 font-heading">
            <p>1. Vertical balance: <span className="font-mono text-white">N = mg</span></p>
            <p>2. Radial requirement: <span className="font-mono text-white">f_s = m · v² / r</span></p>
            <p>3. Static friction threshold: <span className="font-mono text-white">f_s ≤ μ_s · N = μ_s · mg</span></p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center text-emerald-400 font-bold text-sm sm:text-base">
            m · (v² / r) ≤ μ_s · m · g ⟹ v_max = √(μ_s · r · g)
          </div>
          <p className="text-white/60 font-heading text-xs pt-1 leading-relaxed">
            In this simplified point-particle friction model, the vehicle mass m cancels completely. In real-world engineering, heavy commercial trucks and light motorcycles do not share identical safe cornering limits due to differences in tire compound grip, center-of-mass height, and rollover stability thresholds.
          </p>
        </div>
      </section>

      {/* ── SECTION 05: BANKED ROADS WITHOUT FRICTION ──────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Ideal Frictionless Banking
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Banked Roads: The Ingenious Elimination of Lateral Friction
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          To prevent relying on unpredictable tire friction on icy or rainy days, civil engineers tilt ("bank") the road at an angle θ above horizontal.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs font-heading">
          <p className="text-white/80">
            Resolving the normal reaction N into vertical and horizontal components:
          </p>
          <div className="p-3 rounded-xl bg-[#040611] font-mono text-center text-cyan-300 space-y-1">
            <div>Vertical balance: N · cos θ = mg ⟹ N = mg / cos θ</div>
            <div>Horizontal inward force: N · sin θ = m · v² / r</div>
          </div>
          <p className="text-white/80 pt-1">
            Dividing the radial equation by the vertical equation eliminates both N and m:
          </p>
          <div className="p-3 rounded-xl bg-black/40 font-mono text-center text-amber-300 font-bold text-sm sm:text-base border border-white/5">
            tan θ = v² / (r · g) ⟹ v_opt = √(r · g · tan θ)
          </div>
          <p className="text-white/70 text-[11.5px]">
            At this rated <strong>optimum speed (v_opt)</strong>, the car executes the curve with zero tire friction and zero lateral wear. Even on a sheet of frictionless ice, the vehicle glides smoothly around the turn!
          </p>
        </div>
      </section>

      {/* ── SECTION 06: BANKED ROADS WITH FRICTION ─────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Comprehensive Friction Mechanics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Banked Roads with Static Friction (Safe Speed Window)
        </h2>
        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
          In reality, road friction provides a wide buffer around the rated speed:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1 text-xs font-heading">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-emerald-500/30 space-y-1.5">
            <span className="text-emerald-300 font-mono font-bold uppercase block">
              Maximum Safe Speed (v_max)
            </span>
            <p className="text-white/70">
              When traveling faster than v_opt, the car tends to skid up the incline; static friction points <em>downward along the ramp</em>:
            </p>
            <div className="p-2 rounded-lg bg-[#040611] font-mono text-center text-emerald-400 font-bold text-[11.5px]">
              v_max = √[ r·g · (μ_s + tan θ) / (1 - μ_s·tan θ) ]
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/30 space-y-1.5">
            <span className="text-cyan-300 font-mono font-bold uppercase block">
              Minimum Safe Speed (v_min)
            </span>
            <p className="text-white/70">
              When traveling slower than v_opt on steep banking, the car tends to slip inward; static friction points <em>upward along the ramp</em>:
            </p>
            <div className="p-2 rounded-lg bg-[#040611] font-mono text-center text-cyan-300 font-bold text-[11.5px]">
              v_min = √[ r·g · (tan θ - μ_s) / (1 + μ_s·tan θ) ]
            </div>
          </div>
        </div>

        {/* Critical Formula Validity & Edge Cases Box */}
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2 text-xs font-heading">
          <span className="text-amber-400 font-mono font-bold block">Critical Formula Edge Cases:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/70 text-[11.5px]">
            <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 space-y-1">
              <span className="text-emerald-300 font-mono font-bold block">Case 1: μ_s ≥ tan θ (No Minimum Speed)</span>
              <p>
                When static friction coefficient is at least tan θ, friction alone prevents downward slipping even when the vehicle comes to a complete halt. Therefore, <span className="font-mono text-white">v_min = 0</span>. (Never evaluate a negative square root).
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#040611] border border-white/5 space-y-1">
              <span className="text-purple-300 font-mono font-bold block">Case 2: 1 - μ_s·tan θ ≤ 0 (No Finite Maximum)</span>
              <p>
                When μ_s ≥ cot θ, the denominator becomes non-positive. Under this ideal Coulomb model, outward skidding cannot occur at any finite speed. In real life, tire grip limits and vehicle rollover dictate upper speed bounds.
              </p>
            </div>
          </div>
        </div>

        <CircularDynamicsLabWidget />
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
                  Example 8.1 • Horizontal Whirling Stone
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  String Tension and Maximum Non-Breaking Speed
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A stone of mass m = 0.50 kg is tied to one end of a light string of length r = 1.20 m and whirled in a horizontal circle on a frictionless table. (a) Calculate the tension in the string when whirled at speed v = 6.0 m/s. (b) If the string can withstand a maximum tension of T_max = 72.0 N before snapping, find the maximum speed the stone can maintain.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Tension for v = 6.0 m/s</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    T = m · v² / r = (0.50 kg × 36.0 m²/s²) / 1.20 m = 18.0 / 1.20 = 15.0 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Maximum Breaking Speed</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    T_max = m · v_max² / r ⟹ v_max = √[ (T_max · r) / m ]<br />
                    v_max = √[ (72.0 N × 1.20 m) / 0.50 kg ] = √[ 86.4 / 0.50 ] = √172.8 ≈ 13.15 m/s
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: At 6.0 m/s the tension is 15.0 N; the string snaps if the speed exceeds 13.15 m/s.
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
                  Example 8.2 • Level Highway Curve
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Determining the Non-Skidding Speed Limit on Flat Road
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A highway curve of radius r = 150.0 m is constructed completely level (unbanked). The coefficient of static friction between tire rubber and dry asphalt is μ_s = 0.60. (Take g = 9.80 m/s²). What is the maximum safe turning speed in km/h?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Apply Level Road Friction Limit</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v_max = √(μ_s · r · g) = √(0.60 × 150.0 m × 9.80 m/s²) = √882.0 ≈ 29.70 m/s
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Convert to km/h</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    v_max (km/h) = 29.70 × (3600 / 1000) = 29.70 × 3.6 ≈ 106.92 km/h
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The maximum non-skidding speed is 106.9 km/h. Exceeding this speed causes the vehicle to break friction and spin outward!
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
                  Example 8.3 • Banked Racetrack Engineering
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Rated Design Speed and Friction Limits on Banked Turn
                </h4>
              </div>
              {openExampleId === 3 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 3 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A curved racetrack of radius r = 200.0 m is banked at θ = 18.0° (tan 18° ≈ 0.3249). The coefficient of static friction is μ_s = 0.20. Taking g = 9.80 m/s², calculate: (a) the optimum rated design speed with zero friction, and (b) the maximum safe speed without skidding.
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Rated Frictionless Design Speed</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    v_opt = √(r · g · tan θ) = √(200.0 × 9.80 × 0.3249) = √636.8 ≈ 25.24 m/s<br />
                    v_opt (km/h) = 25.24 × 3.6 ≈ 90.85 km/h
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-2">Step 2: Compute Maximum Safe Speed with Friction</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-400 font-bold">
                    Numerator = 0.20 + 0.3249 = 0.5249<br />
                    Denominator = 1 - (0.20 × 0.3249) = 1 - 0.0650 = 0.9350<br />
                    v_max = √[ 200.0 × 9.80 × (0.5249 / 0.9350) ] = √[ 1960 × 0.5614 ] = √1100.3 ≈ 33.17 m/s<br />
                    v_max (km/h) = 33.17 × 3.6 ≈ 119.4 km/h
                  </div>

                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: Optimal speed is 90.9 km/h (zero tire wear); with static friction buffer, the car can safely reach up to 119.4 km/h without outward skidding.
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
              Section 08 • Common Pitfalls in Circular Dynamics
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "Drawing centrifugal force in an inertial frame."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Centrifugal force is a pseudo-force appearing ONLY in rotating non-inertial frames! In the true ground (inertial) frame, only inward physical forces exist.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "Banking only works if there is friction."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                The entire purpose of banking is to eliminate the need for friction! At the rated speed v = √(rg tan θ), the horizontal component of normal force N sin θ provides 100% of the centripetal acceleration.
              </p>
            </div>
          </div>
        </div>

        {/* Final Revision Summary */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-sm">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>Module 08 Summary Takeaway</span>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm text-white/80 leading-relaxed font-heading">
            <p>
              • <strong>Dynamic Requirement:</strong> ΣF_radial = mv² / r (provided by real physical interactions).
            </p>
            <p>
              • <strong>Level Road:</strong> v_max = √(μ_s r g) (independent of vehicle mass).
            </p>
            <p>
              • <strong>Banked Road:</strong> tan θ = v² / (rg) (rated design speed v_opt = √(rg tan θ) requires zero friction).
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & CHAPTER FINISH NAVIGATION ────────────────── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              {allModulesCompleted || isCompleted
                ? 'Completed All 8 Modules of Laws of Motion!'
                : "You've reached the final lesson of Chapter 4."}
            </h4>
            <p className="text-xs text-white/50 font-heading">
              {allModulesCompleted || isCompleted
                ? 'Congratulations on mastering Newtonian dynamics! Proceed to Chapter 05: Work, Energy and Power.'
                : "Mark this module complete when ready to update your master curriculum progress."}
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

            <button
              onClick={() => onNavigate?.('lesson_reader:phy_work_energy')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white text-xs sm:text-sm font-bold font-heading transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Proceed to Chapter 05</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
