import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { WheatstoneBridgeLab } from './WheatstoneBridgeLab';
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
  Sliders,
  Scale
} from 'lucide-react';

export const WheatstoneBridgeDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 12 • Precision Null Metrology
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
              Wheatstone Bridge & Metre Bridge
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Precision null-deflection measurement: full derivation of the balanced condition <InlineMath math="P/Q = R/S" />, reciprocal battery-galvanometer invariance, bridge sensitivity optimization, and metre bridge slide-wire resistance metrology with end corrections.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Balanced Condition <InlineMath math="\frac{P}{Q} = \frac{R}{S}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-amber-400" />
              Metre Bridge <InlineMath math="S = R \frac{100 - \ell}{\ell}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-amber-400" />
              Optimal Sensitivity at <InlineMath math="\ell \approx 50\text{ cm}" />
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
          The Genius of the Null-Deflection Method
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          Standard deflection meters (moving-coil ammeters and voltmeters) inevitably draw electric current from the circuit to actuate their needles. This unavoidable current draw distorts the circuit’s operating point, introducing systematic measurement loading errors.
        </p>

        <p className="text-sm sm:text-base text-slate-300">
          In 1833, Samuel Hunter Christie designed and Sir Charles Wheatstone popularized a revolutionary alternative: <strong className="text-white">null-deflection potentiometry</strong>. Instead of measuring the magnitude of current, two separate nodes in a bridge network are adjusted until their electric potentials are strictly identical (<InlineMath math="V_B = V_D" />). At this point, the current through the sensitive detector vanishes completely (<InlineMath math="I_G = 0" />).
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">Zero-Loading Advantage:</strong>
          Because zero current is drawn from the circuit at balance, the measurement is entirely independent of the galvanometer’s internal resistance and the battery’s internal resistance!
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — BRIDGE ARCHITECTURE                                   */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Bridge Architecture
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Four-Arm Diamond Network
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <p>
            A Wheatstone bridge consists of four resistors <InlineMath math="P, Q, R, S" /> connected in a closed loop forming a quadrilateral <InlineMath math="ABCD" />:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
            <li><strong className="text-white">Ratio Arms:</strong> Arm <InlineMath math="AB" /> (resistor <InlineMath math="P" />) and Arm <InlineMath math="BC" /> (resistor <InlineMath math="Q" />).</li>
            <li><strong className="text-white">Standard Arm:</strong> Arm <InlineMath math="AD" /> (known standard resistor <InlineMath math="R" />).</li>
            <li><strong className="text-white">Unknown Arm:</strong> Arm <InlineMath math="DC" /> (unknown resistor <InlineMath math="S" />).</li>
            <li><strong className="text-white">Battery Arm:</strong> A battery of EMF <InlineMath math="\mathcal{E}" /> is connected across opposite vertices <InlineMath math="A" /> and <InlineMath math="C" />.</li>
            <li><strong className="text-white">Galvanometer Arm:</strong> A sensitive center-zero galvanometer <InlineMath math="G" /> is connected across vertices <InlineMath math="B" /> and <InlineMath math="D" />.</li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — MATHEMATICAL DERIVATION: BALANCED CONDITION            */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • Derivation of the Balanced Bridge Condition
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Derivation via Kirchhoff’s Rules & Nodal Potentials
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            At the balanced condition, the galvanometer shows null deflection: <InlineMath math="I_G = 0" />.
          </p>

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 1: Junction currents under null condition
          </p>
          <p>
            Applying KCL at junction <InlineMath math="B" /> and junction <InlineMath math="D" />:
          </p>
          <BlockMath math="I_1 = I_3 \quad (\text{Current through } P \text{ equals current through } Q)" />
          <BlockMath math="I_2 = I_4 \quad (\text{Current through } R \text{ equals current through } S)" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 2: Loop rule for mesh ABDA
          </p>
          <p>
            Traversing mesh <InlineMath math="ABDA" /> clockwise:
          </p>
          <BlockMath math="-I_1 P - I_G R_G + I_2 R = 0" />
          <p>
            Since <InlineMath math="I_G = 0" />:
          </p>
          <BlockMath math="I_1 P = I_2 R \implies \frac{I_1}{I_2} = \frac{R}{P} \quad \text{--- (Equation 1)}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 3: Loop rule for mesh BCDB
          </p>
          <p>
            Traversing mesh <InlineMath math="BCDB" /> clockwise:
          </p>
          <BlockMath math="-I_3 Q + I_4 S + I_G R_G = 0" />
          <p>
            Substituting <InlineMath math="I_3 = I_1" />, <InlineMath math="I_4 = I_2" />, and <InlineMath math="I_G = 0" />:
          </p>
          <BlockMath math="I_1 Q = I_2 S \implies \frac{I_1}{I_2} = \frac{S}{Q} \quad \text{--- (Equation 2)}" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Step 4: Equating ratios
          </p>
          <BlockMath math="\frac{R}{P} = \frac{S}{Q} \iff \frac{P}{Q} = \frac{R}{S} \iff P \cdot S = Q \cdot R" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            This proves that when the ratio of resistances in adjacent arms are equal, the potential at node B equals the potential at node D (<InlineMath math="V_B = V_D" />), and no current flows through the galvanometer branch!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — RECIPROCITY THEOREM                                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • The Reciprocity Theorem
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interchanging Battery and Galvanometer
        </h3>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p>
            A foundational result in circuit theory states:
          </p>
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-300 font-medium">
            &ldquo;If the positions of the battery and the galvanometer are interchanged, the balanced condition of the Wheatstone bridge remains strictly undisturbed.&rdquo;
          </div>
          <p className="text-xs text-slate-400">
            When the battery is connected between <InlineMath math="B" /> and <InlineMath math="D" /> and the galvanometer between <InlineMath math="A" /> and <InlineMath math="C" />, the balance equation becomes <InlineMath math="\frac{P}{R} = \frac{Q}{S}" />, which is algebraically identical to <InlineMath math="\frac{P}{Q} = \frac{R}{S}" />!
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

        <WheatstoneBridgeLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — THE METRE BRIDGE & END CORRECTIONS                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • The Metre Bridge & Experimental End Corrections
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Laboratory Slide-Wire Resistance Metrology
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <p>
              The metre bridge is a practical laboratory version of the Wheatstone bridge. It features a uniform manganin or constantan wire of length <InlineMath math="100\text{ cm}" /> stretched over a meter scale.
            </p>
            <p className="mt-2">
              If a balancing null point is obtained at distance <InlineMath math="\ell\text{ cm}" /> from the zero end:
            </p>
            <BlockMath math="\frac{R}{S} = \frac{\rho \frac{\ell}{A}}{\rho \frac{100 - \ell}{A}} = \frac{\ell}{100 - \ell}" />
            <p>
              Solving for the unknown resistance <InlineMath math="S" />:
            </p>
            <BlockMath math="S = R \left( \frac{100 - \ell}{\ell} \right)" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Sensitivity Condition
            </span>
            <p>
              The bridge possesses maximum sensitivity when the null point lies near the center of the wire (<InlineMath math="\ell \approx 50\text{ cm}" />), where all four arms have comparable resistances (<InlineMath math="P \approx Q \approx R \approx S" />).
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              End Corrections (\(\alpha\) and \(\beta\))
            </span>
            <p>
              At the ends of the meter wire, thick copper connection strips contribute small but non-zero contact resistances, equivalent to extra wire lengths <InlineMath math="\alpha" /> and <InlineMath math="\beta" />. The corrected formula is:
            </p>
            <BlockMath math="S = R \left[ \frac{(100 - \ell) + \beta}{\ell + \alpha} \right]" />
            <p className="text-xs text-slate-400">
              End corrections are experimentally eliminated by repeating the measurement after interchanging the positions of known resistance <InlineMath math="R" /> and unknown resistance <InlineMath math="S" />, taking the average of both measurements.
            </p>
          </div>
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Does balancing depend on battery voltage or internal resistance?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">No!</strong> The balanced condition <InlineMath math="P/Q = R/S" /> is completely independent of the battery’s EMF <InlineMath math="\mathcal{E}" /> and internal resistance <InlineMath math="r" />. A dead battery or higher-voltage supply balances at the exact same null point (though higher voltage increases sensitivity).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;Can a Wheatstone bridge measure very low resistances (<InlineMath math="< 1\ \Omega" />)?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">No!</strong> For very low resistances, the lead resistances of connecting wires and terminal contact resistances become comparable to the measured resistance, introducing massive errors (Kelvin’s Double Bridge is required instead).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 12 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Null-deflection principle: At balance, <InlineMath math="V_B = V_D \implies I_G = 0" /> with zero loading error.</li>
          <li>Balanced condition: <InlineMath math="\frac{P}{Q} = \frac{R}{S}" /> (or <InlineMath math="PS = QR" />).</li>
          <li>Reciprocity: Interchanging battery and galvanometer leaves the balanced null condition completely unchanged.</li>
          <li>Metre bridge: <InlineMath math="S = R \left(\frac{100 - \ell}{\ell}\right)" />, with maximum sensitivity achieved when <InlineMath math="\ell \approx 50\text{ cm}" />.</li>
        </ul>
      </footer>
    </article>
  );
};
