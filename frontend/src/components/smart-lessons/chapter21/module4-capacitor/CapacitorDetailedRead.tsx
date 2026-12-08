import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { CapacitorLab } from './CapacitorLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, Activity } from 'lucide-react';

export const CapacitorDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Activity className="w-4 h-4" />
          <span>Module 04 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          AC Voltage Applied to a Capacitor
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          AC Through a Capacitor — Displacement Mechanisms, The 90° Phase Lead Derivation, Capacitive Reactance Inverse Scaling, and Cyclic Electrostatic Energy Exchange.
        </p>
      </div>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Intuition: Conduction Through an Open Gap?</h2>
        </div>
        <p>
          In a direct current (DC) circuit containing a battery and a capacitor, current flows only for a fleeting instant until the capacitor charges to the battery voltage (<InlineMath math="q = CV" />). Once fully charged, the insulating dielectric between the plates acts as an absolute barrier to steady current (<InlineMath math="I_{\text{DC}} = 0" />).
        </p>
        <p>
          When connected to an <strong>alternating current source</strong>, however, the driving voltage reverses direction every half-cycle! During the first quarter-cycle, charge rushes onto the plates to build an electric field. During the second quarter-cycle, as the source voltage declines, charge rushes off the plates and returns to the source. During the next half-cycle, the plates charge and discharge in reverse polarity.
        </p>
        <p>
          Consequently, a continuous alternating current surges back and forth through the external connecting wires! Although no conduction electrons physically leap across the insulating gap, the time-varying electric field constitutes a <strong>Maxwellian displacement current</strong>, allowing continuous AC power flow.
        </p>
      </section>

      {/* Section 02: Governing Equation and Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Complete Mathematical Derivation of Current &amp; 90° Phase Lead</h2>
        </div>
        <p>
          Let a sinusoidal alternating voltage be applied across an ideal capacitor of capacitance <InlineMath math="C" />:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t)" />
        <p>
          At any instant <InlineMath math="t" />, the instantaneous electric charge on the capacitor plates is:
        </p>
        <BlockMath math="q(t) = C v(t) = C V_0 \sin(\omega t)" />
        <p>
          The instantaneous electric current in the circuit is the time derivative of charge (<InlineMath math="i = \frac{dq}{dt}" />):
        </p>
        <BlockMath math="i(t) = \frac{d}{dt}\left[C V_0 \sin(\omega t)\right] = C V_0 \frac{d}{dt}[\sin(\omega t)] = \omega C V_0 \cos(\omega t)" />
        <p>
          We employ the trigonometric identity <InlineMath math="\cos\theta = \sin\left(\theta + \frac{\pi}{2}\right)" />:
        </p>
        <BlockMath math="i(t) = \omega C V_0 \sin\left(\omega t + \frac{\pi}{2}\right) = \left(\frac{V_0}{1/\omega C}\right) \sin\left(\omega t + \frac{\pi}{2}\right)" />
        <p>
          Defining the peak current as <InlineMath math="I_0 = \frac{V_0}{X_C} = \omega C V_0" />, we establish the fundamental law:
        </p>
        <div className="bg-slate-900 border-2 border-cyan-500/40 p-5 rounded-2xl text-center space-y-2">
          <BlockMath math="i(t) = I_0 \sin\left(\omega t + \frac{\pi}{2}\right)" />
          <p className="text-xs text-cyan-300 font-semibold">
            Fundamental Theorem: In an ideal pure capacitor, the alternating current leads the alternating voltage by exactly <InlineMath math="90^\circ" /> (<InlineMath math="\pi/2\text{ rad}" />), or a quarter-period (<InlineMath math="T/4" />).
          </p>
        </div>
        <p className="text-xs text-slate-300">
          <strong>Physical Why:</strong> Current is the <em>rate of change</em> of voltage (<InlineMath math="i \propto \frac{dv}{dt}" />). When voltage crosses zero, its slope <InlineMath math="\frac{dv}{dt}" /> is maximum, creating maximum instantaneous current! Conversely, when voltage reaches its maximum peak, <InlineMath math="\frac{dv}{dt} = 0" />, so current momentarily ceases.
        </p>
      </section>

      {/* Section 03: Capacitive Reactance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Capacitive Reactance (<InlineMath math="X_C" />) and Inverse Frequency Scaling</h2>
        </div>
        <p>
          Comparing <InlineMath math="I_0 = \frac{V_0}{1/\omega C}" /> with Ohm’s law, the effective opposition offered by the capacitor to alternating current is defined as the <strong>capacitive reactance</strong>:
        </p>
        <BlockMath math="X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}" />
        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300 pl-2">
          <li><strong>SI Unit:</strong> The unit of capacitive reactance is the <strong>ohm (<InlineMath math="\Omega" />)</strong> (<InlineMath math="[\text{s}]/[\text{F}] = [\text{s}] / [\text{C}/\text{V}] = [\text{s}\cdot\text{V}]/[\text{A}\cdot\text{s}] = \text{V}/\text{A} = \Omega" />).</li>
          <li><strong>Inverse Frequency Scaling:</strong> <InlineMath math="X_C \propto \frac{1}{f}" />. As frequency increases, the capacitor charges and discharges more times per second, moving more charge per unit time and decreasing its effective opposition!</li>
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-rose-400 text-sm">DC Blocking Property (<InlineMath math="f = 0" />)</h4>
            <p className="text-xs text-slate-300">
              For direct current: <InlineMath math="f = 0 \implies X_C = \frac{1}{0} \to \infty\,\Omega" />. An ideal capacitor presents <strong>infinite resistance to steady DC</strong>, completely blocking direct currents while allowing AC signals to bypass.
            </p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-cyan-400 text-sm">High-Frequency Short Circuit (<InlineMath math="f \to \infty" />)</h4>
            <p className="text-xs text-slate-300">
              At high radio frequencies: <InlineMath math="X_C \to 0\,\Omega" />. The capacitor offers virtually zero impedance, acting as a dynamic bypass path for high-frequency noise.
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Phasor Diagram */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Capacitor Phasor Representation</h2>
        </div>
        <p>
          In a phasor diagram:
        </p>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs sm:text-sm space-y-2">
          <p>
            If the current phasor <InlineMath math="\vec{I}" /> is oriented along the positive horizontal axis, the voltage phasor <InlineMath math="\vec{V}_C" /> points vertically downwards along the negative imaginary axis (<InlineMath math="\theta_v = -90^\circ" />).
          </p>
          <p className="text-cyan-400 font-mono">
            <InlineMath math="\vec{V}_C = I X_C \angle -90^\circ = -j X_C \vec{I} = \frac{\vec{I}}{j\omega C}" />
          </p>
          <p className="text-slate-400 text-xs">
            The factor of <InlineMath math="-j" /> indicates that voltage lags current by 90° in rotation.
          </p>
        </div>
      </section>

      {/* Section 05: Energy Storage and Zero Average Power */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Electric Field Energy &amp; Proof of Zero Average Power</h2>
        </div>
        <p>
          The instantaneous power absorbed by the capacitor from the AC supply is:
        </p>
        <BlockMath math="p(t) = v(t) i(t) = \left[V_0\sin(\omega t)\right]\left[I_0\cos(\omega t)\right] = \frac{V_0 I_0}{2} \sin(2\omega t)" />
        <p>
          The instantaneous power is a sinusoidal oscillation at double frequency (<InlineMath math="2f" />) centered at zero. Integrating over any full cycle gives:
        </p>
        <BlockMath math="P_{\text{avg}} = \frac{1}{T}\int_0^T p(t)\,dt = \frac{V_0 I_0}{2T} \int_0^T \sin(2\omega t)\,dt = 0" />
        
        <div className="bg-slate-900 border border-cyan-500/40 p-4 rounded-xl text-xs sm:text-sm text-slate-200 space-y-2">
          <h4 className="font-bold text-cyan-400 font-heading">Energy Flow Mechanism</h4>
          <p>
            • When <InlineMath math="v(t)" /> rises from <InlineMath math="0 \to V_0" />, <InlineMath math="p(t) > 0" />: source pumps energy into the capacitor's electric field until it stores <InlineMath math="U_{E,\max} = \frac{1}{2}CV_0^2" />.
          </p>
          <p>
            • When <InlineMath math="v(t)" /> falls from <InlineMath math="V_0 \to 0" />, <InlineMath math="p(t) < 0" />: capacitor discharges and pushes 100% of this energy back into the source.
          </p>
          <p className="text-cyan-300 font-semibold pt-1">
            Like an ideal inductor, an ideal capacitor has zero real power dissipation (<InlineMath math="P_{\text{avg}} = 0" />) and carries purely wattless current!
          </p>
        </div>
      </section>

      {/* Section 06: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Physics Laboratory: Capacitor Reactance &amp; Phase</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Adjust capacitance <InlineMath math="C" /> and frequency <InlineMath math="f" />. Observe how increasing frequency lowers reactance <InlineMath math="X_C" /> and amplifies current, and verify that the current waveform leads voltage by a quarter cycle.
        </p>
        <CapacitorLab />
      </section>

      {/* Section 07: Three Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Instructional Solved Teaching Examples</h2>
        </div>

        {/* Example 4.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 4.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Reactance &amp; Current of Household Capacitor</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A <InlineMath math="15.0\,\mu\text{F}" /> capacitor is connected across a <InlineMath math="220\text{ V}, 50\text{ Hz}" /> AC power supply.</p>
            <p><strong>Determine:</strong> (a) The capacitive reactance <InlineMath math="X_C" />, (b) the RMS current <InlineMath math="I_{\text{rms}}" />, and (c) the peak current <InlineMath math="I_0" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Capacitive Reactance:</p>
            <p><InlineMath math="C = 15.0 \times 10^{-6}\text{ F}" />, <InlineMath math="f = 50\text{ Hz}" />, <InlineMath math="V_{\text{rms}} = 220\text{ V}" />.</p>
            <p><InlineMath math="X_C = \frac{1}{2\pi f C} = \frac{1}{2\pi (50)(15 \times 10^{-6})} = \frac{1}{100\pi \times 15 \times 10^{-6}} = \frac{10^4}{15\pi} = \frac{10000}{47.1239} \approx 212.21\,\Omega" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate RMS Current:</p>
            <p><InlineMath math="I_{\text{rms}} = \frac{V_{\text{rms}}}{X_C} = \frac{220\text{ V}}{212.21\,\Omega} \approx 1.0367\text{ A}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Calculate Peak Current:</p>
            <p><InlineMath math="I_0 = \sqrt{2} \times I_{\text{rms}} = 1.4142 \times 1.0367\text{ A} \approx 1.466\text{ A}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="X_C = 212.2\,\Omega" />, (b) <InlineMath math="I_{\text{rms}} = 1.04\text{ A}" />, (c) <InlineMath math="I_0 = 1.47\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Even though the capacitor plates are separated by an insulator, a substantial RMS current of over <InlineMath math="1\text{ Ampere}" /> flows in the connecting circuit wires due to rapid cyclic displacement current!
          </p>
        </div>

        {/* Example 4.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 4.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Frequency Doubling &amp; Scaling Dynamics</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An AC source of constant voltage amplitude is connected across a pure capacitor. If the operating frequency of the source is doubled from <InlineMath math="f_1" /> to <InlineMath math="2f_1" />, determine the factor by which: (a) capacitive reactance <InlineMath math="X_C" />, (b) current amplitude <InlineMath math="I_0" />, and (c) peak stored energy <InlineMath math="U_{E,\max}" /> change.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Reactance Scaling:</p>
            <p><InlineMath math="X_C = \frac{1}{2\pi f C} \implies X_{C2} = \frac{1}{2\pi (2f_1) C} = \frac{1}{2} X_{C1}" /></p>
            <p>Capacitive reactance is <strong>halved</strong> (factor of <InlineMath math="1/2" />).</p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Current Amplitude Scaling:</p>
            <p><InlineMath math="I_0 = \frac{V_0}{X_C} = V_0 \times (2\pi f C) \implies I_{02} = 2 I_{01}" /></p>
            <p>Current amplitude is <strong>doubled</strong> (factor of 2).</p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Maximum Stored Electric Energy:</p>
            <p><InlineMath math="U_{E,\max} = \frac{1}{2} C V_0^2" />. Because <InlineMath math="V_0" /> and <InlineMath math="C" /> are constant, <InlineMath math="U_{E,\max}" /> is <strong>independent of frequency</strong> (factor of 1).</p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) Reactance is halved (<InlineMath math="\times 0.5" />), (b) Current is doubled (<InlineMath math="\times 2" />), (c) Peak stored energy is unchanged (<InlineMath math="\times 1" />).
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> While peak energy in the capacitor remains constant, that energy is transferred back and forth twice as frequently per second, doubling the rate of reactive power exchange.
          </p>
        </div>

        {/* Example 4.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 4.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Instantaneous Current at Peak Voltage Paradox</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A <InlineMath math="10\,\mu\text{F}" /> capacitor is connected to <InlineMath math="v(t) = 100\sin(500 t)\text{ V}" />.</p>
            <p><strong>Determine:</strong> (a) The peak stored electric energy, (b) the instantaneous current when voltage reaches its positive peak <InlineMath math="V_0" />, and (c) the instantaneous current when voltage is zero.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Peak Stored Energy:</p>
            <p><InlineMath math="U_{E,\max} = \frac{1}{2} C V_0^2 = \frac{1}{2} (10 \times 10^{-6}\text{ F}) (100\text{ V})^2 = 0.5 \times 10^{-5} \times 10^4 = 0.05\text{ J} = 50\text{ mJ}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Determine Current at Peak Voltage:</p>
            <p>When <InlineMath math="v(t) = V_0" /> (<InlineMath math="500 t = \pi/2" />), <InlineMath math="\frac{dv}{dt} = 0" />.</p>
            <p><InlineMath math="i(t) = C\frac{dv}{dt} = 0.00\text{ A}" />.</p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Determine Current when Voltage is Zero:</p>
            <p>When <InlineMath math="v(t) = 0" /> (<InlineMath math="500 t = 0" />), the slope is maximum: <InlineMath math="\frac{dv}{dt} = \omega V_0" />.</p>
            <p><InlineMath math="i(0) = \omega C V_0 = 500 \times (10 \times 10^{-6}) \times 100 = 0.50\text{ A}" />.</p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="U_{E,\max} = 50\text{ mJ}" />, (b) At peak voltage, <InlineMath math="i = 0\text{ A}" />, (c) At zero voltage, <InlineMath math="i = I_0 = 0.50\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> This clearly illustrates the 90° phase lead: maximum current flows into the capacitor when it is completely uncharged (<InlineMath math="v=0" />). When fully charged (<InlineMath math="v=V_0" />), the opposing electric field arrests further charge flow, dropping the instantaneous current to zero.
          </p>
        </div>
      </section>

      {/* Section 08: Common Conceptual Traps & Master Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common IISER IAT Traps &amp; Module 04 Master Synthesis</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 1: Believing Charges Physically Traverse the Dielectric
            </h4>
            <p className="text-xs text-slate-300">
              Students mistakenly think that because AC flows through the circuit, electrons must be crossing through the insulating gap. In reality, charges only accumulate on and leave the metallic plates. The current in the dielectric is strictly <strong>displacement current</strong> (<InlineMath math="I_D = \varepsilon_0 \frac{d\Phi_E}{dt}" />), matching the conduction current in the leads.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 2: Forgetting the Reciprocal in Capacitive Reactance
            </h4>
            <p className="text-xs text-slate-300">
              While <InlineMath math="X_L = \omega L" /> increases with frequency, <InlineMath math="X_C = \frac{1}{\omega C}" /> decreases with frequency. Doubling frequency cuts <InlineMath math="X_C" /> in half and <strong>doubles</strong> the current.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 pt-4">
          <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wide">
            Module 04 Master Synthesis
          </h3>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
            <li>A capacitor in an AC circuit continuously charges and discharges via displacement current across the plates.</li>
            <li>In an ideal pure capacitor, alternating current leads applied voltage by a quarter-period (<InlineMath math="90^\circ" /> or <InlineMath math="\pi/2\text{ rad}" />).</li>
            <li>Capacitive reactance <InlineMath math="X_C = \frac{1}{2\pi f C}" /> is measured in ohms and decreases inversely with frequency.</li>
            <li>A capacitor acts as an open circuit (<InlineMath math="X_C \to \infty" />) to DC and as a low-impedance path to high-frequency AC.</li>
            <li>The average real power dissipated in an ideal capacitor over any full cycle is identically zero (<InlineMath math="P_{\text{avg}} = 0" />).</li>
          </ul>
        </div>
      </section>
    </article>
  );
};
