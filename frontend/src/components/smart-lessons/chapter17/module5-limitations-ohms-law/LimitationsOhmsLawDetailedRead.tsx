import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { NonOhmicDevicesLab } from './NonOhmicDevicesLab';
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
  TrendingDown,
  Cpu
} from 'lucide-react';

export const LimitationsOhmsLawDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* ── LESSON HERO HEADER ────────────────────────────────────────────── */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-amber-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Module 05 • Non-Linear Electrodynamics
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
              Limitations of Ohm’s Law & Non-Ohmic Devices
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              When linear conduction breaks down: static vs dynamic differential resistance <InlineMath math="r_{\text{dyn}} = dV/dI" />, semiconductor p-n junctions, tungsten filament heating, and negative differential resistance regimes.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-400" />
              Dynamic Resistance <InlineMath math="r_{\text{dyn}} = \frac{dV}{dI}" />
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-amber-400" />
              Semiconductor Diodes
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-amber-400" />
              Negative Differential Resistance (NDR)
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
          Why Ohm’s Law Fails: The Breakdown of Ideal Assumptions
        </h3>

        <p className="text-sm sm:text-base text-slate-300">
          In Module 04, we derived electrical conductivity <InlineMath math="\sigma = \frac{ne^2\tau}{m_e}" /> based on two fundamental assumptions:
        </p>
        <ol className="list-decimal list-inside space-y-1 text-sm text-slate-300">
          <li>The mobile carrier density <InlineMath math="n" /> is strictly constant and independent of the applied electric field.</li>
          <li>The relaxation time <InlineMath math="\tau" /> remains invariant because temperature and lattice vibration amplitudes are constant.</li>
        </ol>

        <p className="text-sm sm:text-base text-slate-300">
          In real-world devices and modern electronic components, both assumptions routinely fail! High currents produce significant Joule heating (<InlineMath math="P = I^2R" />), which elevates temperature and alters <InlineMath math="\tau" />. In semiconductors, external fields alter depletion widths and generate massive avalanches of new electron-hole pairs, altering <InlineMath math="n" /> by orders of magnitude.
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400 font-bold block mb-1">Definition of Non-Ohmic Devices:</strong>
          Any conductor or electronic component whose <InlineMath math="V\text{–}I" /> relationship departs from a straight line passing through the origin is classified as a <strong className="text-white">Non-Ohmic device</strong>. The vast majority of modern solid-state electronics (diodes, transistors, LEDs, solar cells) are fundamentally non-Ohmic!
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
          Static Resistance vs Dynamic (Differential) Resistance
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Static (DC) Resistance: <InlineMath math="R_{\text{static}}" />
            </span>
            <p>
              The simple ratio of total potential difference to total current at a specific operating point <InlineMath math="(V, I)" />:
            </p>
            <BlockMath math="R_{\text{static}} = \frac{V}{I}" />
            <p className="text-xs text-slate-400">
              Geometrically, on an <InlineMath math="I\text{–}V" /> or <InlineMath math="V\text{–}I" /> curve, static resistance represents the reciprocal slope (or direct slope) of the <strong className="text-white">secant chord connecting the origin <InlineMath math="(0,0)" /> to the operating point</strong>.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              Dynamic (AC / Differential) Resistance: <InlineMath math="r_{\text{dyn}}" />
            </span>
            <p>
              The infinitesimal change in potential difference per unit resulting change in current around an operating bias point:
            </p>
            <BlockMath math="r_{\text{dyn}} = \lim_{\Delta I \to 0} \frac{\Delta V}{\Delta I} = \frac{dV}{dI}" />
            <p className="text-xs text-slate-400">
              Geometrically, on a <InlineMath math="V\text{–}I" /> plot, dynamic resistance is the <strong className="text-white">slope of the tangent line</strong> to the curve at that specific operating point. On an <InlineMath math="I\text{–}V" /> plot, <InlineMath math="r_{\text{dyn}} = \frac{1}{\text{tangent slope}}" />.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 03 — 4 MAJOR CLASSES OF NON-OHMIC BEHAVIOR                 */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 03 • The Four Canonical Non-Ohmic Regimes
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Manifestations of Non-Linearity in Physics
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-amber-400 flex items-center gap-1.5">
              1. Non-Linear V–I Slope (Tungsten Lamp)
            </h4>
            <p>
              At low voltages, the curve is linear. As voltage grows, strong Joule dissipation raises the filament temperature to <InlineMath math="\sim 2500\text{ K}" />. Enhanced phonon scattering increases resistivity, causing resistance <InlineMath math="R" /> to increase and the <InlineMath math="I\text{–}V" /> curve to bend toward the voltage axis.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-emerald-400 flex items-center gap-1.5">
              2. Asymmetry on Polarity Reversal (Diode)
            </h4>
            <p>
              In a semiconductor p-n junction diode, reversing the sign of <InlineMath math="V" /> does not merely reverse current direction:
            </p>
            <BlockMath math="I(V) = I_s \left( e^{eV/\eta k_B T} - 1 \right)" />
            <p>
              Forward bias permits massive conduction above <InlineMath math="V_{\text{knee}} \approx 0.7\text{ V}" />, whereas reverse bias yields only minute leakage (<InlineMath math="\sim \mu\text{A}" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-purple-400 flex items-center gap-1.5">
              3. Negative Differential Resistance (NDR)
            </h4>
            <p>
              In devices such as GaAs Gunn diodes, tunnel diodes, or thermistors under self-heating, there exists an operating interval where an <strong className="text-white">increase in voltage leads to a decrease in current</strong>:
            </p>
            <BlockMath math="r_{\text{dyn}} = \frac{dV}{dI} < 0" />
            <p>
              This negative slope region is exploited in high-frequency RF oscillators and microwave generators.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs sm:text-sm text-slate-300">
            <h4 className="font-bold text-cyan-400 flex items-center gap-1.5">
              4. Non-Unique Mapping (Hysteresis & Breakdown)
            </h4>
            <p>
              In thyristors, gas discharge neon tubes, and arc discharges, the relation between <InlineMath math="V" /> and <InlineMath math="I" /> is non-unique: a single voltage corresponds to multiple possible current values depending on whether ionization has been triggered (breakdown hysteresis).
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 04 — MATHEMATICAL DERIVATION                               */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 04 • Analytical Evaluation of Dynamic Resistance
          </h2>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Calculating <InlineMath math="r_{\text{dyn}}" /> for an Exponential Diode
        </h3>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Consider a semiconductor diode described by the ideal Shockley diode equation:
          </p>
          <BlockMath math="I = I_s \left( e^{\frac{qV}{k_B T}} - 1 \right)" />
          <p>
            In the strong forward-bias regime (<InlineMath math="V \gg k_B T / q \approx 26\text{ mV}" />), the term <InlineMath math="-1" /> is negligible, so <InlineMath math="I \approx I_s e^{qV/k_BT}" />.
          </p>

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Differentiating with respect to voltage:
          </p>
          <BlockMath math="\frac{dI}{dV} = I_s \cdot \left(\frac{q}{k_B T}\right) e^{\frac{qV}{k_BT}} = \left(\frac{q}{k_B T}\right) I" />

          <p className="font-semibold text-amber-400 pt-2 border-t border-slate-800">
            Taking the reciprocal to find dynamic resistance:
          </p>
          <BlockMath math="r_{\text{dyn}} = \frac{dV}{dI} = \frac{k_B T}{q I} = \frac{V_T}{I}" />
          <p className="text-emerald-400 font-semibold text-xs sm:text-sm">
            At room temperature (<InlineMath math="V_T \approx 26\text{ mV}" />), if the diode carries a current of <InlineMath math="I = 26\text{ mA}" />, its dynamic resistance is remarkably small: <InlineMath math="r_{\text{dyn}} = \frac{26\text{ mV}}{26\text{ mA}} = 1\ \Omega" />!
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

        <NonOhmicDevicesLab />
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 06 — EXAMINATION TRAPS & PITFALLS                           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-400 font-heading">
            Section 06 • Common Misconceptions & Examination Traps
          </h2>
        </div>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 1: &ldquo;Can electrical resistance ever be negative?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">Careful definition distinction!</strong> The <strong className="text-white">static resistance</strong> <InlineMath math="R_{\text{static}} = V/I" /> of any passive component is always strictly positive because current flows from higher to lower potential. However, the <strong className="text-white">dynamic differential resistance</strong> <InlineMath math="r_{\text{dyn}} = dV/dI" /> can be negative whenever a localized rise in voltage produces a decrease in current!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Trap 2: &ldquo;Does a diode obey Ohm’s law if we calculate \(R = V/I\) at each point?&rdquo;</strong>
            <p className="text-slate-300">
              <strong className="text-rose-400">False!</strong> Calculating the ratio <InlineMath math="V/I" /> merely computes the static resistance at that single bias point. Ohm’s law asserts that <InlineMath math="R" /> is an <strong className="text-white">invariant constant</strong> independent of <InlineMath math="V" /> and <InlineMath math="I" />. Because <InlineMath math="V/I" /> varies continuously with voltage in a diode, it violates Ohm’s law.
            </p>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* SECTION 07 — MODULE SUMMARY                                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Module 05 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Non-Ohmic behavior occurs when <InlineMath math="V\text{–}I" /> is non-linear, asymmetric under polarity inversion, or non-unique.</li>
          <li>Static resistance: <InlineMath math="R_{\text{static}} = V/I" /> (secant slope from origin).</li>
          <li>Dynamic resistance: <InlineMath math="r_{\text{dyn}} = \frac{dV}{dI}" /> (tangent slope at the operating point).</li>
          <li>In semiconductors, <InlineMath math="r_{\text{dyn}} = \frac{k_B T}{q I}" /> in forward bias. In negative differential resistance (NDR), <InlineMath math="r_{\text{dyn}} < 0" />.</li>
        </ul>
      </footer>
    </article>
  );
};
