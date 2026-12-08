import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Zap,
  Gauge,
  Cpu,
  TrendingUp
} from 'lucide-react';
import { PowerLabWidget } from './PowerLabWidget';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function PowerDetailedRead({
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
          Work vs The Rate of Doing Work: What is Power?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          Imagine moving 1,000 kilograms of bricks from the ground floor to the roof of a five-story building (height h = 15 m). A single construction laborer carrying one brick at a time on their shoulder can accomplish this task in 8 full working days. An industrial electric crane can lift all 1,000 kg in a single pallet to the roof in just 15 seconds.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-heading">
          In both cases, the mechanical work done against gravity is strictly identical: W = mgh = (1000 kg) × (9.8 m/s²) × (15 m) = 147,000 Joules. Yet, there is an immense practical difference: the crane delivers that work <strong className="text-amber-300">over 46,000 times faster</strong>!
        </p>

        {/* Fundamental Definition Box */}
        <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold font-mono text-sm">
            <Lightbulb className="w-4 h-4 text-amber-400" />
            <span>Definition of Mechanical Power</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-heading">
            <strong>Power (P)</strong> is the time rate at which mechanical work is performed, or equivalently, the time rate at which energy is transferred or transformed.
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-amber-200/90">
            Scalar Nature: Power is a scalar quantity. Its dimension is [M L² T⁻³].
          </div>
        </div>
      </section>

      {/* ── SECTION 02: AVERAGE VS INSTANTANEOUS POWER ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Mathematical Formulation
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Average Power vs Instantaneous Dot Product: P = F · v
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          {/* Average Power */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Average Power (P_avg)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Macro Time Interval Δt</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              Total work ΔW performed divided by the finite time duration Δt required to perform it:
            </p>
            <div className="p-3 rounded-lg bg-black/40 font-mono text-center text-sm text-cyan-300 font-bold">
              P_avg = ΔW / Δt
            </div>
            <p className="text-[11px] text-white/60 font-heading">Averages out all fluctuations during the interval.</p>
          </div>

          {/* Instantaneous Power */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Instantaneous Power (P)
            </span>
            <h4 className="text-sm font-bold text-white font-heading">Exact Dot Product at Time t</h4>
            <p className="text-[11.5px] text-white/70 leading-relaxed font-heading">
              The instantaneous time derivative of work dW/dt:
            </p>
            <div className="p-3 rounded-lg bg-black/40 font-mono text-center text-sm text-amber-300 font-bold">
              P = dW / dt = (F · dr) / dt = F · v = F · v · cos(θ)
            </div>
            <p className="text-[11px] text-white/60 font-heading">where v = dr/dt is the instantaneous velocity of the point of application.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: UNITS & CONVERSIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Units & Mechanical Efficiency
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Watts, Horsepower, and the Kilowatt-Hour Trap
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1 font-mono text-xs">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-center">
            <span className="text-amber-300 font-bold block text-sm">1 Watt (W)</span>
            <p className="text-white/80 font-heading">SI Base Unit</p>
            <div className="p-2 rounded bg-black/40 text-cyan-300">
              1 W = 1 J/s = 1 N·m/s = 1 kg·m²/s³
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-center">
            <span className="text-amber-300 font-bold block text-sm">1 Horsepower (hp)</span>
            <p className="text-white/80 font-heading">Imperial / Engineering</p>
            <div className="p-2 rounded bg-black/40 text-cyan-300">
              1 hp = 746 Watts = 0.746 kW
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5 text-center">
            <span className="text-amber-300 font-bold block text-sm">1 Kilowatt-Hour (kWh)</span>
            <p className="text-rose-300 font-heading font-bold">UNIT OF ENERGY (NOT POWER!)</p>
            <div className="p-2 rounded bg-black/40 text-emerald-300">
              1 kWh = (10³ W) × (3600 s) = 3.6 × 10⁶ J = 3.6 MJ
            </div>
          </div>
        </div>

        {/* Mechanical Efficiency Box */}
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-emerald-300">Mechanical Efficiency (η)</span>
          <p className="text-xs text-white/70 font-heading leading-relaxed">
            In any machine, motor, or transmission system, part of the input power is dissipated by friction, viscous fluid drag, or electrical resistance. Efficiency is defined as:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-emerald-300 font-bold">
            η = (P_useful_output / P_total_input) × 100% &nbsp; (0% ≤ η ≤ 100%)
          </div>
          <p className="text-[11px] text-white/60 font-heading leading-relaxed">
            An ideal mechanical machine is 100% efficient (η = 1). Real machines have η &lt; 100% due to friction and sound generation. <em>Physics Note:</em> The thermodynamic Carnot limit (η_Carnot = 1 - T_cold / T_hot) applies specifically to <strong>heat engines</strong> converting thermal energy to work, whereas purely mechanical devices are limited only by frictional dissipation.
          </p>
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
          Vehicle & Incline Power Calculator
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-heading">
          Experiment with mass, cruising speed, road incline slope, and aerodynamic drag. Observe how P = F · v dictates power requirements and fuel / electrical consumption.
        </p>

        <PowerLabWidget />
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
          Constant Force Acceleration vs Constant Power Acceleration
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2 text-xs font-mono">
            <span className="text-cyan-300 font-bold block uppercase">Case A: Constant Applied Force (F = const)</span>
            <p className="text-white/70 font-heading text-[11.5px]">Acceleration is constant: a = F/m, so velocity grows linearly: v(t) = a t. Power delivered is:</p>
            <div className="p-2 rounded bg-black/40 text-center text-cyan-300">
              P(t) = F · v(t) = F · (a t) = m a² t ∝ t
            </div>
            <p className="text-white/50 text-[10.5px] font-heading">Power increases linearly with elapsed time! Maintaining a constant force on a speeding vehicle requires ever-increasing power.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2 text-xs font-mono">
            <span className="text-amber-300 font-bold block uppercase">Case B: Constant Engine Power (P = const)</span>
            <p className="text-white/70 font-heading text-[11.5px]">When net power P delivered to a vehicle of mass m is constant: P = m v (dv/dt). Integrating with initial speed v_0:</p>
            <div className="p-2 rounded bg-black/40 text-center text-amber-300">
              v(t) = √(v₀² + 2Pt/m) &nbsp; ⟹ &nbsp; If v₀ = 0: v(t) = √(2Pt/m) ∝ t^(1/2)
            </div>
            <p className="text-white/70 text-[11px] font-heading leading-relaxed">
              Displacement scales as x(t) ∝ t^(3/2), and acceleration decreases as a(t) = P / (m v) ∝ t^(-1/2).
            </p>
            <div className="p-2 rounded bg-black/40 border border-amber-500/20 text-[10.5px] text-amber-200 font-heading leading-relaxed">
              <strong>Physical Reality at Low Speed:</strong> As v → 0, F = P/v → ∞, which is physically impossible (limited by tire traction μ_s N). Real vehicles accelerate at roughly constant force (v ∝ t) in low gears, transitioning to constant power (v ∝ t^(1/2)) at higher speeds.
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: SCIENTIFIC CONNECTIONS ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Scientific Connections & Biomechanics
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Human Metabolic Power & Formula 1 Aerodynamic Drag
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 text-xs font-mono font-bold">
              <Zap className="w-4 h-4" />
              <span>Human Metabolic Energy Expenditure</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              A resting human body maintains a Basal Metabolic Rate (BMR) of approximately 80 to 100 Watts (equivalent to a standard incandescent light bulb) powering heart contraction, sodium-potassium pumps, and brain neural firing. An elite Olympic cyclist in a sprint produces over 1,200 to 1,500 Watts of mechanical power for 15 seconds.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
              <Gauge className="w-4 h-4" />
              <span>The Dreaded v³ Drag Scaling</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-heading">
              At highway and racing speeds, aerodynamic air drag dominates: F_drag = ½ ρ C_d A v² ∝ v². The engine power needed to overcome drag is: <strong>P = F_drag · v ∝ v³</strong>! Doubling vehicle speed from 100 km/h to 200 km/h requires an EIGHT-FOLD (2³ = 8x) increase in engine power output.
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
          Exam-Caliber Solved Problems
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
                  Example 8.1 • High-Rise Passenger Elevator Motor Rating
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Calculating minimum motor horsepower required for elevator ascent
                </h4>
              </div>
              {openExampleId === 1 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 1 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> An elevator cab has a mass of 1,800 kg and carries passengers of total mass 600 kg. A constant frictional force of 4,000 N opposes the motion. The elevator ascends upward at a constant speed of v = 3.0 m/s. Take g = 9.8 m/s². (a) What is the minimum mechanical power delivered by the motor in Watts and Horsepower? (b) If motor efficiency is η = 75%, what electrical power is drawn from the building grid?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Compute Total Upward Tension Force T</span>
                  <p className="text-xs">
                    Total mass M = 1800 + 600 = 2400 kg. Moving at constant speed (a = 0) implies upward cable tension balances downward gravity plus downward friction:
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    T = M g + f_friction = (2400 × 9.8) + 4000 = 23,520 + 4000 = 27,520 N
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Calculate Useful Mechanical Power P_useful</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    P_useful = T · v = (27,520 N) × (3.0 m/s) = 82,560 W = 82.56 kW
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    P_useful in hp = 82,560 / 746 ≈ 110.7 hp
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Calculate Electrical Input Power</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    P_input = P_useful / 0.75 = 82.56 kW / 0.75 = 110.08 kW ≈ 147.6 hp
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Conclusion: The building must supply 110.08 kW of electrical power to safely hoist the loaded elevator cab.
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
                  Example 8.2 • Water Pump Lifting and Discharging Jet
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white font-heading">
                  Power required to both lift mass and impart exit kinetic energy
                </h4>
              </div>
              {openExampleId === 2 ? <ChevronUp className="w-5 h-5 text-white/60 shrink-0" /> : <ChevronDown className="w-5 h-5 text-white/60 shrink-0" />}
            </button>

            {openExampleId === 2 && (
              <div className="p-4 sm:p-6 border-t border-white/10 bg-[#040611] space-y-4 text-xs sm:text-sm font-heading leading-relaxed">
                <p className="text-white/80">
                  <strong>Problem:</strong> A water pump lifts water from a depth of h = 20.0 m at a rate of 10.0 kg/s and discharges it horizontally from a nozzle with a speed of v = 10.0 m/s. Take g = 9.8 m/s². What is the minimum power required by the pump?
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 text-white/70">
                  <span className="text-amber-300 font-bold block font-mono">Step 1: Write Rate of Energy Transfer P = dE/dt</span>
                  <p className="text-xs">
                    The total energy imparted to a mass dm of water is its gravitational potential energy gain plus its kinetic energy gain: dE = dm · g · h + ½ dm · v².
                  </p>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    P = (dm/dt) · [ g h + ½ v² ]
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 2: Plug in Numerical Values (dm/dt = 10 kg/s)</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    P_lift = (dm/dt) · g · h = 10.0 × 9.8 × 20.0 = 1,960 W
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-cyan-300">
                    P_kinetic = ½ (dm/dt) · v² = 0.5 × 10.0 × (10.0)² = 500 W
                  </div>

                  <span className="text-amber-300 font-bold block font-mono pt-1">Step 3: Total Power Required</span>
                  <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-emerald-300 font-bold">
                    P_total = 1,960 W + 500 W = 2,460 W = 2.46 kW ≈ 3.30 hp
                  </div>
                  <p className="text-emerald-300 font-semibold pt-1">
                    Trap Alert: Students often calculate only the potential energy mgh (1,960 W) and forget the kinetic energy required to eject the stream of water!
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
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 1: "A Kilowatt-Hour (kWh) is a unit of power."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                A kilowatt is power, but multiplying by time (hours) gives ENERGY! 1 kWh = Power × Time = (1000 J/s) × (3600 s) = 3.6 × 10⁶ Joules. Your household electric meter measures energy, not power.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 space-y-1.5 text-xs">
              <span className="text-rose-400 font-bold block font-heading">❌ Trap 2: "For constant power, acceleration is constant."</span>
              <p className="text-rose-200/80 leading-relaxed font-heading">
                Since P = F v = m a v = const, acceleration satisfies a = P / (m v). As speed v increases, acceleration actually DECREASES inversely with speed!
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
              • <strong>Power:</strong> Rate of doing work. Average: P_avg = ΔW/Δt; Instantaneous: P = dW/dt = F · v = F v cos θ.
            </p>
            <p>
              • <strong>SI Unit:</strong> 1 Watt = 1 J/s. 1 hp = 746 W. 1 kWh = 3.6 MJ (energy).
            </p>
            <p>
              • <strong>Constant Power Dynamics:</strong> v(t) ∝ t^(1/2), x(t) ∝ t^(3/2), a(t) ∝ t^(-1/2).
            </p>
          </div>
        </div>
      </section>

      {/* ── MODULE COMPLETION & NAVIGATION (EXACTLY ONE COMPLETION BUTTON) ─── */}
      <section className="pt-6 sm:pt-10">
        <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Ready for the grand finale on Collisions?
            </h4>
            <p className="text-xs text-white/50 font-heading">
              Mark this module complete and proceed to Collisions in One and Two Dimensions.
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
