import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { SeriesLcrLab } from './SeriesLcrLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, Activity, Radio } from 'lucide-react';

export const SeriesLcrDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Radio className="w-4 h-4" />
          <span>Module 05 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Series LCR Circuit &amp; Electrical Resonance
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Series LCR Circuit — Phasor Vector Derivation of Total Impedance, Phase Angle Regimes, Electrical Resonance Condition, Voltage Magnification, Quality Factor Q, and Radio Frequency Tuning.
        </p>
      </div>

      {/* Section 01: Physical Configuration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Configuration: The Universal Series Resonator</h2>
        </div>
        <p>
          In a series LCR circuit, a pure resistor (<InlineMath math="R" />), an inductor (<InlineMath math="L" />), and a capacitor (<InlineMath math="C" />) are connected in series across a common sinusoidal AC voltage source:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t)" />
        <p>
          Because all three elements form a single contiguous closed loop with no branch junctions, <strong>the exact same instantaneous current <InlineMath math="i(t)" /> flows simultaneously through R, L, and C</strong> at every instant of time:
        </p>
        <BlockMath math="i(t) = I_0 \sin(\omega t - \phi)" />
        <p>
          where <InlineMath math="\phi" /> is the overall phase angle by which the applied source voltage leads the common circuit current.
        </p>
      </section>

      {/* Section 02: Voltage and Phase Relationships */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Element Voltages &amp; Non-Arithmetic Phasor Addition</h2>
        </div>
        <p>
          Using our derivations from Modules 01, 03, and 04, the peak voltages across the three components are:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono pt-1">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-cyan-400 font-bold block">1. Resistor Voltage (<InlineMath math="V_R" />)</span>
            <InlineMath math="V_R = I_0 R" />
            <p className="text-slate-400 text-[11px]">Strictly in phase with current <InlineMath math="\vec{I}" />.</p>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold block">2. Inductor Voltage (<InlineMath math="V_L" />)</span>
            <InlineMath math="V_L = I_0 X_L = I_0 (\omega L)" />
            <p className="text-slate-400 text-[11px]">Leads current <InlineMath math="\vec{I}" /> by <InlineMath math="+90^\circ" />.</p>
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-purple-400 font-bold block">3. Capacitor Voltage (<InlineMath math="V_C" />)</span>
            <InlineMath math="V_C = I_0 X_C = I_0 \left(\frac{1}{\omega C}\right)" />
            <p className="text-slate-400 text-[11px]">Lags current <InlineMath math="\vec{I}" /> by <InlineMath math="-90^\circ" />.</p>
          </div>
        </div>
        <p className="pt-2">
          By Kirchhoff’s loop rule, the instantaneous algebraic sum of the three voltages equals the source voltage:
        </p>
        <BlockMath math="v(t) = v_R(t) + v_L(t) + v_C(t)" />
        <p className="text-xs text-rose-300 bg-slate-900 border border-rose-500/30 p-3 rounded-xl">
          <strong>Fundamental Warning:</strong> Because <InlineMath math="v_R(t), v_L(t)," /> and <InlineMath math="v_C(t)" /> peak at completely different times, their amplitudes <strong>CANNOT</strong> be added arithmetically (<InlineMath math="V_0 \ne V_R + V_L + V_C" />)! They must be combined geometrically using phasor vector addition: <InlineMath math="\vec{V} = \vec{V}_R + \vec{V}_L + \vec{V}_C" />.
        </p>
      </section>

      {/* Section 03: Impedance Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Complete Phasor Derivation of Circuit Impedance (<InlineMath math="Z" />)</h2>
        </div>
        <p>
          Let the current phasor <InlineMath math="\vec{I}" /> lie along the horizontal axis:
        </p>
        <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-300 pl-2">
          <li><InlineMath math="\vec{V}_R" /> points horizontally along <InlineMath math="\vec{I}" /> with magnitude <InlineMath math="I_0 R" />.</li>
          <li><InlineMath math="\vec{V}_L" /> points vertically upwards along <InlineMath math="+y" /> with magnitude <InlineMath math="I_0 X_L" />.</li>
          <li><InlineMath math="\vec{V}_C" /> points vertically downwards along <InlineMath math="-y" /> with magnitude <InlineMath math="I_0 X_C" />.</li>
        </ol>
        <p>
          Because <InlineMath math="\vec{V}_L" /> and <InlineMath math="\vec{V}_C" /> are collinear and diametrically opposed in phase (<InlineMath math="180^\circ" /> opposite), their net vertical resultant is:
        </p>
        <BlockMath math="\vec{V}_{\text{react}} = \vec{V}_L + \vec{V}_C \implies V_{\text{react}} = V_L - V_C = I_0(X_L - X_C)" />
        <p>
          Applying the Pythagorean theorem to the right-angled triangle formed by base <InlineMath math="V_R" /> and perpendicular <InlineMath math="(V_L - V_C)" />:
        </p>
        <BlockMath math="V_0^2 = V_R^2 + (V_L - V_C)^2 = (I_0 R)^2 + [I_0(X_L - X_C)]^2 = I_0^2 \left[ R^2 + (X_L - X_C)^2 \right]" />
        <p>
          Taking the square root and solving for peak current:
        </p>
        <BlockMath math="I_0 = \frac{V_0}{\sqrt{R^2 + (X_L - X_C)^2}}" />
        <p>
          We define the denominator as the <strong>total circuit impedance (<InlineMath math="Z" />)</strong>:
        </p>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-5 rounded-2xl text-center space-y-2">
          <BlockMath math="Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}" />
          <p className="text-xs text-amber-300 font-semibold">
            Impedance <InlineMath math="Z" /> (in ohms, <InlineMath math="\Omega" />) represents the combined effective opposition of resistive dissipation and reactive field storage to sinusoidal current.
          </p>
        </div>
        <p>
          Dividing both sides by <InlineMath math="\sqrt{2}" />, the exact same relation holds for RMS quantities:
        </p>
        <BlockMath math="I_{\text{rms}} = \frac{V_{\text{rms}}}{Z}" />
      </section>

      {/* Section 04: Phase Difference and Regimes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Phase Angle and Three Operating Regimes</h2>
        </div>
        <p>
          From the right-angled impedance triangle, the phase angle <InlineMath math="\phi" /> by which the supply voltage leads the circuit current is:
        </p>
        <BlockMath math="\tan\phi = \frac{V_L - V_C}{V_R} = \frac{X_L - X_C}{R} = \frac{\omega L - \frac{1}{\omega C}}{R}" />
        <p>
          This yields three distinct physical regimes depending on the source frequency:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/40 space-y-2">
            <h4 className="font-bold text-amber-400 text-sm font-heading">
              1. Inductive (<InlineMath math="X_L > X_C" />)
            </h4>
            <p className="text-xs text-slate-300">
              Occurs at high frequencies (<InlineMath math="\omega > \omega_0" />). <InlineMath math="\tan\phi > 0 \implies \phi > 0" />. <strong>Supply voltage leads current.</strong> The circuit behaves predominantly like an inductor in series with a resistor.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-cyan-500/40 space-y-2">
            <h4 className="font-bold text-cyan-400 text-sm font-heading">
              2. Capacitive (<InlineMath math="X_C > X_L" />)
            </h4>
            <p className="text-xs text-slate-300">
              Occurs at low frequencies (<InlineMath math="\omega < \omega_0" />). <InlineMath math="\tan\phi < 0 \implies \phi < 0" />. <strong>Current leads supply voltage.</strong> The circuit behaves like a capacitor in series with a resistor.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 space-y-2">
            <h4 className="font-bold text-emerald-400 text-sm font-heading">
              3. Resonant (<InlineMath math="X_L = X_C" />)
            </h4>
            <p className="text-xs text-slate-300">
              Occurs at the resonant frequency (<InlineMath math="\omega = \omega_0" />). <InlineMath math="\tan\phi = 0 \implies \phi = 0^\circ" />. <strong>Voltage and current are in phase.</strong> Reactive voltages cancel completely (<InlineMath math="\vec{V}_L + \vec{V}_C = 0" />), leaving <InlineMath math="Z = R" />!
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Electrical Resonance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Radio className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Electrical Resonance &amp; Reactive Voltage Magnification</h2>
        </div>
        <p>
          Resonance occurs when the natural frequency of the electrical circuit matches the driving frequency of the AC source, equating the inductive and capacitive reactances:
        </p>
        <BlockMath math="X_L = X_C \implies \omega_0 L = \frac{1}{\omega_0 C} \implies \omega_0^2 = \frac{1}{LC}" />
        <div className="bg-slate-900 border-2 border-emerald-500/40 p-5 rounded-2xl text-center space-y-2">
          <BlockMath math="\omega_0 = \frac{1}{\sqrt{LC}} \quad \text{(rad/s)}, \qquad f_0 = \frac{\omega_0}{2\pi} = \frac{1}{2\pi\sqrt{LC}} \quad \text{(Hz)}" />
          <p className="text-xs text-emerald-300 font-semibold">
            The Natural Resonant Frequency of a Series LCR Circuit.
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Four Defining Characteristics of Series Resonance:
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-300 pl-2">
          <li><strong>Minimum Impedance:</strong> Because the reactive term vanishes (<InlineMath math="X_L - X_C = 0" />), the impedance reaches its absolute minimum: <InlineMath math="Z_{\min} = R" />.</li>
          <li><strong>Maximum Current:</strong> At resonance, current amplitude is limited solely by the resistance: <InlineMath math="I_{\max} = \frac{V_{\text{rms}}}{R}" />.</li>
          <li><strong>Unity Power Factor:</strong> <InlineMath math="\cos\phi = \frac{R}{Z} = \frac{R}{R} = 1.0" />. All supplied power is real active power.</li>
          <li>
            <strong>Voltage Magnification Paradox (<InlineMath math="V_L = V_C \gg V" />):</strong> Although <InlineMath math="\vec{V}_L" /> and <InlineMath math="\vec{V}_C" /> cancel in vector sum, individual voltages across L and C can be tens of times larger than the source voltage!
            <BlockMath math="V_{L,\text{res}} = V_{C,\text{res}} = I_{\max} X_{L0} = \left(\frac{V}{R}\right) (\omega_0 L) = Q \times V" />
          </li>
        </ol>
      </section>

      {/* Section 06: Quality Factor and Bandwidth */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Quality Factor (<InlineMath math="Q" />) and Frequency Selectivity</h2>
        </div>
        <p>
          The <strong>Quality Factor (Q-factor)</strong> of a series resonant circuit measures the sharpness of its resonance peak and its voltage magnification ratio:
        </p>
        <BlockMath math="Q = \frac{\text{Voltage across L or C at resonance}}{\text{Total Applied Source Voltage}} = \frac{\omega_0 L}{R} = \frac{1}{\omega_0 C R} = \frac{1}{R}\sqrt{\frac{L}{C}}" />
        
        <h3 className="text-base font-bold text-white font-heading pt-2">
          Bandwidth (<InlineMath math="\Delta\omega" /> or <InlineMath math="\Delta f" />)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          The <strong>half-power frequencies</strong> (<InlineMath math="\omega_1" /> and <InlineMath math="\omega_2" />) are the frequencies on either side of resonance where current drops to <InlineMath math="I_{\max}/\sqrt{2} \approx 0.707 I_{\max}" /> (where power drops to <InlineMath math="P_{\max}/2" />).
        </p>
        <BlockMath math="\Delta\omega = \omega_2 - \omega_1 = \frac{R}{L} \implies \Delta f = \frac{R}{2\pi L}" />
        <p className="text-xs text-slate-300">
          This yields the master selectivity relation:
        </p>
        <BlockMath math="Q = \frac{\omega_0}{\Delta\omega} = \frac{f_0}{\Delta f}" />
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-xs space-y-1">
          <p>• <strong>High Q (Low R):</strong> Sharp, narrow peak with high frequency selectivity. Used in radio receiver tuners to isolate a single desired broadcast frequency without interference from adjacent channels.</p>
          <p>• <strong>Low Q (High R):</strong> Broad, shallow peak with large bandwidth. Poor frequency discrimination.</p>
        </div>
      </section>

      {/* Section 07: Radio Receiver Tuning */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Radio className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Real-World Application: The Radio Receiver Tuner</h2>
        </div>
        <p>
          A wireless antenna intercepts electromagnetic signals from dozens of broadcasting stations simultaneously, inducing tiny microvolt signals across the input terminals at different carrier frequencies (<InlineMath math="f_1, f_2, f_3, \dots" />).
        </p>
        <p>
          To listen to a specific station (e.g., <InlineMath math="98.3\text{ MHz}" /> FM), the user turns the tuning dial, which adjusts a <strong>variable ganged capacitor</strong> (<InlineMath math="C" />) in an internal series LCR circuit. When <InlineMath math="f_0 = \frac{1}{2\pi\sqrt{LC}}" /> matches <InlineMath math="98.3\text{ MHz}" />, impedance for that specific frequency drops to <InlineMath math="R" />, producing a massive resonant current surge. All other frequencies encounter enormous off-resonance impedance and are discarded!
        </p>
      </section>

      {/* Section 08: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Interactive Physics Laboratory: Series LCR Circuit Analyzer</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Experiment with the circuit parameters below. Click "Auto-Tune to Resonance" to observe <InlineMath math="X_L = X_C" />, watch the reactive voltages <InlineMath math="V_L" /> and <InlineMath math="V_C" /> surge, and inspect the impedance triangle collapsing into a pure horizontal resistor line!
        </p>
        <SeriesLcrLab />
      </section>

      {/* Section 09: Three Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 09 — Instructional Solved Teaching Examples</h2>
        </div>

        {/* Example 5.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 5.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Series LCR Complete Circuit Analysis</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A series circuit has <InlineMath math="R = 40\,\Omega" />, <InlineMath math="L = 0.10\text{ H}" />, and <InlineMath math="C = 50\,\mu\text{F}" /> connected across a <InlineMath math="200\text{ V}, 50\text{ Hz}" /> AC mains supply.</p>
            <p><strong>Determine:</strong> (a) Inductive reactance <InlineMath math="X_L" />, (b) capacitive reactance <InlineMath math="X_C" />, (c) total impedance <InlineMath math="Z" />, (d) RMS current <InlineMath math="I_{\text{rms}}" />, and (e) the phase angle <InlineMath math="\phi" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Reactances at 50 Hz:</p>
            <p><InlineMath math="\omega = 2\pi(50) = 100\pi \approx 314.16\text{ rad/s}" /></p>
            <p>(a) <InlineMath math="X_L = \omega L = 314.16 \times 0.10 = 31.42\,\Omega" /></p>
            <p>(b) <InlineMath math="X_C = \frac{1}{\omega C} = \frac{1}{314.16 \times 50 \times 10^{-6}} = \frac{10^6}{15708} \approx 63.66\,\Omega" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate Net Reactance and Impedance:</p>
            <p>Net reactance: <InlineMath math="X_L - X_C = 31.42 - 63.66 = -32.24\,\Omega" /> (Capacitive dominant!)</p>
            <p>(c) <InlineMath math="Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{40^2 + (-32.24)^2} = \sqrt{1600 + 1039.4} = \sqrt{2639.4} \approx 51.37\,\Omega" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Calculate RMS Current &amp; Phase Angle:</p>
            <p>(d) <InlineMath math="I_{\text{rms}} = \frac{V_{\text{rms}}}{Z} = \frac{200\text{ V}}{51.37\,\Omega} \approx 3.893\text{ A}" /></p>
            <p>(e) <InlineMath math="\tan\phi = \frac{X_L - X_C}{R} = \frac{-32.24}{40} = -0.806" /></p>
            <p><InlineMath math="\phi = \arctan(-0.806) \approx -38.87^\circ \approx -0.678\text{ rad}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="X_L = 31.4\,\Omega" />, (b) <InlineMath math="X_C = 63.7\,\Omega" />, (c) <InlineMath math="Z = 51.4\,\Omega" />, (d) <InlineMath math="I_{\text{rms}} = 3.89\text{ A}" />, (e) <InlineMath math="\phi = -38.9^\circ" /> (<strong>Current leads voltage by 38.9°</strong>).
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Because <InlineMath math="X_C > X_L" />, the circuit is capacitive-dominant at <InlineMath math="50\text{ Hz}" />. If the frequency were raised to resonance (<InlineMath math="\approx 71.2\text{ Hz}" />), <InlineMath math="X_L" /> would increase and <InlineMath math="X_C" /> would decrease until they equalize.
          </p>
        </div>

        {/* Example 5.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 5.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Resonance &amp; Voltage Magnification Paradox</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A series circuit contains <InlineMath math="R = 10\,\Omega" />, <InlineMath math="L = 0.50\text{ H}" />, and <InlineMath math="C = 8.0\,\mu\text{F}" /> connected to an adjustable-frequency AC generator of constant RMS voltage <InlineMath math="V_{\text{rms}} = 200\text{ V}" />.</p>
            <p><strong>Determine:</strong> (a) The resonant frequency <InlineMath math="f_0" />, (b) the maximum RMS current at resonance, (c) the Q-factor, and (d) the RMS voltage across the capacitor <InlineMath math="V_C" /> at resonance.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Resonant Angular and Cyclic Frequency:</p>
            <p><InlineMath math="\omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0.50 \times 8.0 \times 10^{-6}}} = \frac{1}{\sqrt{4.0 \times 10^{-6}}} = \frac{1}{2.0 \times 10^{-3}} = 500\text{ rad/s}" /></p>
            <p><InlineMath math="f_0 = \frac{\omega_0}{2\pi} = \frac{500}{2\pi} \approx 79.58\text{ Hz}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Current at Resonance:</p>
            <p>At resonance, <InlineMath math="Z = R = 10\,\Omega" />.</p>
            <p><InlineMath math="I_{\max} = \frac{V_{\text{rms}}}{R} = \frac{200\text{ V}}{10\,\Omega} = 20.0\text{ A}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Q-Factor and Voltage Magnification:</p>
            <p><InlineMath math="Q = \frac{\omega_0 L}{R} = \frac{500 \times 0.50}{10} = \frac{250}{10} = 25.0" /></p>
            <p>Reactance at resonance: <InlineMath math="X_{C0} = \frac{1}{\omega_0 C} = \frac{1}{500 \times 8 \times 10^{-6}} = \frac{10^6}{4000} = 250\,\Omega" /></p>
            <p><InlineMath math="V_C = I_{\max} X_{C0} = 20.0\text{ A} \times 250\,\Omega = 5000\text{ V} = 5.0\text{ kV}" /></p>
            <p>Verification via Q-factor: <InlineMath math="V_C = Q \times V_{\text{rms}} = 25 \times 200\text{ V} = 5000\text{ V}" />! (Matches identically)</p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="f_0 = 79.6\text{ Hz}" />, (b) <InlineMath math="I_{\max} = 20.0\text{ A}" />, (c) <InlineMath math="Q = 25.0" />, (d) <InlineMath math="V_C = 5000\text{ V} = 5.0\text{ kV}" />!
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> The voltage across the capacitor is <strong className="text-rose-400">25 times larger</strong> than the source voltage (<InlineMath math="5000\text{ V}" /> vs <InlineMath math="200\text{ V}" />)! A capacitor rated for only 250 V would instantly suffer dielectric breakdown and explode at resonance.
          </p>
        </div>

        {/* Example 5.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 5.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Radio Tuning Circuit Design</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A radio receiver tuner must resonate at <InlineMath math="f_0 = 1.0\text{ MHz} = 10^6\text{ Hz}" /> using an inductor of <InlineMath math="L = 200\,\mu\text{H} = 2.0 \times 10^{-4}\text{ H}" /> with coil resistance <InlineMath math="R = 12.5\,\Omega" />.</p>
            <p><strong>Determine:</strong> (a) The required tuning capacitance <InlineMath math="C" />, (b) the bandwidth <InlineMath math="\Delta f" />, and (c) the Q-factor.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Required Capacitance:</p>
            <p><InlineMath math="\omega_0 = 2\pi f_0 = 2\pi \times 10^6\text{ rad/s} \approx 6.283 \times 10^6\text{ rad/s}" /></p>
            <p><InlineMath math="\omega_0^2 = \frac{1}{LC} \implies C = \frac{1}{\omega_0^2 L} = \frac{1}{(2\pi \times 10^6)^2 (2.0 \times 10^{-4})}" /></p>
            <p><InlineMath math="C = \frac{1}{4\pi^2 \times 10^{12} \times 2 \times 10^{-4}} = \frac{1}{8\pi^2 \times 10^8} = \frac{10^{-8}}{8 \times 9.8696} \approx 1.267 \times 10^{-10}\text{ F} = 126.7\text{ pF}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate Bandwidth:</p>
            <p><InlineMath math="\Delta f = \frac{R}{2\pi L} = \frac{12.5}{2\pi \times (2.0 \times 10^{-4})} = \frac{12.5}{4\pi \times 10^{-4}} = \frac{125000}{4\pi} \approx 9947\text{ Hz} \approx 9.95\text{ kHz}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Calculate Quality Factor:</p>
            <p><InlineMath math="Q = \frac{f_0}{\Delta f} = \frac{1.0 \times 10^6\text{ Hz}}{9947\text{ Hz}} \approx 100.5" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) Capacitance <InlineMath math="C = 126.7\text{ pF}" />, (b) Bandwidth <InlineMath math="\Delta f = 9.95\text{ kHz}" /> (<InlineMath math="\approx 10\text{ kHz}" />), (c) <InlineMath math="Q \approx 100.5" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> In commercial AM radio, each broadcast channel occupies a <InlineMath math="10\text{ kHz}" /> audio spectrum. A bandwidth of <InlineMath math="\approx 10\text{ kHz}" /> with <InlineMath math="Q \approx 100" /> is optimal: it accepts the full audio bandwidth while cleanly rejecting adjacent stations <InlineMath math="10\text{ kHz}" /> away!
          </p>
        </div>
      </section>

      {/* Section 10: Common Conceptual Traps & Master Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 10 — Common IISER IAT Traps &amp; Module 05 Master Synthesis</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 1: Believing Impedance at Resonance is Zero (<InlineMath math="Z = 0" />)
            </h4>
            <p className="text-xs text-slate-300">
              Students frequently state that because <InlineMath math="X_L - X_C = 0" />, the total impedance is zero and current is infinite. In any physical series circuit, the resistor <InlineMath math="R" /> is always present (<InlineMath math="Z = \sqrt{R^2 + 0} = R" />). Current is strictly bounded by <InlineMath math="I = V/R" />.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 2: Arithmetic Addition of Voltmeter Readings
            </h4>
            <p className="text-xs text-slate-300">
              If an AC voltmeter reads <InlineMath math="V_R = 30\text{ V}, V_L = 80\text{ V}, V_C = 40\text{ V}" />, the source voltmeter does NOT read <InlineMath math="30 + 80 + 40 = 150\text{ V}" />! It reads:
              <BlockMath math="V = \sqrt{V_R^2 + (V_L - V_C)^2} = \sqrt{30^2 + (80 - 40)^2} = \sqrt{30^2 + 40^2} = 50\text{ V}" />
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 pt-4">
          <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wide">
            Module 05 Master Synthesis
          </h3>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
            <li>In a series LCR circuit, total impedance is <InlineMath math="Z = \sqrt{R^2 + (X_L - X_C)^2}" /> and phase angle satisfies <InlineMath math="\tan\phi = \frac{X_L - X_C}{R}" />.</li>
            <li>Resonance occurs at <InlineMath math="\omega_0 = 1/\sqrt{LC}" />, where <InlineMath math="X_L = X_C" />, minimizing impedance to <InlineMath math="Z = R" /> and maximizing current to <InlineMath math="I_{\max} = V/R" />.</li>
            <li>At resonance, the source voltage and current are in phase (<InlineMath math="\phi = 0" />, <InlineMath math="\cos\phi = 1" />).</li>
            <li>The Q-factor <InlineMath math="Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}} = \frac{f_0}{\Delta f}" /> quantifies voltage magnification across reactive elements (<InlineMath math="V_L = V_C = Q V" />) and frequency selectivity.</li>
            <li>Series LCR circuits form the basis of RF tuner circuits in radios, wireless transceivers, and resonant power supplies.</li>
          </ul>
        </div>
      </section>
    </article>
  );
};
