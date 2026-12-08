import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { RectifierLab } from './RectifierLab';
import { 
  RotateCw, 
  Activity, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Cpu, 
  Sparkles,
  Layers, 
  Info,
  Scale
} from 'lucide-react';

export const RectifierDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Header Badge */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Module 06 • Core Syllabus
          </span>
          <span className="text-xs text-slate-400 font-mono">
            NCERT Class 12 Physics • Chapter 14.7
          </span>
          <span className="text-xs text-cyan-300 font-mono">
            Estimated Study Time: 60 Minutes
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Junction Diode as a Rectifier: Half-Wave, Full-Wave, and Capacitor Filters
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-4xl">
          Rectification is the vital process of converting alternating current (AC) into unidirectional direct current (DC). Explore the circuit topology, conduction mechanics, mathematical derivations of average DC voltage, RMS voltage, ripple factor, rectification efficiency, and capacitor smoothing filters.
        </p>
      </div>

      {/* Section 1: Concept of Rectification */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            01
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            The Physical Principle of Rectification
          </h2>
        </div>

        <p>
          The electrical energy generated and transmitted across public utility grids is Alternating Current (AC), standardly delivered in India at <InlineMath math="220\text{ V}, 50\text{ Hz}" />. In an alternating voltage supply, the polarity of the terminals periodically alternates sinusoidally:
        </p>

        <div className="my-2">
          <BlockMath math="v(t) = V_m \sin(\omega t) = V_m \sin(2\pi f t)" />
        </div>

        <p className="text-sm text-slate-300">
          However, almost all semiconductor devices and electronic appliances — laptops, smartphones, LED televisions, medical monitors, and electric vehicle controllers — require steady, unidirectional Direct Current (DC) to power their internal integrated circuits.
        </p>

        <div className="bg-[#0B1120] border-l-4 border-cyan-500 p-5 rounded-r-xl">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Definition of Rectification
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            <strong>Rectification</strong> is the process of converting an alternating current (which periodically reverses its direction) into a unidirectional direct current (which flows in only one direction). A circuit or electronic device that performs this conversion is called a <strong>rectifier</strong>.
            <br /><br />
            <strong>Physical Principle:</strong> Rectification exploits the <em>unidirectional conduction property</em> of a p–n junction diode. A diode conducts readily with negligible resistance when forward biased, but offers an almost infinite barrier to current when reverse biased.
          </p>
        </div>
      </section>

      {/* Section 2: Half-Wave Rectifier */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            02
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Half-Wave Rectifier (HWR): Operation and Mathematical Analysis
          </h2>
        </div>

        <p>
          In a <strong>half-wave rectifier</strong>, only one half-cycle of the input alternating voltage is transmitted to the load resistance, while the opposing half-cycle is completely blocked.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div className="bg-slate-900/70 p-4 rounded-xl border border-emerald-500/30">
            <h4 className="text-sm font-semibold text-emerald-400 mb-2">
              1. Positive Half-Cycle (<InlineMath math="0 \le \omega t \le \pi" />)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Transformer secondary terminal A is positive with respect to terminal B. The diode Anode is at a higher potential than its Cathode:
              <br /><br />
              • The diode is <strong>Forward Biased (ON)</strong>.
              <br />
              • Current flows from terminal A &rarr; Diode &rarr; Load Resistor <InlineMath math="R_L" /> &rarr; terminal B.
              <br />
              • Output voltage across <InlineMath math="R_L" /> tracks the positive input wave: <InlineMath math="v_o \approx V_m \sin\omega t" />.
            </p>
          </div>

          <div className="bg-slate-900/70 p-4 rounded-xl border border-rose-500/30">
            <h4 className="text-sm font-semibold text-rose-400 mb-2">
              2. Negative Half-Cycle (<InlineMath math="\pi \le \omega t \le 2\pi" />)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Terminal A is negative with respect to terminal B. The diode Anode is at a lower potential than its Cathode:
              <br /><br />
              • The diode is <strong>Reverse Biased (OFF)</strong>.
              <br />
              • The diode behaves as an open circuit (neglecting tiny <InlineMath math="I_s" />).
              <br />
              • No current flows through <InlineMath math="R_L" />.
              <br />
              • Output voltage across <InlineMath math="R_L" /> is zero: <InlineMath math="v_o = 0" />.
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Exact Mathematical Formulations for Half-Wave Rectifier
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-cyan-400 block mb-1">Average DC Output Voltage (<InlineMath math="V_{\text{DC}}" />):</strong>
            <BlockMath math="V_{\text{DC}} = \frac{1}{2\pi} \int_0^\pi V_m \sin\theta\,d\theta = \frac{V_m}{\pi} \approx 0.318 \, V_m" />
            <p className="text-[11px] text-slate-400">Average DC Current: <InlineMath math="I_{\text{DC}} = \frac{I_m}{\pi} = \frac{V_m}{\pi(r_f + R_L)}" /></p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-cyan-400 block mb-1">RMS Output Voltage (<InlineMath math="V_{\text{RMS}}" />):</strong>
            <BlockMath math="V_{\text{RMS}} = \sqrt{\frac{1}{2\pi} \int_0^\pi (V_m \sin\theta)^2\,d\theta} = \frac{V_m}{2} = 0.50 \, V_m" />
            <p className="text-[11px] text-slate-400">RMS Output Current: <InlineMath math="I_{\text{RMS}} = \frac{I_m}{2}" /></p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-amber-400 block mb-1">Ripple Factor (<InlineMath math="\gamma" />):</strong>
            <BlockMath math="\gamma = \sqrt{\left(\frac{V_{\text{RMS}}}{V_{\text{DC}}}\right)^2 - 1} = \sqrt{\left(\frac{\pi}{2}\right)^2 - 1} \approx 1.21" />
            <p className="text-[11px] text-slate-400">The AC ripple content exceeds the DC output by 121%!</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-emerald-400 block mb-1">Maximum Rectification Efficiency (<InlineMath math="\eta" />):</strong>
            <BlockMath math="\eta = \frac{P_{\text{DC}}}{P_{\text{AC}}} = \frac{(I_m/\pi)^2 R_L}{(I_m/2)^2 (r_f + R_L)} = \frac{4}{\pi^2} \approx 40.6\%" />
            <p className="text-[11px] text-slate-400">More than 59% of input power is wasted or blocked.</p>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono flex items-center justify-between">
          <span>Peak Inverse Voltage (PIV): <strong className="text-amber-300">PIV = V_m</strong></span>
          <span>Output Ripple Frequency: <strong className="text-purple-300">f_ripple = f_in (50 Hz)</strong></span>
        </div>
      </section>

      {/* Section 3: Full-Wave Rectifiers */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            03
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Full-Wave Rectifiers: Centre-Tapped and Bridge Topologies
          </h2>
        </div>

        <p>
          A <strong>full-wave rectifier</strong> conducts current through the load resistance during <em>both</em> the positive and negative half-cycles of the alternating input voltage, maintaining unidirectional current flow throughout the complete cycle.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
          <div className="bg-slate-900/70 p-5 rounded-xl border border-slate-800">
            <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              1. Centre-Tapped Full-Wave Rectifier
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uses a transformer secondary with a central ground tap and two diodes (<InlineMath math="D_1" /> and <InlineMath math="D_2" />):
              <br /><br />
              • <strong>Positive half-cycle:</strong> <InlineMath math="D_1" /> is forward-biased, <InlineMath math="D_2" /> is reverse-biased. Current flows through <InlineMath math="R_L" /> from top to bottom.
              <br />
              • <strong>Negative half-cycle:</strong> <InlineMath math="D_1" /> is reverse-biased, <InlineMath math="D_2" /> is forward-biased. Current flows through <InlineMath math="R_L" /> in the <em>same direction</em>!
              <br /><br />
              <strong className="text-rose-400">Major Disadvantage:</strong> The non-conducting diode must withstand a Peak Inverse Voltage of <InlineMath math="\text{PIV} = 2 V_m" />! Also requires an expensive, bulky centre-tapped transformer.
            </p>
          </div>

          <div className="bg-slate-900/70 p-5 rounded-xl border border-amber-500/30">
            <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-2">
              <RotateCw className="w-4 h-4 text-amber-400" />
              2. Full-Wave Bridge Rectifier (Industry Standard)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Employs four diodes arranged in a closed bridge loop (<InlineMath math="D_1, D_2, D_3, D_4" />) across a standard, conventional transformer secondary:
              <br /><br />
              • <strong>Positive half-cycle:</strong> Diodes <InlineMath math="D_1" /> and <InlineMath math="D_3" /> conduct in series.
              <br />
              • <strong>Negative half-cycle:</strong> Diodes <InlineMath math="D_2" /> and <InlineMath math="D_4" /> conduct in series.
              <br /><br />
              <strong className="text-emerald-400">Decisive Advantages:</strong>
              <br />
              1. Peak Inverse Voltage is only <InlineMath math="\text{PIV} = V_m" /> (half of centre-tapped!).
              <br />
              2. Does not require a centre-tapped transformer, dramatically lowering size and cost.
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Exact Mathematical Formulations for Full-Wave Rectifiers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-emerald-400 block mb-1">Average DC Output Voltage (<InlineMath math="V_{\text{DC}}" />):</strong>
            <BlockMath math="V_{\text{DC}} = \frac{2}{\pi} \int_0^\pi V_m \sin\theta\,d\theta = \frac{2 V_m}{\pi} \approx 0.637 \, V_m" />
            <p className="text-[11px] text-slate-400">Exactly <strong>double</strong> that of a half-wave rectifier!</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-emerald-400 block mb-1">RMS Output Voltage (<InlineMath math="V_{\text{RMS}}" />):</strong>
            <BlockMath math="V_{\text{RMS}} = \frac{V_m}{\sqrt{2}} \approx 0.707 \, V_m" />
            <p className="text-[11px] text-slate-400">RMS Current: <InlineMath math="I_{\text{RMS}} = \frac{I_m}{\sqrt{2}}" /></p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-emerald-400 block mb-1">Ripple Factor (<InlineMath math="\gamma" />):</strong>
            <BlockMath math="\gamma = \sqrt{\left(\frac{V_{\text{RMS}}}{V_{\text{DC}}}\right)^2 - 1} = \sqrt{\left(\frac{\pi}{2\sqrt{2}}\right)^2 - 1} \approx 0.482" />
            <p className="text-[11px] text-slate-400">Ripple drops dramatically to 48.2% (vastly smoother than HWR).</p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <strong className="text-emerald-400 block mb-1">Maximum Rectification Efficiency (<InlineMath math="\eta" />):</strong>
            <BlockMath math="\eta = \frac{8}{\pi^2} \frac{R_L}{r_f + R_L} \approx 81.2\%" />
            <p className="text-[11px] text-slate-400">Twice the efficiency of a half-wave rectifier (<InlineMath math="81.2\% \text{ vs } 40.6\%" />)!</p>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono flex items-center justify-between">
          <span>Bridge PIV: <strong className="text-amber-300">PIV = V_m</strong> (Center-tapped: 2 V_m)</span>
          <span>Output Ripple Frequency: <strong className="text-purple-300">f_ripple = 2 f_in (100 Hz)</strong></span>
        </div>
      </section>

      {/* Section 4: Capacitor Filter Circuits */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            04
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Filter Circuits: Smoothing Pulsations with a Shunt Capacitor Filter
          </h2>
        </div>

        <p>
          The output of both half-wave and full-wave rectifiers is <strong>pulsating DC</strong>. Although unidirectional, it fluctuates wildly between zero and <InlineMath math="V_m" />. To power delicate electronic circuits, this pulsating wave must be converted into smooth, ripple-free DC.
        </p>

        <p>
          This is accomplished by placing a <strong>filter circuit</strong> between the rectifier and the load. The simplest and most widely used filter is the <strong>shunt capacitor filter</strong>, consisting of a large electrolytic capacitor <InlineMath math="C" /> connected in parallel with the load resistor <InlineMath math="R_L" />.
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-emerald-500/30 space-y-3">
          <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
            <Activity className="w-4 h-4" /> Physics of Capacitor Smoothing Action:
          </h4>
          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300 ml-2">
            <li>
              <strong>Charging Phase:</strong> As the rectified voltage rises towards peak <InlineMath math="V_m" />, the diodes conduct and rapidly charge capacitor <InlineMath math="C" /> up to <InlineMath math="V_m" /> through the low forward resistance of the diodes (<InlineMath math="\tau_{\text{charge}} = r_f C \approx \text{microseconds}" />).
            </li>
            <li>
              <strong>Discharging Phase:</strong> Once the input AC sinusoidal voltage crests and begins to drop below <InlineMath math="V_m" />, the capacitor voltage <InlineMath math="V_C" /> exceeds the input voltage, instantly reverse-biasing the diodes! The diodes turn OFF (cut off).
            </li>
            <li>
              <strong>Slow Load Discharge:</strong> The isolated capacitor must now supply all load current by discharging slowly through the high load resistance <InlineMath math="R_L" />. The discharging time constant is <InlineMath math="\tau_{\text{discharge}} = R_L C" />.
            </li>
            <li>
              <strong>Recharge:</strong> By designing <InlineMath math="R_L C \gg T" />, the capacitor voltage droops only slightly before the next rectified voltage wave catches up, turns the diodes back ON, and recharges the capacitor back to <InlineMath math="V_m" />!
            </li>
          </ol>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Peak-to-Peak Ripple and Filtered DC Formulas
        </h3>
        <p className="text-sm text-slate-300">
          The peak-to-peak ripple voltage <InlineMath math="V_{r(p-p)}" /> for a full-wave rectifier with capacitor filter is:
        </p>

        <div className="my-2">
          <BlockMath math="V_r = \frac{I_{\text{DC}}}{2 f C} = \frac{V_{\text{DC}}}{2 f R_L C}" />
        </div>

        <p className="text-sm text-slate-300">
          The average DC voltage with a capacitor filter sits halfway down the ripple slope:
        </p>

        <div className="my-2">
          <BlockMath math="V_{\text{DC}} \approx V_m - \frac{V_r}{2} = V_m - \frac{I_{\text{DC}}}{4 f C}" />
        </div>

        <p className="text-sm text-slate-300">
          The resulting ripple factor with capacitor filter is:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-500/40 text-center my-2">
          <span className="text-xs uppercase font-mono text-emerald-400 block mb-1">
            Ripple Factor with Full-Wave Capacitor Filter
          </span>
          <BlockMath math="\gamma = \frac{1}{4 \sqrt{3} \, f \, C \, R_L}" />
          <p className="text-xs text-slate-400 mt-1">
            Notice that ripple decreases with larger capacitance (<InlineMath math="C" />), larger load resistance (<InlineMath math="R_L" />), and higher frequency (<InlineMath math="f" />)!
          </p>
        </div>
      </section>

      {/* Interactive Simulation 28.06 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            05
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              Virtual Laboratory: Simulation 28.06
            </h2>
            <p className="text-xs text-slate-400">
              Interactive AC-to-DC Dual-Trace Oscilloscope, Waveform Analysis & Filter Studio
            </p>
          </div>
        </div>

        <RectifierLab />
      </section>

      {/* Solved Examples Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
            06
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              IISER IAT Calibrated Worked Teaching Examples
            </h2>
            <p className="text-xs text-slate-400">
              Rigorous 8-component analytical solutions verifying every physical principle
            </p>
          </div>
        </div>

        {/* Example 6.1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 6.1 • Half-Wave Analysis
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Quantitative Metrics with Non-Ideal Diode
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Performance Metrics of a Practical Half-Wave Rectifier
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> An alternating sinusoidal voltage given by <InlineMath math="v_{\text{in}}(t) = 30 \sin(100\pi t)\text{ V}" /> is applied to a half-wave rectifier circuit. The rectifier employs a silicon diode having a forward knee voltage of <InlineMath math="V_k = 0.70\text{ V}" /> and forward resistance <InlineMath math="r_f = 20\text{ \Omega}" />. The load resistor is <InlineMath math="R_L = 480\text{ \Omega}" />.
            <br />
            (a) Find the peak load current <InlineMath math="I_m" />.
            <br />
            (b) Calculate the average DC load current <InlineMath math="I_{\text{DC}}" /> and average DC load voltage <InlineMath math="V_{\text{DC}}" />.
            <br />
            (c) Calculate the rectification efficiency <InlineMath math="\eta" /> and the Peak Inverse Voltage (PIV) across the diode.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              In practical diode rectifiers, the knee voltage subtracts from the peak input voltage: <InlineMath math="I_m = \frac{V_m - V_k}{r_f + R_L}" />. For half-wave rectification, <InlineMath math="I_{\text{DC}} = \frac{I_m}{\pi}" /> and <InlineMath math="V_{\text{DC}} = I_{\text{DC}} R_L" />. Efficiency is <InlineMath math="\eta = \frac{P_{\text{DC}}}{P_{\text{AC}}} = \frac{I_{\text{DC}}^2 R_L}{I_{\text{RMS}}^2 (r_f + R_L)}" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Peak current:</strong></p>
            <BlockMath math="V_m = 30\text{ V},\quad r_f + R_L = 20\text{ \Omega} + 480\text{ \Omega} = 500\text{ \Omega}" />
            <BlockMath math="I_m = \frac{30\text{ V} - 0.70\text{ V}}{500\text{ \Omega}} = \frac{29.30\text{ V}}{500\text{ \Omega}} = 0.0586\text{ A} = 58.6\text{ mA}" />

            <p><strong>Part (b): Average DC quantities:</strong></p>
            <BlockMath math="I_{\text{DC}} = \frac{I_m}{\pi} = \frac{58.6\text{ mA}}{\pi} \approx 18.65\text{ mA}" />
            <BlockMath math="V_{\text{DC}} = I_{\text{DC}} \times R_L = (18.65 \times 10^{-3}\text{ A}) \times 480\text{ \Omega} \approx 8.95\text{ V}" />

            <p><strong>Part (c): Efficiency and PIV:</strong></p>
            <BlockMath math="I_{\text{RMS}} = \frac{I_m}{2} = \frac{58.6\text{ mA}}{2} = 29.3\text{ mA}" />
            <BlockMath math="P_{\text{DC}} = I_{\text{DC}}^2 R_L = (18.65 \times 10^{-3})^2 \times 480 \approx 0.167\text{ W}" />
            <BlockMath math="P_{\text{AC}} = I_{\text{RMS}}^2 (r_f + R_L) = (29.3 \times 10^{-3})^2 \times 500 \approx 0.429\text{ W}" />
            <BlockMath math="\eta = \frac{0.167}{0.429} \times 100\% \approx 38.9\%" />
            <BlockMath math="\text{PIV} = V_m = 30\text{ V}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="I_m = 58.6\text{ mA}" /></div>
              <div><InlineMath math="I_{\text{DC}} = 18.7\text{ mA},\; V_{\text{DC}} = 8.95\text{ V}" /></div>
              <div><InlineMath math="\eta = 38.9\%,\; \text{PIV} = 30\text{ V}" /></div>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 6.2 • Bridge Rectifier
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Transformer Secondary to DC Load Transformation
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Full-Wave Bridge Rectifier with <InlineMath math="12\text{ V}_{\text{RMS}}" /> Secondary
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A full-wave bridge rectifier is powered by a step-down transformer whose secondary produces <InlineMath math="V_{\text{RMS}} = 12.0\text{ V}" /> at a frequency of <InlineMath math="f = 50\text{ Hz}" />. The rectifier is loaded by <InlineMath math="R_L = 1000\text{ \Omega}" />. Assuming ideal diodes with negligible forward drops:
            <br />
            (a) Find the peak alternating voltage <InlineMath math="V_m" /> across the transformer secondary.
            <br />
            (b) Calculate the DC average output voltage <InlineMath math="V_{\text{DC}}" /> and current <InlineMath math="I_{\text{DC}}" />.
            <br />
            (c) State the output ripple frequency <InlineMath math="f_{\text{ripple}}" /> and the minimum PIV rating required for each of the four diodes.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              For a sinusoidal AC wave: <InlineMath math="V_m = \sqrt{2} \, V_{\text{RMS}}" />. In a full-wave rectifier, <InlineMath math="V_{\text{DC}} = \frac{2 V_m}{\pi}" /> and the ripple frequency is doubled: <InlineMath math="f_{\text{ripple}} = 2f" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Peak voltage:</strong></p>
            <BlockMath math="V_m = \sqrt{2} \times 12.0\text{ V} \approx 1.4142 \times 12.0\text{ V} \approx 16.97\text{ V}" />

            <p><strong>Part (b): DC output values:</strong></p>
            <BlockMath math="V_{\text{DC}} = \frac{2 V_m}{\pi} = \frac{2 \times 16.97\text{ V}}{\pi} = \frac{33.94}{\pi} \approx 10.80\text{ V}" />
            <BlockMath math="I_{\text{DC}} = \frac{V_{\text{DC}}}{R_L} = \frac{10.80\text{ V}}{1000\text{ \Omega}} = 10.80\text{ mA}" />

            <p><strong>Part (c): Ripple frequency and PIV:</strong></p>
            <BlockMath math="f_{\text{ripple}} = 2 f = 2 \times 50\text{ Hz} = 100\text{ Hz}" />
            <p>In a bridge rectifier, the maximum reverse voltage across any non-conducting diode is simply the peak secondary voltage:</p>
            <BlockMath math="\text{PIV} = V_m \approx 17.0\text{ V}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="V_m = 16.97\text{ V}" /></div>
              <div><InlineMath math="V_{\text{DC}} = 10.80\text{ V},\; I_{\text{DC}} = 10.8\text{ mA}" /></div>
              <div><InlineMath math="f_{\text{ripple}} = 100\text{ Hz},\; \text{PIV} = 17.0\text{ V}" /></div>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 6.3 • Capacitor Filter Design
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Filter Sizing for Tight Ripple Tolerance
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Capacitor Sizing for Full-Wave DC Power Supply
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A full-wave bridge rectifier is supplied with a <InlineMath math="50\text{ Hz}" /> AC voltage with peak value <InlineMath math="V_m = 20.0\text{ V}" />. The circuit supplies a constant DC load current of <InlineMath math="I_{\text{DC}} = 200\text{ mA}" />.
            <br />
            (a) Calculate the minimum filter capacitance <InlineMath math="C" /> required to guarantee that the peak-to-peak ripple voltage does not exceed <InlineMath math="V_r = 1.0\text{ V}" />.
            <br />
            (b) What will be the resulting average DC output voltage <InlineMath math="V_{\text{DC}}" />?
            <br />
            (c) Compute the ripple factor <InlineMath math="\gamma" /> of this filtered supply.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              For a full-wave rectifier with capacitor filter, ripple frequency is <InlineMath math="2f = 100\text{ Hz}" />. The peak-to-peak ripple voltage is:
            </p>
            <BlockMath math="V_r = \frac{I_{\text{DC}}}{2 f C} \implies C = \frac{I_{\text{DC}}}{2 f V_r}" />
            <p>The DC output voltage is <InlineMath math="V_{\text{DC}} \approx V_m - \frac{V_r}{2}" /> and the ripple factor is <InlineMath math="\gamma \approx \frac{V_r}{2\sqrt{3} \, V_{\text{DC}}}" />.</p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Minimum Filter Capacitance:</strong></p>
            <BlockMath math="C = \frac{0.200\text{ A}}{2 \times 50\text{ s}^{-1} \times 1.0\text{ V}} = \frac{0.200}{100} = 2.0 \times 10^{-3}\text{ F} = 2000\text{ \mu F}" />

            <p><strong>Part (b): Average DC output voltage:</strong></p>
            <BlockMath math="V_{\text{DC}} = V_m - \frac{V_r}{2} = 20.0\text{ V} - \frac{1.0\text{ V}}{2} = 20.0\text{ V} - 0.5\text{ V} = 19.5\text{ V}" />

            <p><strong>Part (c): Ripple factor:</strong></p>
            <BlockMath math="\gamma = \frac{V_r}{2\sqrt{3} \, V_{\text{DC}}} = \frac{1.0\text{ V}}{2 \times 1.732 \times 19.5\text{ V}} = \frac{1.0}{67.55} \approx 0.0148 \implies 1.48\%" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="C \ge 2000\text{ \mu F}" /></div>
              <div><InlineMath math="V_{\text{DC}} = 19.5\text{ V}" /></div>
              <div><InlineMath math="\gamma = 1.48\%" /> (Ultra-smooth DC!)</div>
            </div>
          </div>
        </div>

        {/* Example 6.4 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 6.4 • System Engineering
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Center-Tapped vs Bridge Topology Comparison
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Engineering Design Comparison: Center-Tapped vs Bridge Rectifier
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A laboratory bench power supply is designed to supply an unfiltered DC output of <InlineMath math="V_{\text{DC}} = 18.0\text{ V}" />. Compare the technical specifications of (a) a two-diode Center-Tapped rectifier and (b) a four-diode Bridge rectifier in terms of:
            <br />
            1. The peak secondary voltage <InlineMath math="V_m" /> required.
            <br />
            2. The total secondary RMS voltage rating of the transformer.
            <br />
            3. The Peak Inverse Voltage (PIV) rating required for the diodes.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              Both full-wave topologies have <InlineMath math="V_{\text{DC}} = \frac{2 V_m}{\pi}" />, so the peak voltage per active branch is <InlineMath math="V_m = \frac{\pi}{2} V_{\text{DC}}" />. However, in the center-tapped transformer, this voltage must exist on <em>each</em> half of the secondary, meaning the end-to-end voltage is <InlineMath math="2 V_m" />, and each diode faces <InlineMath math="\text{PIV} = 2 V_m" />. In the bridge rectifier, the whole secondary produces <InlineMath math="V_m" /> and <InlineMath math="\text{PIV} = V_m" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <BlockMath math="V_m = \frac{\pi}{2} \times 18.0\text{ V} \approx 1.5708 \times 18.0\text{ V} = 28.27\text{ V}" />
            <BlockMath math="V_{\text{RMS, branch}} = \frac{V_m}{\sqrt{2}} = \frac{28.27\text{ V}}{1.4142} = 20.0\text{ V}" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2 text-xs">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <strong className="text-cyan-300 block mb-1">Center-Tapped Configuration:</strong>
                <p>• Requires center-tapped secondary rated <InlineMath math="20\text{ V} - 0 - 20\text{ V}" /> (Total secondary RMS = <InlineMath math="40.0\text{ V}" />).</p>
                <p>• Diode PIV: <InlineMath math="\text{PIV} = 2 V_m = 2 \times 28.27\text{ V} = 56.54\text{ V}" />.</p>
                <p>• Diode count: 2 diodes.</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <strong className="text-amber-300 block mb-1">Bridge Configuration:</strong>
                <p>• Requires simple secondary rated <InlineMath math="20.0\text{ V}_{\text{RMS}}" /> (Total secondary RMS = <InlineMath math="20.0\text{ V}" />).</p>
                <p>• Diode PIV: <InlineMath math="\text{PIV} = V_m = 28.27\text{ V}" /> (Half the PIV!).</p>
                <p>• Diode count: 4 diodes.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Conclusions
            </h4>
            <div className="text-xs text-white space-y-1 mt-1">
              <p>• Center-tapped requires a transformer that is <strong>twice as large</strong> in total secondary turns and diodes rated for <strong>twice the reverse breakdown voltage</strong> (<InlineMath math="56.5\text{ V} \text{ vs } 28.3\text{ V}" />).</p>
              <p>• Bridge rectifier is overwhelmingly preferred in modern electronics because silicon diodes are microscopic and inexpensive compared to bulky copper-wound transformers!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Traps & Pitfalls */}
      <section className="bg-gradient-to-r from-cyan-950/30 via-slate-900 to-cyan-950/20 border border-cyan-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-cyan-300 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-cyan-400" />
          IISER IAT Traps and Conceptual Pitfalls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 1: Output Ripple Frequency in Full-Wave vs Half-Wave</strong>
            If input frequency is <InlineMath math="50\text{ Hz}" />, the half-wave ripple frequency is <InlineMath math="50\text{ Hz}" />, but full-wave ripple frequency is <InlineMath math="100\text{ Hz}" />! Students routinely forget to double the frequency when calculating ripple in full-wave circuits.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 2: Center-Tapped PIV vs Bridge PIV</strong>
            In a Center-Tapped rectifier, the non-conducting diode sees both the secondary half-winding voltage and the capacitor/load voltage, totaling <InlineMath math="\text{PIV} = 2 V_m" />. In a Bridge rectifier, the PIV across any diode is only <InlineMath math="V_m" />.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 3: Peak vs RMS Transformer Voltage</strong>
            When a problem gives "a 12 V AC transformer secondary", this value is the <strong>RMS voltage</strong> (<InlineMath math="V_{\text{RMS}}" />), NOT <InlineMath math="V_m" />! You must multiply by <InlineMath math="\sqrt{2}" /> to obtain <InlineMath math="V_m \approx 17.0\text{ V}" />.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 4: Filter capacitor ripple dependence on load</strong>
            With a capacitor filter, decreasing the load resistance <InlineMath math="R_L" /> (i.e. drawing more load current) <em>increases</em> the ripple and degrades smoothing because the capacitor discharges faster!
          </div>
        </div>
      </section>

      {/* Summary Checklist */}
      <section className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          Module 06 Mastery Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Half-Wave: <InlineMath math="V_{\text{DC}} = V_m/\pi" />, <InlineMath math="\eta = 40.6\%" />, <InlineMath math="\gamma = 1.21" />, <InlineMath math="f_{\text{ripple}} = f" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Full-Wave: <InlineMath math="V_{\text{DC}} = 2V_m/\pi" />, <InlineMath math="\eta = 81.2\%" />, <InlineMath math="\gamma = 0.482" />, <InlineMath math="f_{\text{ripple}} = 2f" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Bridge rectifier requires simple 2-wire transformer and has <InlineMath math="\text{PIV} = V_m" /> (half of center-tapped).</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Shunt capacitor filter charges at peaks and slowly discharges through load, smoothing ripple.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Capacitor filter ripple: <InlineMath math="V_r = \frac{I_{\text{DC}}}{2 f C}" />, <InlineMath math="\gamma = \frac{1}{4\sqrt{3} f C R_L}" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Regulated DC power supply cascade: Transformer &rarr; Rectifier &rarr; Filter &rarr; Voltage Regulator &rarr; Clean DC.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
