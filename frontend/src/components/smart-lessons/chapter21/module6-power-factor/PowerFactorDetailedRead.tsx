import React from 'react';
import {
  Zap,
  Activity,
  Flame,
  ShieldCheck,
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  TrendingDown,
  Layers,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PowerFactorLab } from './PowerFactorLab';

export const PowerFactorDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
          <span>Module 06</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 7</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Power in AC Circuit & The Power Factor
        </h1>
        <p className="mt-3 text-slate-300 text-sm md:text-base max-w-2xl">
          Discover why the simple DC equation <InlineMath math="P = V I" /> breaks down in alternating current circuits, derive the instantaneous power wave oscillating at <InlineMath math="2\omega" />, resolve the power triangle (<InlineMath math="P, Q, S" />), unravel the true nature of wattless current, and master industrial power factor correction using parallel shunt capacitors.
        </p>
      </div>

      {/* SECTION 01: Physical Genesis & Derivation of Instantaneous Power */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            01
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Physical Genesis & Instantaneous Power Equation
          </h2>
        </div>

        <p>
          In a direct current (DC) circuit containing linear ohmic resistors, electric current and potential difference are steady, scalar quantities. The electrical energy transformed into heat per unit time is unambiguously governed by Joule’s law:{' '}
          <InlineMath math="P = V I" />. However, in an alternating current (AC) circuit containing reactive elements (inductors and capacitors), voltage and current oscillate sinusoidally with an intrinsic phase difference <InlineMath math="\phi" />:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
          <BlockMath math="v(t) = V_0 \sin(\omega t)" />
          <BlockMath math="i(t) = I_0 \sin(\omega t - \phi)" />
        </div>

        <p>
          The <strong>instantaneous power</strong> <InlineMath math="p(t)" /> delivered by the AC source to the circuit at any arbitrary instant <InlineMath math="t" /> is the exact product of instantaneous voltage and instantaneous current:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800">
          <BlockMath math="p(t) = v(t) \cdot i(t) = V_0 I_0 \sin(\omega t)\sin(\omega t - \phi)" />
        </div>

        <p>
          To decompose this product into physically interpretable terms, we apply the standard trigonometric product-to-sum identity <InlineMath math="2\sin A \sin B = \cos(A - B) - \cos(A + B)" />, where <InlineMath math="A = \omega t" /> and <InlineMath math="B = \omega t - \phi" />:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-amber-500/30 space-y-3">
          <BlockMath math="p(t) = \frac{V_0 I_0}{2} \left[ \cos(\omega t - (\omega t - \phi)) - \cos(\omega t + \omega t - \phi) \right]" />
          <BlockMath math="p(t) = \frac{V_0 I_0}{2} \cos\phi - \frac{V_0 I_0}{2} \cos(2\omega t - \phi)" />
        </div>

        <div className="bg-gradient-to-r from-blue-950/40 to-slate-900 p-4 rounded-xl border border-blue-500/30 text-xs md:text-sm space-y-2">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <Lightbulb className="w-4 h-4" />
            Two Fundamental Physical Insights in Instantaneous Power:
          </div>
          <ul className="list-disc list-inside space-y-1.5 text-slate-300">
            <li>
              <strong>Constant Offset Component:</strong> The first term, <InlineMath math="\frac{V_0 I_0}{2}\cos\phi" />, is completely independent of time. It acts as the steady DC baseline about which the power oscillates.
            </li>
            <li>
              <strong>Double Frequency Oscillation:</strong> The second term, <InlineMath math="-\frac{V_0 I_0}{2}\cos(2\omega t - \phi)" />, fluctuates periodically at <strong>twice the source angular frequency (<InlineMath math="2\omega" />)</strong>! For Indian mains supply at <InlineMath math="50\text{ Hz}" />, instantaneous power pulses at <InlineMath math="100\text{ Hz}" />.
            </li>
          </ul>
        </div>
      </section>

      {/* SECTION 02: Average Real Power Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            02
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Derivation of Average Real Power (<InlineMath math="P_{\text{avg}}" />)
          </h2>
        </div>

        <p>
          Since appliances and industrial machinery operate over macroscopic timescales containing millions of cycles, the useful physical quantity is the <strong>time-average power</strong> <InlineMath math="P_{\text{avg}}" /> dissipated over one complete AC cycle of period <InlineMath math="T = \frac{2\pi}{\omega}" />:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
          <BlockMath math="P_{\text{avg}} = \langle p(t) \rangle = \frac{1}{T} \int_0^T p(t)\,dt" />
          <BlockMath math="P_{\text{avg}} = \frac{1}{T} \int_0^T \left[ \frac{V_0 I_0}{2}\cos\phi - \frac{V_0 I_0}{2}\cos(2\omega t - \phi) \right] dt" />
        </div>

        <p>
          Because the integral of a pure cosine function over two full periods is identically zero:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center">
          <BlockMath math="\int_0^T \cos(2\omega t - \phi)\,dt = 0" />
        </div>

        <p>
          The pulsating second term integrates to zero, leaving only the steady term:
        </p>

        <div className="bg-gradient-to-r from-amber-950/40 to-slate-900 p-6 rounded-xl border border-amber-500/40 text-center space-y-2">
          <span className="text-xs text-amber-400 uppercase font-bold tracking-wider">
            Master AC Real Power Law
          </span>
          <BlockMath math="P_{\text{avg}} = \frac{V_0 I_0}{2} \cos\phi = \left(\frac{V_0}{\sqrt{2}}\right)\left(\frac{I_0}{\sqrt{2}}\right) \cos\phi" />
          <BlockMath math="P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi" />
        </div>

        <p className="text-sm text-slate-300">
          The dimensionless factor <InlineMath math="\cos\phi" /> is christened the <strong>Power Factor</strong> of the alternating current circuit.
        </p>
      </section>

      {/* SECTION 03: The Power Triangle */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            03
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The Power Triangle: Active, Reactive, and Apparent Power
          </h2>
        </div>

        <p>
          In AC electrical engineering and competitive physics, power is treated as a 2D complex vector on the complex plane, forming the <strong>Power Triangle</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-900/90 p-4 rounded-xl border border-amber-500/30 space-y-2">
            <span className="text-xs uppercase font-bold text-amber-400">1. Active Power (<InlineMath math="P" />)</span>
            <div className="text-sm font-semibold text-white">True / Real / Working Power</div>
            <p className="text-xs text-slate-300">
              Energy permanently converted into thermodynamic work, mechanical rotation, or heat per second. Dissipated <em>exclusively</em> in resistors!
            </p>
            <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-xs text-amber-300 text-center">
              <InlineMath math="P = V_{\text{rms}} I_{\text{rms}} \cos\phi = I_{\text{rms}}^2 R" />
              <div className="text-[10px] text-slate-500 mt-1">SI Unit: Watt (<InlineMath math="\text{W}" /> or <InlineMath math="\text{kW}" />)</div>
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-red-500/30 space-y-2">
            <span className="text-xs uppercase font-bold text-red-400">2. Reactive Power (<InlineMath math="Q" />)</span>
            <div className="text-sm font-semibold text-white">Wattless / Quadrature Power</div>
            <p className="text-xs text-slate-300">
              Energy sloshing back and forth between the source and magnetic/electric fields of reactive components (<InlineMath math="L" /> and <InlineMath math="C" />). Zero net work done!
            </p>
            <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-xs text-red-300 text-center">
              <InlineMath math="Q = V_{\text{rms}} I_{\text{rms}} \sin\phi = I_{\text{rms}}^2 X" />
              <div className="text-[10px] text-slate-500 mt-1">Unit: Volt-Ampere Reactive (<InlineMath math="\text{VAR}" />)</div>
            </div>
          </div>

          <div className="bg-slate-900/90 p-4 rounded-xl border border-sky-500/30 space-y-2">
            <span className="text-xs uppercase font-bold text-sky-400">3. Apparent Power (<InlineMath math="S" />)</span>
            <div className="text-sm font-semibold text-white">Total Source Capacity</div>
            <p className="text-xs text-slate-300">
              The scalar product of voltmeter and ammeter root-mean-square readings. Represents the gross electrical stress the generator and cabling must support.
            </p>
            <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-xs text-sky-300 text-center">
              <InlineMath math="S = V_{\text{rms}} I_{\text{rms}} = I_{\text{rms}}^2 Z" />
              <div className="text-[10px] text-slate-500 mt-1">Unit: Volt-Ampere (<InlineMath math="\text{VA}" /> or <InlineMath math="\text{kVA}" />)</div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 mt-4 space-y-2">
          <div className="text-sm font-semibold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-emerald-400" />
            Pythagorean Identity of the Power Triangle:
          </div>
          <BlockMath math="S^2 = P^2 + Q^2 \iff S = \sqrt{P^2 + Q^2}" />
          <BlockMath math="\cos\phi = \frac{P}{S} = \frac{\text{Active Power}}{\text{Apparent Power}} = \frac{I_{\text{rms}}^2 R}{I_{\text{rms}}^2 Z} = \frac{R}{Z}" />
        </div>
      </section>

      {/* SECTION 04: Power Factor across Circuit Regimes */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            04
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Power Factor across Circuit Topologies
          </h2>
        </div>

        <p>
          The power factor <InlineMath math="\cos\phi = R/Z" /> measures the efficiency with which a circuit utilizes alternating current to perform real work. Let us analyze the five canonical regimes:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-950 text-slate-300 border-b border-slate-800 font-semibold">
              <tr>
                <th className="p-3">Circuit Configuration</th>
                <th className="p-3">Phase Angle <InlineMath math="\phi" /></th>
                <th className="p-3">Power Factor <InlineMath math="\cos\phi" /></th>
                <th className="p-3">Average Power <InlineMath math="P_{\text{avg}}" /></th>
                <th className="p-3">Physical Nature</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
              <tr>
                <td className="p-3 font-semibold text-white">Purely Resistive (<InlineMath math="R" />)</td>
                <td className="p-3 font-mono text-amber-300">0 rad (0°)</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">1.00 (Unity)</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="V_{\text{rms}} I_{\text{rms}}" /></td>
                <td className="p-3 text-slate-300">All energy irreversibly dissipated as Joule heat.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Purely Inductive (<InlineMath math="L" />)</td>
                <td className="p-3 font-mono text-cyan-300">+π/2 (+90°)</td>
                <td className="p-3 font-mono text-red-400 font-bold">0.00 (Lagging)</td>
                <td className="p-3 font-mono text-red-400">0 W</td>
                <td className="p-3 text-slate-300">Zero net power. Purely magnetic field energy exchange.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Purely Capacitive (<InlineMath math="C" />)</td>
                <td className="p-3 font-mono text-cyan-300">-π/2 (-90°)</td>
                <td className="p-3 font-mono text-red-400 font-bold">0.00 (Leading)</td>
                <td className="p-3 font-mono text-red-400">0 W</td>
                <td className="p-3 text-slate-300">Zero net power. Purely electric field energy exchange.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Series LCR at Resonance</td>
                <td className="p-3 font-mono text-amber-300">0 rad (0°)</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">1.00 (Unity)</td>
                <td className="p-3 font-mono text-emerald-300"><InlineMath math="V_{\text{rms}}^2 / R" /></td>
                <td className="p-3 text-slate-300"><InlineMath math="X_L = X_C" /> cancels. Circuit behaves purely resistively.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">General Series LCR</td>
                <td className="p-3 font-mono text-slate-300"><InlineMath math="-\frac{\pi}{2} < \phi < \frac{\pi}{2}" /></td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="0 < \cos\phi < 1" /></td>
                <td className="p-3 font-mono text-slate-300"><InlineMath math="V_{\text{rms}} I_{\text{rms}} \frac{R}{Z}" /></td>
                <td className="p-3 text-slate-300">Partial heat dissipation; remaining energy sloshes.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 05: Virtual Laboratory Simulator */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            05
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Interactive Virtual Physics Laboratory
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          Explore how changing phase angle rotates the power triangle. Toggle industrial power factor correction to observe how a parallel capacitor reduces transmission line currents and stops wasteful cable heating:
        </p>

        <PowerFactorLab />
      </section>

      {/* SECTION 06: Wattless Current & Industrial Power Factor Correction */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            06
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Wattless Current & Industrial Power Factor Correction
          </h2>
        </div>

        <p>
          Let the total RMS current phasor <InlineMath math="\vec{I}_{\text{rms}}" /> lag the RMS voltage phasor <InlineMath math="\vec{V}_{\text{rms}}" /> by phase angle <InlineMath math="\phi" />. We can decompose <InlineMath math="\vec{I}_{\text{rms}}" /> into two mutually perpendicular components:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase">1. Active (Power) Component</span>
            <BlockMath math="I_a = I_{\text{rms}} \cos\phi" />
            <p className="text-xs text-slate-300">
              In phase with <InlineMath math="\vec{V}_{\text{rms}}" />. Responsible for the entire real power dissipation:{' '}
              <InlineMath math="P = V_{\text{rms}} I_a = V_{\text{rms}} I_{\text{rms}} \cos\phi" />.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase">2. Wattless (Quadrature) Component</span>
            <BlockMath math="I_w = I_{\text{rms}} \sin\phi" />
            <p className="text-xs text-slate-300">
              At <InlineMath math="90^\circ" /> quadrature to <InlineMath math="\vec{V}_{\text{rms}}" />. Average power over a complete cycle is identically zero:{' '}
              <InlineMath math="P_w = V_{\text{rms}} I_w \cos(90^\circ) = 0" />.
            </p>
          </div>
        </div>

        <div className="bg-amber-950/30 border border-amber-500/40 p-4 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
            <AlertTriangle className="w-4 h-4" />
            The High-Yield Trap: Why Wattless Current Is NOT Harmless!
          </div>
          <p className="text-xs md:text-sm text-slate-300">
            Students frequently imagine that because wattless current consumes zero average power at the load, it costs nothing to supply. <strong>This is dangerously false in real-world power engineering!</strong>
          </p>
          <p className="text-xs md:text-sm text-slate-300">
            To deliver a fixed real electrical power <InlineMath math="P" /> to an industrial plant at voltage <InlineMath math="V_{\text{rms}}" />, the generator must supply line current:
          </p>
          <div className="text-center font-mono text-amber-300 text-sm">
            <InlineMath math="I_{\text{rms}} = \frac{P}{V_{\text{rms}} \cos\phi}" />
          </div>
          <p className="text-xs md:text-sm text-slate-300">
            If the industrial plant operates at poor power factor (e.g. <InlineMath math="\cos\phi = 0.50" /> due to heavy inductive motors), the transmission lines must carry <strong>twice the current</strong> (<InlineMath math="2\times" />) to deliver the exact same usable power! Because transmission cable losses depend on <InlineMath math="I_{\text{rms}}^2 R_{\text{line}}" />, cable Joule heating surges by a staggering factor of four:
          </p>
          <BlockMath math="P_{\text{loss}} = I_{\text{rms}}^2 R_{\text{line}} = \left(\frac{P}{V_{\text{rms}} \cos\phi}\right)^2 R_{\text{line}} \propto \frac{1}{\cos^2\phi}" />
        </div>

        <h3 className="text-lg font-bold text-white pt-2">
          Mathematical Formulation of Power Factor Correction
        </h3>
        <p className="text-sm text-slate-300">
          To raise the power factor from an initial lagging value <InlineMath math="\cos\phi_1" /> to an improved target value <InlineMath math="\cos\phi_2" /> without consuming active power, engineers connect a bank of <strong>shunt capacitors</strong> in parallel across the industrial load:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-emerald-500/30 space-y-3">
          <p className="text-xs text-slate-300">
            The reactive power consumed initially is <InlineMath math="Q_1 = P \tan\phi_1" />. The reactive power allowed at the target power factor is <InlineMath math="Q_2 = P \tan\phi_2" />. The capacitor must supply the difference:
          </p>
          <BlockMath math="Q_C = Q_1 - Q_2 = P(\tan\phi_1 - \tan\phi_2)" />
          <p className="text-xs text-slate-300">
            Since reactive power supplied by a capacitor across voltage <InlineMath math="V_{\text{rms}}" /> is <InlineMath math="Q_C = V_{\text{rms}}^2 \omega C" />, the required capacitance is:
          </p>
          <div className="text-center bg-slate-950 p-3 rounded-lg border border-emerald-500/40">
            <BlockMath math="C = \frac{P(\tan\phi_1 - \tan\phi_2)}{\omega V_{\text{rms}}^2}" />
          </div>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase">Choke Coil vs Rheostat in AC Circuits:</span>
          <p className="text-xs text-slate-300">
            To reduce current in a DC circuit, one uses a rheostat (variable resistor), which converts the excess voltage drop entirely into wasted heat (<InlineMath math="I^2 R" />). In an AC circuit, one instead uses a <strong>choke coil</strong>—a coil of high inductance <InlineMath math="L" /> wound over a laminated soft iron core with negligible resistance <InlineMath math="r \approx 0" />. Because <InlineMath math="\cos\phi = r / \sqrt{r^2 + \omega^2 L^2} \approx 0" />, the choke coil throttles AC current via reactive impedance <InlineMath math="X_L" /> with virtually zero power loss!
          </p>
        </div>
      </section>

      {/* SECTION 07: 3 Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            07
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Master Solved Teaching Examples (IISER IAT Benchmarks)
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          Every calculation below is decomposed into the standard 8-component epistemological framework with explicit physical interpretations.
        </p>

        {/* EXAMPLE 6.1 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 6.1
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Active, Reactive & Apparent Power Decomposition
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                An industrial induction motor connected across a standard single-phase AC supply of <InlineMath math="230\text{ V}, 50\text{ Hz}" /> draws an RMS current of <InlineMath math="10\text{ A}" />. An oscilloscope verifies that the current lags the terminal voltage by <InlineMath math="53.13^\circ" /> (<InlineMath math="\cos\phi = 0.60" />). Determine the apparent power, active (real) power, reactive (wattless) power, and the wattless component of current drawn by the motor.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="V_{\text{rms}} = 230\text{ V}" /></div>
                <div><InlineMath math="I_{\text{rms}} = 10\text{ A}" /></div>
                <div><InlineMath math="f = 50\text{ Hz}" /></div>
                <div><InlineMath math="\cos\phi = 0.60\text{ (lag)}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                The load is inductive. Use the power triangle relations <InlineMath math="S = V_{\text{rms}} I_{\text{rms}}" />, <InlineMath math="P = S\cos\phi" />, and <InlineMath math="Q = S\sin\phi" />. The wattless current is the orthogonal projection <InlineMath math="I_w = I_{\text{rms}}\sin\phi" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\sin\phi = \sqrt{1 - \cos^2\phi} = \sqrt{1 - 0.60^2} = 0.80" />
                <BlockMath math="S = V_{\text{rms}} I_{\text{rms}},\quad P = V_{\text{rms}} I_{\text{rms}} \cos\phi,\quad Q = V_{\text{rms}} I_{\text{rms}} \sin\phi,\quad I_w = I_{\text{rms}} \sin\phi" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="S = (230\text{ V})(10\text{ A}) = 2300\text{ VA} = 2.30\text{ kVA}" />
                <BlockMath math="P = 2300\text{ VA} \times 0.60 = 1380\text{ W} = 1.38\text{ kW}" />
                <BlockMath math="Q = 2300\text{ VA} \times 0.80 = 1840\text{ VAR} = 1.84\text{ kVAR}" />
                <BlockMath math="I_w = (10\text{ A}) \times 0.80 = 8.0\text{ A}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Algebraic & Geometric Verification</span>
              <p className="text-slate-300 mt-1">
                Verify Pythagorean conservation: <InlineMath math="\sqrt{P^2 + Q^2} = \sqrt{1380^2 + 1840^2} = \sqrt{1904400 + 3385600} = \sqrt{5290000} = 2300\text{ VA} = S" />. Total current decomposition: <InlineMath math="\sqrt{I_a^2 + I_w^2} = \sqrt{6^2 + 8^2} = 10\text{ A}" />. Identical match!
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="S = 2.30\text{ kVA}" /></div>
                <div><InlineMath math="P = 1.38\text{ kW}" /></div>
                <div><InlineMath math="Q = 1.84\text{ kVAR}" /></div>
                <div><InlineMath math="I_w = 8.0\text{ A}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                Out of <InlineMath math="10\text{ A}" /> flowing through the supply cabling, only <InlineMath math="6.0\text{ A}" /> does useful mechanical work. The remaining <InlineMath math="8.0\text{ A}" /> is wattless quadrature current that merely establishes the alternating magnetic field in the motor stator twice every AC cycle!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 6.2 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 6.2
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Choke Coil Impedance & Power Dissipation
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A real choke coil possesses an internal winding resistance of <InlineMath math="R = 40\,\Omega" /> and an inductive reactance of <InlineMath math="X_L = 30\,\Omega" /> at the mains frequency. It is connected across a <InlineMath math="200\text{ V}, 50\text{ Hz}" /> AC mains line. Calculate: (a) the impedance of the choke coil, (b) the power factor, (c) the actual average power dissipated in the coil, and (d) compare this dissipated power to what would be consumed if the coil were replaced by a pure <InlineMath math="40\,\Omega" /> resistor.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="R = 40\,\Omega" /></div>
                <div><InlineMath math="X_L = 30\,\Omega" /></div>
                <div><InlineMath math="V_{\text{rms}} = 200\text{ V}" /></div>
                <div><InlineMath math="f = 50\text{ Hz}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                The choke coil is modeled as a series RL circuit. Total impedance is <InlineMath math="Z = \sqrt{R^2 + X_L^2}" />. Current is <InlineMath math="I_{\text{rms}} = V_{\text{rms}} / Z" />. Power factor is <InlineMath math="\cos\phi = R / Z" />. Real power consumed is <InlineMath math="P = I_{\text{rms}}^2 R = V_{\text{rms}} I_{\text{rms}} \cos\phi" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="Z = \sqrt{R^2 + X_L^2},\quad \cos\phi = \frac{R}{Z},\quad I_{\text{rms}} = \frac{V_{\text{rms}}}{Z}" />
                <BlockMath math="P_{\text{choke}} = I_{\text{rms}}^2 R,\quad P_{\text{resistor}} = \frac{V_{\text{rms}}^2}{R}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="Z = \sqrt{40^2 + 30^2} = \sqrt{1600 + 900} = \sqrt{2500} = 50\,\Omega" />
                <BlockMath math="\cos\phi = \frac{40}{50} = 0.80" />
                <BlockMath math="I_{\text{rms}} = \frac{200\text{ V}}{50\,\Omega} = 4.0\text{ A}" />
                <BlockMath math="P_{\text{choke}} = (4.0\text{ A})^2 \times 40\,\Omega = 16 \times 40 = 640\text{ W}" />
                <BlockMath math="P_{\text{resistor}} = \frac{(200\text{ V})^2}{40\,\Omega} = \frac{40000}{40} = 1000\text{ W}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Arithmetic Verification</span>
              <p className="text-slate-300 mt-1">
                Direct check via apparent power formula: <InlineMath math="P = V_{\text{rms}} I_{\text{rms}} \cos\phi = (200\text{ V})(4.0\text{ A})(0.80) = 640\text{ W}" />. Absolute agreement.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="Z = 50\,\Omega" /></div>
                <div><InlineMath math="\cos\phi = 0.80" /></div>
                <div><InlineMath math="P_{\text{choke}} = 640\text{ W}" /></div>
                <div><InlineMath math="P_{\text{pure}\,R} = 1000\text{ W}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                Adding inductive reactance <InlineMath math="X_L = 30\,\Omega" /> reduces the current from <InlineMath math="5.0\text{ A}" /> down to <InlineMath math="4.0\text{ A}" /> without dissipating any energy in the inductive part. The inductor acts as an obstruction to AC flow purely through back-EMF, dropping total power dissipation by <InlineMath math="360\text{ W}" /> (<InlineMath math="36\%" />).
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 6.3 */}
        <div className="bg-[#0b1021] border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Solved Teaching Example 6.3
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Industrial Power Factor Correction Capacitor Design
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A small manufacturing workshop consumes an active power of <InlineMath math="P = 5.0\text{ kW}" /> from a <InlineMath math="230\text{ V}, 50\text{ Hz}" /> supply at an initial lagging power factor of <InlineMath math="\cos\phi_1 = 0.60" />. The electric utility company mandates a minimum power factor of <InlineMath math="\cos\phi_2 = 0.95" /> lagging to avoid penal tariffs. Calculate: (a) the initial line current, (b) the line current after power factor correction, and (c) the capacitance <InlineMath math="C" /> of the shunt capacitor bank that must be connected in parallel with the plant.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-amber-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="P = 5000\text{ W}" /></div>
                <div><InlineMath math="V_{\text{rms}} = 230\text{ V}" /></div>
                <div><InlineMath math="f = 50\text{ Hz}" /></div>
                <div><InlineMath math="\cos\phi_1 = 0.60 \to \cos\phi_2 = 0.95" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                The parallel capacitor supplies leading reactive VARs, neutralizing the lagging inductive VARs without altering the real working power <InlineMath math="P = 5.0\text{ kW}" />. Line currents are determined from <InlineMath math="I = P / (V_{\text{rms}}\cos\phi)" />. Required capacitance is derived from reactive balance <InlineMath math="Q_C = P(\tan\phi_1 - \tan\phi_2) = \omega C V_{\text{rms}}^2" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\tan\phi_1 = \frac{\sqrt{1 - 0.60^2}}{0.60} = \frac{0.80}{0.60} = \frac{4}{3} \approx 1.333" />
                <BlockMath math="\tan\phi_2 = \frac{\sqrt{1 - 0.95^2}}{0.95} = \frac{\sqrt{1 - 0.9025}}{0.95} = \frac{0.3122}{0.95} \approx 0.3287" />
                <BlockMath math="C = \frac{P(\tan\phi_1 - \tan\phi_2)}{2\pi f V_{\text{rms}}^2}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="I_1 = \frac{5000\text{ W}}{230\text{ V} \times 0.60} = \frac{5000}{138} \approx 36.23\text{ A}" />
                <BlockMath math="I_2 = \frac{5000\text{ W}}{230\text{ V} \times 0.95} = \frac{5000}{218.5} \approx 22.88\text{ A}" />
                <BlockMath math="\Delta Q = 5000 \times (1.3333 - 0.3287) = 5000 \times 1.0046 \approx 5023\text{ VAR}" />
                <BlockMath math="C = \frac{5023}{2\pi \times 50 \times 230^2} = \frac{5023}{314.16 \times 52900} = \frac{5023}{1.6619 \times 10^7} \approx 3.022 \times 10^{-4}\text{ F} = 302.2\,\mu\text{F}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Arithmetic & Efficiency Check</span>
              <p className="text-slate-300 mt-1">
                Current reduction: <InlineMath math="\Delta I = 36.23\text{ A} - 22.88\text{ A} = 13.35\text{ A}" /> (a reduction of <InlineMath math="36.8\%" />). Cable Joule heating loss ratio: <InlineMath math="(I_2 / I_1)^2 = (22.88 / 36.23)^2 = 0.6315^2 \approx 0.399" />. Transmission losses drop by <InlineMath math="60.1\%" />!
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="I_{\text{initial}} = 36.2\text{ A}" /></div>
                <div><InlineMath math="I_{\text{corrected}} = 22.9\text{ A}" /></div>
                <div><InlineMath math="C_{\text{shunt}} = 302\,\mu\text{F}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                The parallel shunt capacitor creates a localized energetic recirculating loop between itself and the inductive motor windings. The reactive VARs needed to sustain the motor's magnetic field now slosh locally between capacitor and motor, relieving the external grid transmission cables of carrying the wattless current!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: The IISER IAT Trap Door */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm border border-red-500/30">
            08
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The IISER IAT Trap Door: Subtle Conceptual Hazards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 1: Confusing VA with Watts
            </div>
            <p className="text-xs text-slate-300">
              Exam questions state: <em>"An AC device operates at 220 V, 5 A with power factor 0.8."</em> If asked for power, careless students write <InlineMath math="220 \times 5 = 1100\text{ W}" />. That is the <strong>apparent power</strong> in <InlineMath math="\text{VA}" />! The real power is <InlineMath math="1100 \times 0.8 = 880\text{ W}" />. Writing Watts for apparent power or VA for real power loses marks instantly.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 2: Forgetting the Double Frequency in <InlineMath math="p(t)" />
            </div>
            <p className="text-xs text-slate-300">
              In IISER IAT, questions ask: <em>"If the AC line frequency is 50 Hz, what is the frequency of instantaneous power fluctuations across a resistor?"</em> Many answer 50 Hz. The correct answer is <strong>100 Hz (<InlineMath math="2\omega" />)</strong>, because power is quadratic in current (<InlineMath math="i^2 R" />), completing two positive peaks in every single current cycle!
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 3: Believing Wattless Current Carries No Cable Losses
            </div>
            <p className="text-xs text-slate-300">
              Wattless current does zero work <em>at the load</em>, but on its round trip through the supply cables from the power station, it experiences true resistive dissipation <InlineMath math="I_w^2 R_{\text{cable}}" />! Utilities bill industrial plants on <InlineMath math="\text{kVA}" /> demand specifically to penalize this cable wastage.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 4: Over-correcting with Excessive Capacitance
            </div>
            <p className="text-xs text-slate-300">
              If an industrialist installs too large a capacitor bank, <InlineMath math="Q_C > Q_L" />. The circuit crosses unity power factor and becomes <strong>capacitively leading</strong>! The power factor drops back below 1.0, current surges again, and line voltages can dangerously rise due to the Ferranti effect.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Master Synthesis Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm border border-amber-500/30">
            09
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Module 06 Master Synthesis & High-Yield Directory
          </h2>
        </div>

        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold uppercase">Average AC Power Formula</span>
              <p className="text-slate-300">
                <InlineMath math="P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\phi = I_{\text{rms}}^2 R = \frac{V_{\text{rms}}^2 R}{Z^2}" />
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-emerald-400 font-bold uppercase">Power Factor Formula</span>
              <p className="text-slate-300">
                <InlineMath math="\cos\phi = \frac{P}{S} = \frac{R}{Z} = \frac{R}{\sqrt{R^2 + (X_L - X_C)^2}}" />
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-sky-400 font-bold uppercase">Wattless Current Component</span>
              <p className="text-slate-300">
                <InlineMath math="I_{\text{wattless}} = I_{\text{rms}} \sin\phi = I_{\text{rms}} \frac{|X_L - X_C|}{Z}" />
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-purple-400 font-bold uppercase">Required Shunt Capacitance</span>
              <p className="text-slate-300">
                <InlineMath math="C = \frac{P(\tan\phi_1 - \tan\phi_2)}{\omega V_{\text{rms}}^2}" />
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
