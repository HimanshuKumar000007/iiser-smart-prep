import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ElectricalPowerLab } from './ElectricalPowerLab';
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
  Flame,
  TrendingDown
} from 'lucide-react';

export const ElectricalEnergyPowerDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 08 • Energetics & Joule Dissipation
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 18 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT 2027 Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Electrical Energy, Work & Power
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From microscopic electrostatic potential loss <InlineMath math="dW = V dq" /> and Joule’s law <InlineMath math="H = I^2Rt" /> to the series vs parallel power allocation duality, bulb brightness paradoxes, and high-voltage grid transmission.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Power <InlineMath math="P = VI = I^2R = \frac{V^2}{R}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-amber-400" />
              Joule Heat <InlineMath math="H = I^2Rt" />
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Grid Transmission Loss <InlineMath math="P_{\text{loss}} \propto \frac{1}{V^2}" />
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
          Where Does Electrical Potential Energy Go?
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          When an infinitesimal element of charge <InlineMath math="dq" /> is propelled by an internal electric field across a potential difference <InlineMath math="V" />, the electric field performs mechanical work:
        </p>
        <BlockMath math="dW = dq \cdot V = (I \, dt) V" />

        <p className="text-sm sm:text-base text-slate-300">
          In a pure resistor, electrons do not accelerate indefinitely; their steady drift speed remains constant (<InlineMath math="\sim 0.1\text{ mm/s}" />). Therefore, the work performed by the field is not stored as kinetic energy of the electrons. Instead, frequent collisions with lattice cations convert this organized electrical energy into random vibrational energy of the crystal lattice—manifested macroscopically as <strong className="text-white">thermal heat (Joule heating)</strong>.
        </p>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 02 — FUNDAMENTAL POWER FORMULATIONS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 02 • Fundamental Power Formulations
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Instantaneous Electrical Power & Joule’s Law
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              General Definition of Electrical Power
            </span>
            <p>
              The instantaneous rate at which electrical energy is converted into other energy forms:
            </p>
            <BlockMath math="P = \frac{dW}{dt} = V \frac{dq}{dt} = V \cdot I" />
            <p className="text-xs text-slate-400">
              This relation holds for <strong className="text-white">any device</strong>, whether resistive, capacitive, inductive, battery, or motor.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Ohmic Dissipation Relations
            </span>
            <p>
              Combining <InlineMath math="P = VI" /> with Ohm’s law (<InlineMath math="V = IR" /> or <InlineMath math="I = V/R" />) yields three equivalent forms:
            </p>
            <BlockMath math="P = V I = I^2 R = \frac{V^2}{R}" />
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Joule’s Law of Heating
            </span>
            <p>
              The heat <InlineMath math="H" /> generated in a resistor of resistance <InlineMath math="R" /> carrying steady current <InlineMath math="I" /> for time <InlineMath math="t" />:
            </p>
            <BlockMath math="H = I^2 R t \quad (\text{Joules})" />
            <p className="text-xs text-slate-400">
              In heat units of calories (<InlineMath math="1\text{ cal} \approx 4.184\text{ J}" />):
            </p>
            <BlockMath math="H = \frac{I^2 R t}{4.184} \quad (\text{Calories})" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — SERIES VS PARALLEL POWER ALLOCATION                    */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Series vs Parallel Power Allocation Duality
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Which Formula to Use: \(P = I^2R\) or \(P = V^2/R\)?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
              Case A: Series Circuit (Common Current I)
            </span>
            <p>
              Because current is strictly invariant across all series elements:
            </p>
            <BlockMath math="P \propto R \implies \frac{P_1}{P_2} = \frac{R_1}{R_2}" />
            <p className="text-slate-400 text-xs">
              The <strong className="text-white">larger resistor dissipates more power</strong> because it requires a larger voltage drop <InlineMath math="V = IR" /> to force the identical current through it.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
              Case B: Parallel Circuit (Common Voltage V)
            </span>
            <p>
              Because potential difference is identical across all parallel branches:
            </p>
            <BlockMath math="P \propto \frac{1}{R} \implies \frac{P_1}{P_2} = \frac{R_2}{R_1}" />
            <p className="text-slate-400 text-xs">
              The <strong className="text-white">smaller resistor dissipates more power</strong> because it allows a larger current <InlineMath math="I = V/R" /> to flow from the constant voltage supply.
            </p>
          </div>
        </div>

        {/* Bulb Brightness Paradox */}
        <div className="p-5 rounded-xl bg-slate-900 border border-amber-500/20 space-y-3 text-sm text-slate-300">
          <h4 className="font-bold text-amber-400 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" /> The Classic IISER IAT Bulb Brightness Paradox:
          </h4>
          <p>
            Two incandescent bulbs are rated <InlineMath math="B_1 = (40\text{ W}, 220\text{ V})" /> and <InlineMath math="B_2 = (100\text{ W}, 220\text{ V})" />.
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm">
            <li>Resistance of each bulb: <InlineMath math="R = \frac{V_{\text{rated}}^2}{P_{\text{rated}}}" />. Thus, <InlineMath math="R_{40\text{W}} > R_{100\text{W}}" />! The 40 W bulb has higher resistance.</li>
            <li><strong className="text-white">Connected in Parallel to 220 V:</strong> Both receive 220 V. <InlineMath math="P \propto 1/R \implies" /> the 100 W bulb glows brighter (as intended).</li>
            <li><strong className="text-white">Connected in Series to 220 V:</strong> Both share the same current <InlineMath math="I" />. Since <InlineMath math="P = I^2 R" /> and <InlineMath math="R_{40\text{W}} > R_{100\text{W}}" />, the <strong className="text-amber-300">40 W bulb glows brighter</strong>!</li>
          </ul>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — INTERACTIVE PHYSICS LABORATORY                        */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Interactive Physics Laboratory
          </h2>
        </div>

        <ElectricalPowerLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 05 — HIGH-VOLTAGE POWER TRANSMISSION                       */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 05 • Mathematical Derivation: High-Voltage Grid Transmission
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Long-Distance Electrical Grids Operate at Hundreds of Kilovolts
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Suppose a power station must deliver electrical power <InlineMath math="P" /> to a distant town over transmission cables of total resistance <InlineMath math="R_c" /> at transmission voltage <InlineMath math="V" />:
          </p>
          <BlockMath math="P = V \cdot I \implies I = \frac{P}{V}" />
          <p>
            The power wasted as Joule dissipation in the transmission cables is:
          </p>
          <BlockMath math="P_{\text{loss}} = I^2 R_c = \left(\frac{P}{V}\right)^2 R_c = \frac{P^2 R_c}{V^2}" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            Notice that <InlineMath math="P_{\text{loss}} \propto \frac{1}{V^2}" />! Increasing the transmission voltage by a factor of 10 reduces transmission line heat dissipation by a factor of <InlineMath math="10^2 = 100" />!
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — COMMERCIAL ENERGY & KILOWATT-HOUR                     */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Commercial Unit of Electrical Energy
          </h2>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-sm text-slate-300">
          <p>
            The Joule is inconveniently small for municipal power consumption. The commercial billing unit is the <strong className="text-white">Kilowatt-Hour (kWh)</strong>, informally referred to as one &ldquo;Board of Trade Unit&rdquo; (B.O.T. Unit):
          </p>
          <BlockMath math="1\text{ kWh} = (1000\text{ W}) \times (3600\text{ s}) = 3.6 \times 10^6\text{ J} = 3.6\text{ MJ}" />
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
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;In <InlineMath math="P_{\text{loss}} = I^2R_c" /> vs <InlineMath math="P_{\text{loss}} = V^2/R_c" />, which V is used?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">Deadly exam trap!</strong> In <InlineMath math="P_{\text{loss}} = V_{\text{drop}}^2 / R_c" />, <InlineMath math="V_{\text{drop}}" /> is the potential drop across the cable itself (<InlineMath math="V_{\text{drop}} = I R_c \ll V_{\text{transmission}}" />), NOT the high transmission voltage! Students mistakenly plug the 400 kV supply into <InlineMath math="V^2/R_c" /> and conclude high voltage increases loss. Always use <InlineMath math="P_{\text{loss}} = I^2 R_c = (P_{\text{load}}/V)^2 R_c" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 08 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 08 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Electrical power: <InlineMath math="P = VI = I^2R = V^2/R" /> (SI unit: Watt <InlineMath math="\text{W}" />).</li>
          <li>In series, <InlineMath math="P \propto R" /> (larger resistor consumes more power). In parallel, <InlineMath math="P \propto 1/R" /> (smaller resistor consumes more power).</li>
          <li>A lower-wattage rated bulb possesses higher filament resistance.</li>
          <li>Transmission line power dissipation scales inversely with the square of voltage: <InlineMath math="P_{\text{loss}} \propto 1/V^2" />.</li>
        </ul>
      </footer>
    </article>
  );
};
