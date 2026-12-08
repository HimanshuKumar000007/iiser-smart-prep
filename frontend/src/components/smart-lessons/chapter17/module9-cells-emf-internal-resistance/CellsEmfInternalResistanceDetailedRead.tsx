import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { BatteryInternalResistanceLab } from './BatteryInternalResistanceLab';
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
  BatteryCharging,
  Gauge
} from 'lucide-react';

export const CellsEmfInternalResistanceDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 09 • Electrochemical Sources & Internal Dissipation
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 20 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Cells, EMF & Internal Resistance
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Non-electrostatic origins of electromotive force <InlineMath math="\mathcal{E}" />, discharging (<InlineMath math="V = \mathcal{E} - Ir" />) vs charging (<InlineMath math="V = \mathcal{E} + Ir" />), lost volts, and full analytical proof of the Maximum Power Transfer Theorem.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Terminal Voltage <InlineMath math="V = \mathcal{E} \mp Ir" />
            </span>
            <span className="flex items-center gap-1.5">
              <Gauge className="w-4 h-4 text-amber-400" />
              Lost Volts <InlineMath math="V_{\text{lost}} = Ir" />
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Max Power Transfer (<InlineMath math="R = r" />)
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
          The Need for a Non-Electrostatic &ldquo;Charge Elevator&rdquo;
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In electrostatics, the electric field is conservative: the line integral of electrostatic field around any closed loop is identically zero (<InlineMath math="\oint \vec{E}_e \cdot d\vec{\ell} = 0" />). Therefore, pure electrostatic forces alone cannot drive a continuous current around a closed circuit!
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          In an external circuit, positive charge naturally &ldquo;falls&rdquo; from high potential (<InlineMath math="+" /> terminal) to low potential (<InlineMath math="-" /> terminal). To maintain steady circulation, there must be a mechanism inside the battery that lifts charges back from low potential to high potential—against the internal opposing electrostatic field.
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">Non-Electrostatic Chemical Affinity:</strong>
          Inside an electrochemical cell, chemical redox reactions exert non-electrostatic forces <InlineMath math="\vec{F}_n" /> on ions at the electrode interfaces. This chemical pump transports positive charge from the negative cathode to the positive anode, performing mechanical work against electrostatic repulsion.
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL DEFINITIONS                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Definitions
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Electromotive Force (EMF), Terminal Voltage & Internal Resistance
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Electromotive Force (<InlineMath math="\mathcal{E}" />)
            </span>
            <p>
              The maximum potential difference between the electrodes of a cell when no current is drawn from it (open circuit). Formally, it equals the non-electrostatic work done per unit positive charge in circulating it completely around the circuit:
            </p>
            <BlockMath math="\mathcal{E} = \frac{dW_{\text{non-electrostatic}}}{dq}" />
            <p className="text-xs text-slate-400">
              Despite its historical name, EMF is <strong className="text-white">not a mechanical force</strong> (in Newtons); it is an electric potential (measured in Volts).
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Internal Resistance (\(r\))
            </span>
            <p>
              The inherent finite resistance offered by the liquid/gel electrolyte, porous separators, and electrode interfaces to the migration of ions inside the cell:
            </p>
            <BlockMath math="r \propto \frac{d}{A \cdot c}" />
            <p className="text-xs text-slate-400">
              Internal resistance increases with electrode separation <InlineMath math="d" />, decreases with electrode plate surface area <InlineMath math="A" />, and increases as electrolyte ionic concentration <InlineMath math="c" /> depletes during battery discharge.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Terminal Potential Difference (\(V\))
            </span>
            <p>
              The actual potential difference measured across the external terminals of the cell when an electric current <InlineMath math="I" /> flows through an external load.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — OPERATING REGIMES: DISCHARGING VS CHARGING            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Three Canonical Operating Regimes
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Discharging, Charging & Boundary Limits
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              1. Discharging Regime (Delivering Power to Load)
            </span>
            <p>
              Current flows out of the positive terminal:
            </p>
            <BlockMath math="I = \frac{\mathcal{E}}{R + r}" />
            <BlockMath math="V = \mathcal{E} - I r = I R < \mathcal{E}" />
            <p className="text-slate-400 text-xs">
              Here, terminal voltage is strictly <strong className="text-white">less than EMF</strong> by the internal electrolyte voltage drop <InlineMath math="Ir" /> (&ldquo;lost volts&rdquo;).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              2. Charging Regime (Absorbing Power from External Charger)
            </span>
            <p>
              An external source forces current into the positive terminal:
            </p>
            <BlockMath math="V_{\text{terminal}} = \mathcal{E} + I r > \mathcal{E}" />
            <p className="text-slate-400 text-xs">
              During charging, the applied terminal voltage must be strictly <strong className="text-white">greater than EMF</strong> to overcome both the chemical EMF and the internal resistive drop!
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
            3. Open-Circuit vs Short-Circuit Limits
          </span>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-white">Open Circuit (\(R \to \infty\)):</strong> <InlineMath math="I = 0 \implies V = \mathcal{E}" />. An ideal voltmeter (with infinite impedance) reads the true EMF.</li>
            <li><strong className="text-white">Short Circuit (\(R = 0\)):</strong> <InlineMath math="V = 0 \implies I_{\text{sc}} = \frac{\mathcal{E}}{r}" />. The short-circuit current is constrained purely by the cell’s internal resistance, which causes massive internal Joule heating and potential explosion.</li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — MAXIMUM POWER TRANSFER THEOREM                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Mathematical Derivation: Maximum Power Transfer Theorem
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Full Calculus Proof of the Matched Impedance Condition \(R = r\)
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p className="font-semibold text-amber-400">Step 1: Express delivered load power as a function of R</p>
          <p>
            The electrical power delivered to the external load resistor <InlineMath math="R" /> is:
          </p>
          <BlockMath math="P(R) = I^2 R = \left( \frac{\mathcal{E}}{R + r} \right)^2 R = \frac{\mathcal{E}^2 R}{(R + r)^2}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 2: Differentiate with respect to load resistance R</p>
          <p>
            Applying the quotient rule of calculus:
          </p>
          <BlockMath math="\frac{dP}{dR} = \mathcal{E}^2 \left[ \frac{(R + r)^2 \cdot \frac{d}{dR}(R) - R \cdot \frac{d}{dR}(R + r)^2}{(R + r)^4} \right]" />
          <BlockMath math="\frac{dP}{dR} = \mathcal{E}^2 \left[ \frac{(R + r)^2 - 2R(R + r)}{(R + r)^4} \right] = \mathcal{E}^2 \left[ \frac{(R + r) - 2R}{(R + r)^3} \right] = \mathcal{E}^2 \left[ \frac{r - R}{(R + r)^3} \right]" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 3: Extremum condition</p>
          <p>
            Setting <InlineMath math="\frac{dP}{dR} = 0" />:
          </p>
          <BlockMath math="r - R = 0 \implies R = r" />
          <p className="text-xs text-slate-400">
            Evaluating the second derivative <InlineMath math="\left. \frac{d^2P}{dR^2} \right|_{R=r} = -\frac{\mathcal{E}^2}{8r^3} < 0" />, confirming a local and global maximum.
          </p>

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">Step 4: Maximum delivered power and efficiency</p>
          <BlockMath math="P_{\max} = P(r) = \frac{\mathcal{E}^2 r}{(r + r)^2} = \frac{\mathcal{E}^2 r}{4r^2} = \frac{\mathcal{E}^2}{4r}" />
          <p>
            The electrical transfer efficiency under this matched condition is:
          </p>
          <BlockMath math="\eta = \frac{P_{\text{load}}}{P_{\text{total}}} = \frac{I^2 R}{I^2 (R + r)} = \frac{r}{r + r} = \frac{1}{2} = 50\%" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Crucial Physical Insight: At maximum power transfer, exactly half the chemical energy is delivered to the load, while the other 50% is unavoidably wasted as internal heat inside the cell electrolyte!
          </p>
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

        <BatteryInternalResistanceLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — EXPERIMENTAL DETERMINATION OF EMF & r                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Experimental Determination of <InlineMath math="\mathcal{E}" /> and <InlineMath math="r" />
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Linear Graphical Method: <InlineMath math="V" /> vs <InlineMath math="I" /> Characteristics
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Rearranging the terminal voltage equation into slope-intercept form (<InlineMath math="y = mx + c" />):
          </p>
          <BlockMath math="V = -r \cdot I + \mathcal{E}" />
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm">
            <li>When current <InlineMath math="I = 0" /> (<InlineMath math="y" />-intercept): <InlineMath math="V = \mathcal{E}" /> (provides the cell EMF directly).</li>
            <li>The negative slope of the straight line equals the cell’s internal resistance: <InlineMath math="\text{Slope} = \frac{dV}{dI} = -r" />.</li>
            <li>The <InlineMath math="x" />-intercept (where <InlineMath math="V = 0" />) yields the short-circuit current: <InlineMath math="I_{\text{sc}} = \frac{\mathcal{E}}{r}" />.</li>
          </ul>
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Can terminal voltage <InlineMath math="V" /> ever exceed the cell EMF <InlineMath math="\mathcal{E}" />?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-emerald-400">Yes!</strong> When a rechargeable secondary accumulator cell is being charged by an external supply, current is driven into the positive terminal. By Kirchhoff’s rule, <InlineMath math="V = \mathcal{E} + Ir" />, which is strictly <strong className="text-white">greater than <InlineMath math="\mathcal{E}" /></strong>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;To maximize power efficiency, should we match \(R = r\)?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">Do not confuse maximum power with maximum efficiency!</strong> At matched impedance (<InlineMath math="R = r" />), power delivered is maximized, but efficiency is only 50%. To maximize electrical efficiency (<InlineMath math="\eta \to 100\%" />), one requires <InlineMath math="R \gg r" /> (as in domestic power grids).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 09 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>EMF <InlineMath math="\mathcal{E}" /> is the work done per unit charge by non-electrostatic chemical forces (open-circuit voltage).</li>
          <li>Discharging: <InlineMath math="V = \mathcal{E} - Ir" />; Charging: <InlineMath math="V = \mathcal{E} + Ir" />.</li>
          <li>Lost volts: <InlineMath math="V_{\text{lost}} = Ir" />, dissipated in the electrolyte.</li>
          <li>Maximum Power Transfer Theorem: Load power peaks when <InlineMath math="R = r" />, giving <InlineMath math="P_{\max} = \frac{\mathcal{E}^2}{4r}" /> with 50% efficiency.</li>
        </ul>
      </footer>
    </article>
  );
};
