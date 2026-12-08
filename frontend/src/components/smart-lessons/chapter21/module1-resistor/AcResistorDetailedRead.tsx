import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { AcResistorLab } from './AcResistorLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, Activity } from 'lucide-react';

export const AcResistorDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Activity className="w-4 h-4" />
          <span>Module 01 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          AC Voltage Applied to a Resistor
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Alternating Current Through a Resistor — Fundamentals, Root-Mean-Square (RMS) Values, In-Phase Dynamics, and Continuous Joule Energy Dissipation.
        </p>
      </div>

      {/* Section 01: Why Alternating Current Exists */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Why Alternating Current Exists: DC vs. AC</h2>
        </div>
        <p>
          In direct current (DC) circuits powered by electrochemical cells or batteries, the source maintains an essentially constant electric potential difference across its terminals. Consequently, electric charges drift continuously in a single, unvarying direction through the conductor.
        </p>
        <p>
          In contrast, an <strong>alternating current (AC)</strong> source produces an electromotive force whose magnitude changes continuously with time and whose polarity reverses periodically at fixed time intervals. As derived in Chapter 20 from Faraday’s law of electromagnetic induction, rotating a planar coil of wire inside a uniform magnetic field produces a natural sinusoidal time variation:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t) = V_0 \sin(2\pi f t)" />
        <p>
          where:
        </p>
        <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs sm:text-sm pl-2">
          <li><InlineMath math="v(t)" /> is the <strong>instantaneous voltage</strong> at time <InlineMath math="t" /> in volts (<InlineMath math="\text{V}" />).</li>
          <li><InlineMath math="V_0" /> is the <strong>peak voltage</strong> (or voltage amplitude), representing the maximum potential difference reached during each cycle.</li>
          <li><InlineMath math="\omega = 2\pi f = \frac{2\pi}{T}" /> is the <strong>angular frequency</strong> of alternation in radians per second (<InlineMath math="\text{rad/s}" />).</li>
          <li><InlineMath math="f" /> is the <strong>linear frequency</strong> (in Hertz, <InlineMath math="\text{Hz}" />), representing the number of complete sinusoidal cycles executed per second. Commercial mains in India operates at <InlineMath math="f = 50\text{ Hz}" /> (<InlineMath math="\omega \approx 314.16\text{ rad/s}" />).</li>
          <li><InlineMath math="T = \frac{1}{f}" /> is the <strong>time period</strong> of one complete cycle (<InlineMath math="T = 0.02\text{ s} = 20\text{ ms}" /> for <InlineMath math="50\text{ Hz}" />).</li>
        </ul>
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl text-xs sm:text-sm text-slate-300">
          <strong className="text-amber-400">Physical Meaning of Negative Instantaneous Voltage:</strong> In a DC circuit, negative voltage usually implies an error in multimeter lead placement. In AC, a negative instantaneous voltage simply indicates that the physical polarity of the terminals has reversed relative to the chosen reference direction. The electrons drift backwards during this half-cycle.
        </div>
      </section>

      {/* Section 02: Pure Resistive AC Circuit */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Pure Resistive AC Circuit: Derivation of Current</h2>
        </div>
        <p>
          Consider an ideal pure resistor of resistance <InlineMath math="R" /> connected directly across an alternating sinusoidal voltage source <InlineMath math="v(t) = V_0\sin(\omega t)" />. Because an ideal resistor possesses negligible self-inductance (<InlineMath math="L \approx 0" />) and negligible stray capacitance (<InlineMath math="C \approx 0" />), it does not store energy in magnetic or electric fields.
        </p>
        <p>
          Applying Kirchhoff’s loop rule at any arbitrary instant of time <InlineMath math="t" />:
        </p>
        <BlockMath math="v(t) - i(t) R = 0 \implies i(t) = \frac{v(t)}{R}" />
        <p>
          Substituting the sinusoidal voltage function:
        </p>
        <BlockMath math="i(t) = \frac{V_0 \sin(\omega t)}{R} = \left(\frac{V_0}{R}\right) \sin(\omega t)" />
        <p>
          Defining the <strong>peak current (current amplitude)</strong> as:
        </p>
        <BlockMath math="I_0 = \frac{V_0}{R}" />
        <p>
          we obtain the fundamental expression for the alternating current in a pure resistor:
        </p>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-4 rounded-xl text-center space-y-1">
          <BlockMath math="i(t) = I_0 \sin(\omega t)" />
          <p className="text-xs text-amber-300 font-semibold">
            Fundamental Law: In a purely resistive AC circuit, voltage and current are exactly in phase (<InlineMath math="\Delta\phi = 0^\circ" />).
          </p>
        </div>
        <p>
          Both <InlineMath math="v(t)" /> and <InlineMath math="i(t)" /> reach their positive peaks at exactly the same instant (<InlineMath math="\omega t = \pi/2" />), pass through zero simultaneously (<InlineMath math="\omega t = \pi, 2\pi" />), and reach their negative peaks together (<InlineMath math="\omega t = 3\pi/2" />).
        </p>
      </section>

      {/* Section 03: Graphical Phase Relationship */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Graphical Understanding: Simultaneous Waveforms</h2>
        </div>
        <p>
          When plotted on the same time axis, the voltage and current curves oscillate in locked synchrony:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono pt-1">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold block">1. Positive Half-Cycle</span>
            <span className="text-slate-400">
              <InlineMath math="0 < t < T/2" />: Both <InlineMath math="v(t) > 0" /> and <InlineMath math="i(t) > 0" />. Charges drift in forward reference direction.
            </span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-bold block">2. Zero Crossings</span>
            <span className="text-slate-400">
              At <InlineMath math="t = 0, T/2, T" />: Both <InlineMath math="v = 0" /> and <InlineMath math="i = 0" /> concurrently. The phase difference is identically zero.
            </span>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-purple-400 font-bold block">3. Negative Half-Cycle</span>
            <span className="text-slate-400">
              <InlineMath math="T/2 < t < T" />: Both <InlineMath math="v(t) < 0" /> and <InlineMath math="i(t) < 0" />. Charges drift in reverse direction.
            </span>
          </div>
        </div>
      </section>

      {/* Section 04: RMS and Average Values */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Root-Mean-Square (RMS) and Average Values</h2>
        </div>
        <p>
          If we take the arithmetic average of a sinusoidal voltage or current over one full cycle (<InlineMath math="T" />), the positive half-cycle exactly cancels the negative half-cycle:
        </p>
        <BlockMath math="\langle v(t) \rangle_{\text{cycle}} = \frac{1}{T}\int_0^T V_0\sin(\omega t)\,dt = \frac{V_0}{\omega T}[-\cos(\omega t)]_0^{2\pi/\omega} = 0" />
        <p>
          Yet, a lightbulb or heating element connected to an AC outlet glows brightly and produces abundant heat! The electric charges drift back and forth, colliding continuously with the metal lattice ions and transferring kinetic energy into thermal vibrations regardless of their drift direction.
        </p>
        <p>
          To quantify this heating capacity, we define the <strong>Root-Mean-Square (RMS) value</strong> (also known as the <em>effective value</em> or <em>virtual value</em>):
        </p>
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-3">
          <h3 className="text-sm font-bold text-white font-heading">
            Mathematical Derivation of RMS Current (<InlineMath math="I_{\text{rms}}" />)
          </h3>
          <p className="text-xs text-slate-300">
            1. Square the instantaneous current: <InlineMath math="i^2(t) = I_0^2 \sin^2(\omega t)" />.
          </p>
          <p className="text-xs text-slate-300">
            2. Compute the mean (time-average) over one complete period <InlineMath math="T = \frac{2\pi}{\omega}" />:
          </p>
          <BlockMath math="\langle i^2 \rangle = \frac{1}{T}\int_0^T I_0^2 \sin^2(\omega t)\,dt = \frac{I_0^2}{T}\int_0^T \left(\frac{1 - \cos(2\omega t)}{2}\right)\,dt" />
          <p className="text-xs text-slate-300">
            Since the integral of <InlineMath math="\cos(2\omega t)" /> over a complete period is zero:
          </p>
          <BlockMath math="\langle i^2 \rangle = \frac{I_0^2}{2T} [t]_0^T = \frac{I_0^2}{2}" />
          <p className="text-xs text-slate-300">
            3. Take the square root of this mean:
          </p>
          <BlockMath math="I_{\text{rms}} = \sqrt{\langle i^2 \rangle} = \sqrt{\frac{I_0^2}{2}} = \frac{I_0}{\sqrt{2}} \approx 0.7071 I_0" />
        </div>
        <p>
          By identical mathematical reasoning for voltage:
        </p>
        <BlockMath math="V_{\text{rms}} = \frac{V_0}{\sqrt{2}} \approx 0.7071 V_0 \implies V_0 = \sqrt{2} V_{\text{rms}} \approx 1.414 V_{\text{rms}}" />
        <div className="bg-amber-950/20 border border-amber-500/30 p-4 rounded-xl text-xs sm:text-sm text-amber-200">
          <strong className="text-amber-400">Crucial Practical Consequence:</strong> The standard household voltage in India is specified as <InlineMath math="230\text{ V}" />. This is the <strong>RMS voltage</strong>! The peak voltage experienced by wire insulation twice during every cycle is:
          <BlockMath math="V_0 = 230 \times \sqrt{2} \approx 325.27\text{ V}" />
          The voltage actually swings between <InlineMath math="+325.3\text{ V}" /> and <InlineMath math="-325.3\text{ V}" />, spanning a peak-to-peak range of <InlineMath math="650.6\text{ V}" />!
        </div>
      </section>

      {/* Section 05: Instantaneous and Average Power */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Instantaneous and Average Power Dissipation</h2>
        </div>
        <p>
          The instantaneous rate at which electrical energy is delivered to the resistor is the product of instantaneous voltage and current:
        </p>
        <BlockMath math="p(t) = v(t) i(t) = \left[V_0\sin(\omega t)\right] \left[I_0\sin(\omega t)\right] = V_0 I_0 \sin^2(\omega t)" />
        <p>
          Using the half-angle trigonometric identity <InlineMath math="\sin^2\theta = \frac{1 - \cos(2\theta)}{2}" />:
        </p>
        <BlockMath math="p(t) = \frac{V_0 I_0}{2} \left[1 - \cos(2\omega t)\right]" />
        <p>
          Notice two extraordinary physical properties of this power function:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-300 pl-2">
          <li>
            <strong>Always Non-Negative:</strong> Because <InlineMath math="\cos(2\omega t) \le 1" />, <InlineMath math="p(t) \ge 0" /> at all times. Energy always flows <em>into</em> the resistor from the source and is converted irreversibly into internal heat; it never flows backward into the source.
          </li>
          <li>
            <strong>Double Frequency:</strong> While voltage and current oscillate at frequency <InlineMath math="f" />, power pulsates at <strong>twice the frequency (<InlineMath math="2f" />)</strong>! In a <InlineMath math="50\text{ Hz}" /> system, power pulses between <InlineMath math="0" /> and <InlineMath math="V_0 I_0" /> at <InlineMath math="100\text{ Hz}" />.
          </li>
        </ol>
        <p>
          The average power over one cycle is obtained by integrating <InlineMath math="p(t)" /> over <InlineMath math="T" />:
        </p>
        <BlockMath math="P_{\text{avg}} = \frac{V_0 I_0}{2} = \left(\frac{V_0}{\sqrt{2}}\right)\left(\frac{I_0}{\sqrt{2}}\right) = V_{\text{rms}} I_{\text{rms}} = I_{\text{rms}}^2 R = \frac{V_{\text{rms}}^2}{R}" />
        <p>
          This demonstrates why RMS values were created: <strong>the DC Joule heating formulas (<InlineMath math="P = I^2 R = \frac{V^2}{R} = VI" />) hold identically for AC when RMS quantities are inserted!</strong>
        </p>
      </section>

      {/* Section 06: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Physics Laboratory: AC Resistor Waveforms</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Manipulate peak source voltage, resistance, and AC frequency. Observe the synchronized in-phase zero-crossings on the dual oscilloscope and inspect how the instantaneous power wave pulses at twice the frequency.
        </p>
        <AcResistorLab />
      </section>

      {/* Section 07: Three Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Instructional Solved Teaching Examples</h2>
        </div>

        {/* Example 1.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 1.1
            </span>
            <span className="text-xs text-slate-400 font-mono">RMS &amp; Peak Parameter Extraction</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An electric room heater with an ohmic heating element of pure resistance <InlineMath math="R = 46\,\Omega" /> is connected to a standard Indian commercial AC socket rated at <InlineMath math="230\text{ V}, 50\text{ Hz}" />.</p>
            <p><strong>Determine:</strong> (a) The peak voltage <InlineMath math="V_0" />, (b) the RMS current <InlineMath math="I_{\text{rms}}" />, (c) the peak current <InlineMath math="I_0" />, and (d) the instantaneous current equation <InlineMath math="i(t)" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Identify Given Quantities &amp; Principles:</p>
            <p>Given: <InlineMath math="V_{\text{rms}} = 230\text{ V}" />, <InlineMath math="f = 50\text{ Hz}" />, <InlineMath math="R = 46\,\Omega" />.</p>
            <p>Principle: Pure ohmic resistor obeys <InlineMath math="V_0 = \sqrt{2}V_{\text{rms}}" /> and <InlineMath math="I_{\text{rms}} = V_{\text{rms}}/R" />.</p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Mathematical Formulation &amp; Substitution:</p>
            <p>(a) Peak voltage: <InlineMath math="V_0 = \sqrt{2} \times 230\text{ V} = 1.4142 \times 230\text{ V} \approx 325.27\text{ V}" /></p>
            <p>(b) RMS current: <InlineMath math="I_{\text{rms}} = \frac{V_{\text{rms}}}{R} = \frac{230\text{ V}}{46\,\Omega} = 5.0\text{ A}" /></p>
            <p>(c) Peak current: <InlineMath math="I_0 = \sqrt{2} \times I_{\text{rms}} = 1.4142 \times 5.0\text{ A} \approx 7.071\text{ A}" /></p>
            <p>(d) Angular frequency: <InlineMath math="\omega = 2\pi f = 2\pi(50) = 100\pi \approx 314.16\text{ rad/s}" /></p>
            <p>Instantaneous current: <InlineMath math="i(t) = 7.07\sin(100\pi t)\text{ A} = 7.07\sin(314.16 t)\text{ A}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="V_0 = 325.3\text{ V}" />, (b) <InlineMath math="I_{\text{rms}} = 5.0\text{ A}" />, (c) <InlineMath math="I_0 = 7.07\text{ A}" />, (d) <InlineMath math="i(t) = 7.07\sin(314.2 t)\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> The heater circuit current swings between <InlineMath math="+7.07\text{ A}" /> and <InlineMath math="-7.07\text{ A}" /> one hundred times per second, but its steady thermal heating power is identical to that produced by a steady direct current of exactly <InlineMath math="5.0\text{ A}" />.
          </p>
        </div>

        {/* Example 1.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 1.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Thermal Joule Dissipation &amp; Energy Transfer</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An electric immersion rod has resistance <InlineMath math="R = 25\,\Omega" /> and operates continuously on an AC supply given by <InlineMath math="v(t) = 200\sin(120\pi t)\text{ V}" /> to heat <InlineMath math="2.0\text{ kg}" /> of water.</p>
            <p><strong>Determine:</strong> (a) The average electrical power dissipated, and (b) the total thermal energy transferred to the water in <InlineMath math="5\text{ minutes}" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Identify Given Quantities:</p>
            <p><InlineMath math="V_0 = 200\text{ V}" />, <InlineMath math="R = 25\,\Omega" />, <InlineMath math="\Delta t = 5\text{ min} = 300\text{ s}" />.</p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Mathematical Formulation:</p>
            <p>RMS Voltage: <InlineMath math="V_{\text{rms}} = \frac{V_0}{\sqrt{2}} = \frac{200}{\sqrt{2}} = 100\sqrt{2}\text{ V} \approx 141.42\text{ V}" /></p>
            <p>Average Power: <InlineMath math="P_{\text{avg}} = \frac{V_{\text{rms}}^2}{R} = \frac{(100\sqrt{2})^2}{25} = \frac{20000}{25} = 800\text{ W}" /></p>
            <p>Alternatively: <InlineMath math="P_{\text{avg}} = \frac{V_0^2}{2R} = \frac{200^2}{2 \times 25} = \frac{40000}{50} = 800\text{ W}" /></p>
            <p>Total Heat Energy: <InlineMath math="Q = P_{\text{avg}} \times \Delta t = 800\text{ W} \times 300\text{ s} = 240,000\text{ J} = 240\text{ kJ}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> Average Power <InlineMath math="P_{\text{avg}} = 800\text{ W}" />; Total Heat Dissipated <InlineMath math="Q = 2.40 \times 10^5\text{ J} = 240\text{ kJ}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Notice that integrating the double-frequency power pulses <InlineMath math="p(t) = 800[1 - \cos(240\pi t)]" /> over <InlineMath math="300\text{ s}" /> yields exactly the product of the average power and elapsed time, because the oscillatory cosine term averages to zero over every complete period.
          </p>
        </div>

        {/* Example 1.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 1.3
            </span>
            <span className="text-xs text-slate-400 font-mono">AC vs. DC Heating Comparison</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> Two identical resistors of resistance <InlineMath math="R = 10\,\Omega" /> are immersed in separate identical calorimeters. Resistor A is connected to a steady DC supply of <InlineMath math="V_{\text{DC}} = 100\text{ V}" />. Resistor B is connected to an AC supply of peak voltage <InlineMath math="V_0 = 100\text{ V}" />.</p>
            <p><strong>Determine:</strong> The ratio of the heat generated in Resistor A to that in Resistor B over the same time interval <InlineMath math="t" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate DC Heating Power for Resistor A:</p>
            <p><InlineMath math="P_A = \frac{V_{\text{DC}}^2}{R} = \frac{100^2}{10} = \frac{10000}{10} = 1000\text{ W}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate AC Heating Power for Resistor B:</p>
            <p>Here <InlineMath math="100\text{ V}" /> is the <em>peak</em> voltage <InlineMath math="V_0" />, not RMS!</p>
            <p><InlineMath math="V_{\text{rms}} = \frac{V_0}{\sqrt{2}} = \frac{100}{\sqrt{2}}\text{ V}" /></p>
            <p><InlineMath math="P_B = \frac{V_{\text{rms}}^2}{R} = \frac{(100/\sqrt{2})^2}{10} = \frac{5000}{10} = 500\text{ W}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Form the Ratio:</p>
            <p><InlineMath math="\frac{H_A}{H_B} = \frac{P_A \times t}{P_B \times t} = \frac{1000\text{ W}}{500\text{ W}} = 2" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> Ratio <InlineMath math="\frac{H_A}{H_B} = 2 : 1" />. Resistor A generates twice as much heat as Resistor B.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> For an AC voltage to produce the exact same heating effect as a <InlineMath math="100\text{ V}" /> DC source, its <em>RMS voltage</em> must equal <InlineMath math="100\text{ V}" />, requiring a peak voltage of <InlineMath math="V_0 = 100\sqrt{2} \approx 141.4\text{ V}" />!
          </p>
        </div>
      </section>

      {/* Section 08: Common Conceptual Traps & Master Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common IISER IAT Traps &amp; Module 01 Master Synthesis</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 1: Assuming a Moving-Coil DC Meter Can Measure AC Current
            </h4>
            <p className="text-xs text-slate-300">
              A standard permanent magnet moving coil (PMMC) galvanometer responds to the <em>arithmetic average</em> of current. Connected to a <InlineMath math="50\text{ Hz}" /> AC supply, the torque alternates <InlineMath math="100" /> times per second. Due to pointer mechanical inertia, the needle cannot track the oscillation and reads exactly <strong>zero</strong>! Measuring AC current requires a <strong>hot-wire ammeter</strong> or an electrodynamometer, whose deflection is proportional to <InlineMath math="I^2" /> (hence measuring <InlineMath math="I_{\text{rms}}" />).
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 2: Confusing Half-Cycle Average with Root-Mean-Square
            </h4>
            <p className="text-xs text-slate-300">
              The average over a positive half-cycle is <InlineMath math="V_{\text{avg}} = \frac{2}{\pi}V_0 \approx 0.637 V_0" />. The RMS value is <InlineMath math="V_{\text{rms}} = \frac{V_0}{\sqrt{2}} \approx 0.707 V_0" />. Notice that <InlineMath math="V_{\text{rms}} > V_{\text{avg}}" /> because squaring gives greater mathematical weight to the larger values near the crest. The form factor is <InlineMath math="\frac{V_{\text{rms}}}{V_{\text{avg}}} = \frac{\pi}{2\sqrt{2}} \approx 1.11" />.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 pt-4">
          <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wide">
            Module 01 Master Synthesis
          </h3>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
            <li>An alternating sinusoidal voltage is defined as <InlineMath math="v(t) = V_0\sin(\omega t)" /> with peak amplitude <InlineMath math="V_0" /> and angular frequency <InlineMath math="\omega = 2\pi f" />.</li>
            <li>In an ideal pure resistor, voltage and current are in phase (<InlineMath math="\Delta\phi = 0^\circ" />) with current amplitude <InlineMath math="I_0 = V_0 / R" />.</li>
            <li>The full-cycle average of sinusoidal current is zero, but continuous heat is generated because heating depends on <InlineMath math="i^2(t)" />.</li>
            <li>The RMS values <InlineMath math="V_{\text{rms}} = V_0/\sqrt{2}" /> and <InlineMath math="I_{\text{rms}} = I_0/\sqrt{2}" /> represent equivalent DC heating metrics.</li>
            <li>Instantaneous power <InlineMath math="p(t) = \frac{V_0 I_0}{2}[1 - \cos(2\omega t)]" /> is strictly non-negative and pulsates at double frequency (<InlineMath math="2f" />), yielding average power <InlineMath math="P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} = I_{\text{rms}}^2 R" />.</li>
          </ul>
        </div>
      </section>
    </article>
  );
};
