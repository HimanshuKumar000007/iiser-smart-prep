import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { InductorLab } from './InductorLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, Activity } from 'lucide-react';

export const InductorDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Zap className="w-4 h-4" />
          <span>Module 03 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          AC Voltage Applied to an Inductor
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          AC Through an Inductor — Self-Inductive Opposition, The 90° Phase Lag Derivation, Inductive Reactance Frequency Scaling, and Zero Average Real Power Dissipation.
        </p>
      </div>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Intuition: Electromagnetic Inertia</h2>
        </div>
        <p>
          An inductor is essentially a tightly wound coil of wire possessing self-inductance <InlineMath math="L" />. When an alternating current flows through it, the magnetic flux linking the turns changes continuously. In accordance with Faraday’s law and Lenz’s law, this changing flux induces a counter electromotive force (self-induced back-EMF):
        </p>
        <BlockMath math="e_{\text{back}} = -L\frac{di}{dt}" />
        <p>
          This back-EMF dynamically opposes any change in the current. If the current attempts to rise, the back-EMF pushes in the opposite direction to stifle the growth; when the current starts falling, the back-EMF reverses direction to sustain the current.
        </p>
        <p>
          Consequently, an inductor acts as an <strong>electromagnetic flywheel</strong>: current cannot change instantaneously. Because current is continuously restrained by the self-induced back-EMF, <strong>the current peak is delayed in time relative to the driving voltage</strong>.
        </p>
      </section>

      {/* Section 02: Governing Equation and Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Complete Mathematical Derivation of Current &amp; 90° Phase Lag</h2>
        </div>
        <p>
          Consider an ideal inductor with negligible internal resistance (<InlineMath math="R = 0" />) connected across an AC voltage source:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t)" />
        <p>
          Applying Kirchhoff’s loop rule around the circuit:
        </p>
        <BlockMath math="v(t) - L\frac{di}{dt} = 0 \implies L\frac{di}{dt} = V_0 \sin(\omega t)" />
        <p>
          Rearranging to isolate the differential of current <InlineMath math="di" />:
        </p>
        <BlockMath math="di = \frac{V_0}{L} \sin(\omega t)\,dt" />
        <p>
          Integrating both sides with respect to time to find the steady-state alternating current:
        </p>
        <BlockMath math="i(t) = \frac{V_0}{L} \int \sin(\omega t)\,dt = -\frac{V_0}{\omega L} \cos(\omega t) + \text{constant}" />
        <p>
          The integration constant represents a time-independent DC offset. Because the driving voltage is purely sinusoidal with zero DC bias, the steady-state current must symmetrically oscillate about zero, so the constant is identically zero:
        </p>
        <BlockMath math="i(t) = -\frac{V_0}{\omega L} \cos(\omega t)" />
        <p>
          To compare this directly with the driving voltage <InlineMath math="v(t) = V_0\sin(\omega t)" />, we employ the trigonometric identity <InlineMath math="-\cos\theta = \sin\left(\theta - \frac{\pi}{2}\right)" />:
        </p>
        <div className="bg-slate-900 border-2 border-amber-500/40 p-5 rounded-2xl text-center space-y-2">
          <BlockMath math="i(t) = I_0 \sin\left(\omega t - \frac{\pi}{2}\right)" />
          <p className="text-xs text-amber-300 font-semibold">
            Fundamental Theorem: In an ideal pure inductor, the alternating current lags the alternating voltage by exactly <InlineMath math="90^\circ" /> (<InlineMath math="\pi/2\text{ rad}" />), or a quarter-period (<InlineMath math="T/4" />).
          </p>
        </div>
      </section>

      {/* Section 03: Inductive Reactance */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Inductive Reactance (<InlineMath math="X_L" />) and Frequency Scaling</h2>
        </div>
        <p>
          Comparing the current amplitude <InlineMath math="I_0 = \frac{V_0}{\omega L}" /> with Ohm’s law (<InlineMath math="I_0 = \frac{V_0}{R}" />), we define the quantity <InlineMath math="\omega L" /> as the <strong>inductive reactance</strong>:
        </p>
        <BlockMath math="X_L = \omega L = 2\pi f L" />
        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300 pl-2">
          <li><strong>SI Unit:</strong> The unit of inductive reactance is the <strong>ohm (<InlineMath math="\Omega" />)</strong>, identical to resistance (<InlineMath math="[\text{rad/s}] \times [\text{H}] = [\text{s}^{-1}] \times [\text{V}\cdot\text{s}/\text{A}] = \text{V}/\text{A} = \Omega" />).</li>
          <li><strong>Frequency Proportionality:</strong> <InlineMath math="X_L \propto f" />. As the frequency increases, the current attempts to change more rapidly, generating a proportionally larger back-EMF and presenting greater opposition to current flow.</li>
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-cyan-400 text-sm">DC Limiting Behavior (<InlineMath math="f = 0" />)</h4>
            <p className="text-xs text-slate-300">
              For direct current, frequency <InlineMath math="f = 0 \implies X_L = 0\,\Omega" />. An ideal inductor offers <strong>zero opposition to steady DC</strong>, acting as a perfect short-circuit wire once steady state is reached.
            </p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h4 className="font-bold text-purple-400 text-sm">High-Frequency Choke Action (<InlineMath math="f \to \infty" />)</h4>
            <p className="text-xs text-slate-300">
              At radio or microwave frequencies, <InlineMath math="X_L \to \infty" />. An inductor acts as an effective open circuit to high-frequency AC ripple, functioning as an electrical <strong>choke coil</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Phasor Diagram */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Inductor Phasor Representation</h2>
        </div>
        <p>
          In a phasor diagram:
        </p>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs sm:text-sm space-y-2">
          <p>
            If the current phasor <InlineMath math="\vec{I}" /> is oriented along the reference horizontal axis (<InlineMath math="\theta_i = 0" />), the voltage phasor <InlineMath math="\vec{V}_L" /> points vertically upwards along the positive imaginary axis (<InlineMath math="\theta_v = +90^\circ" />).
          </p>
          <p className="text-amber-400 font-mono">
            <InlineMath math="\vec{V}_L = I X_L \angle +90^\circ = j \omega L \vec{I}" />
          </p>
          <p className="text-slate-400 text-xs">
            The factor of <InlineMath math="+j" /> (where <InlineMath math="j = \sqrt{-1}" />) signifies a 90° counter-clockwise phase advance of voltage ahead of current.
          </p>
        </div>
      </section>

      {/* Section 05: Energy Storage and Zero Average Power */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Magnetic Field Energy &amp; Proof of Zero Average Power</h2>
        </div>
        <p>
          The instantaneous power delivered by the source to the inductor is:
        </p>
        <BlockMath math="p(t) = v(t) i(t) = \left[V_0 \sin(\omega t)\right] \left[-I_0 \cos(\omega t)\right] = -V_0 I_0 \sin(\omega t)\cos(\omega t)" />
        <p>
          Using the double-angle identity <InlineMath math="2\sin\theta\cos\theta = \sin(2\theta)" />:
        </p>
        <BlockMath math="p(t) = -\frac{V_0 I_0}{2} \sin(2\omega t)" />
        <p>
          Notice that <InlineMath math="p(t)" /> is a pure sinusoidal wave oscillating at twice the source frequency with <strong>zero DC offset</strong>!
        </p>
        <BlockMath math="P_{\text{avg}} = \frac{1}{T}\int_0^T p(t)\,dt = -\frac{V_0 I_0}{2T} \int_0^T \sin(2\omega t)\,dt = 0" />
        
        <div className="bg-slate-900 border border-emerald-500/40 p-4 rounded-xl text-xs sm:text-sm text-slate-200 space-y-2">
          <h4 className="font-bold text-emerald-400 font-heading">The Four Quarters of Energy Exchange</h4>
          <p>
            • <strong>Quarter 1 (<InlineMath math="0 \to T/4" />):</strong> <InlineMath math="v > 0, i < 0 \implies p < 0" />: Inductor magnetic field collapses, returning energy back to source.
          </p>
          <p>
            • <strong>Quarter 2 (<InlineMath math="T/4 \to T/2" />):</strong> <InlineMath math="v > 0, i > 0 \implies p > 0" />: Source does work on inductor, building magnetic field to peak energy <InlineMath math="U_{B,\max} = \frac{1}{2}L I_0^2" />.
          </p>
          <p>
            • <strong>Quarter 3 (<InlineMath math="T/2 \to 3T/4" />):</strong> <InlineMath math="v < 0, i > 0 \implies p < 0" />: Current decays to zero; 100% of stored energy is returned to source.
          </p>
          <p>
            • <strong>Quarter 4 (<InlineMath math="3T/4 \to T" />):</strong> <InlineMath math="v < 0, i < 0 \implies p > 0" />: Magnetic field is rebuilt in opposite polarity.
          </p>
          <p className="text-emerald-300 font-semibold pt-1">
            An ideal inductor is a lossless energy storage repository, not an energy sink! It consumes ZERO true electrical energy over time.
          </p>
        </div>
      </section>

      {/* Section 06: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Physics Laboratory: Inductive Reactance &amp; Phase</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Adjust inductance <InlineMath math="L" /> and source frequency <InlineMath math="f" />. Notice that increasing frequency suppresses current amplitude, and verify that the power curve integrates to net zero over any full cycle.
        </p>
        <InductorLab />
      </section>

      {/* Section 07: Three Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Instructional Solved Teaching Examples</h2>
        </div>

        {/* Example 3.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 3.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Reactance &amp; Current on Commercial Mains</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An ideal inductor of self-inductance <InlineMath math="L = 44\text{ mH} = 44 \times 10^{-3}\text{ H}" /> is connected across a <InlineMath math="220\text{ V}, 50\text{ Hz}" /> AC supply.</p>
            <p><strong>Determine:</strong> (a) The inductive reactance <InlineMath math="X_L" />, (b) the RMS current <InlineMath math="I_{\text{rms}}" />, and (c) the peak current <InlineMath math="I_0" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Angular Frequency and Reactance:</p>
            <p><InlineMath math="\omega = 2\pi f = 2 \times \frac{22}{7} \times 50 = \frac{2200}{7} \approx 314.16\text{ rad/s}" /></p>
            <p><InlineMath math="X_L = \omega L = (314.16\text{ rad/s}) \times (0.044\text{ H}) = 13.823\,\Omega" /></p>
            <p>Using <InlineMath math="\pi \approx 22/7" />: <InlineMath math="X_L = 2 \times \frac{22}{7} \times 50 \times 0.044 = \frac{2200 \times 0.044}{7} = \frac{96.8}{7} \approx 13.83\,\Omega" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate RMS Current:</p>
            <p><InlineMath math="I_{\text{rms}} = \frac{V_{\text{rms}}}{X_L} = \frac{220\text{ V}}{13.823\,\Omega} \approx 15.916\text{ A}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Calculate Peak Current:</p>
            <p><InlineMath math="I_0 = \sqrt{2} \times I_{\text{rms}} = 1.4142 \times 15.916\text{ A} \approx 22.51\text{ A}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) <InlineMath math="X_L = 13.82\,\Omega" />, (b) <InlineMath math="I_{\text{rms}} = 15.92\text{ A}" />, (c) <InlineMath math="I_0 = 22.51\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> The coil limits current to <InlineMath math="15.92\text{ A}" /> entirely through inductive counter-EMF. Because the coil is ideal (<InlineMath math="R = 0" />), it consumes <InlineMath math="0\text{ W}" /> of active electrical power, staying completely cool despite passing nearly <InlineMath math="16\text{ A}" />!
          </p>
        </div>

        {/* Example 3.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 3.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Frequency Scaling &amp; Choke Action</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> A coil draws an RMS current of <InlineMath math="4.0\text{ A}" /> when connected to a <InlineMath math="100\text{ V}, 50\text{ Hz}" /> audio generator. Neglecting internal resistance, calculate the current drawn by this coil if the frequency is increased to <InlineMath math="5.0\text{ kHz}" /> at the same voltage.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Initial Reactance and Inductance:</p>
            <p><InlineMath math="X_{L1} = \frac{V_{\text{rms}}}{I_1} = \frac{100\text{ V}}{4.0\text{ A}} = 25.0\,\Omega" /></p>
            <p><InlineMath math="L = \frac{X_{L1}}{2\pi f_1} = \frac{25}{2\pi \times 50} = \frac{25}{100\pi} = \frac{1}{4\pi}\text{ H} \approx 0.0796\text{ H} = 79.6\text{ mH}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Apply Frequency Scaling Ratio:</p>
            <p>Since <InlineMath math="X_L \propto f" />: <InlineMath math="\frac{X_{L2}}{X_{L1}} = \frac{f_2}{f_1} = \frac{5000\text{ Hz}}{50\text{ Hz}} = 100" /></p>
            <p><InlineMath math="X_{L2} = 100 \times 25.0\,\Omega = 2500\,\Omega" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Compute New Current:</p>
            <p><InlineMath math="I_2 = \frac{V_{\text{rms}}}{X_{L2}} = \frac{100\text{ V}}{2500\,\Omega} = 0.040\text{ A} = 40.0\text{ mA}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> At <InlineMath math="5.0\text{ kHz}" />, the current drops by a factor of 100 to <InlineMath math="I_2 = 40\text{ mA}" /> (<InlineMath math="0.040\text{ A}" />).
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> This 100-fold attenuation of high-frequency signals demonstrates the principle of an <strong>audio choke</strong>: it freely passes low-frequency bass currents (<InlineMath math="50\text{ Hz}" />) while choking out high-frequency noise (<InlineMath math="5\text{ kHz}" />).
          </p>
        </div>

        {/* Example 3.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 3.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Peak Magnetic Energy &amp; Power Evaluation</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An ideal inductor of <InlineMath math="L = 0.50\text{ H}" /> carries alternating current <InlineMath math="i(t) = 6.0\sin(100\pi t - \pi/2)\text{ A}" /> driven by <InlineMath math="v(t) = V_0\sin(100\pi t)\text{ V}" />.</p>
            <p><strong>Determine:</strong> (a) The peak voltage <InlineMath math="V_0" />, (b) the maximum magnetic energy stored in the coil, and (c) the average real power dissipated over one complete period.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Reactance and Peak Voltage:</p>
            <p><InlineMath math="\omega = 100\pi\text{ rad/s}" />, <InlineMath math="I_0 = 6.0\text{ A}" />, <InlineMath math="L = 0.50\text{ H}" />.</p>
            <p><InlineMath math="X_L = \omega L = 100\pi \times 0.50 = 50\pi \approx 157.08\,\Omega" /></p>
            <p><InlineMath math="V_0 = I_0 X_L = 6.0\text{ A} \times 157.08\,\Omega \approx 942.48\text{ V}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Calculate Maximum Stored Magnetic Energy:</p>
            <p><InlineMath math="U_{B,\max} = \frac{1}{2} L I_0^2 = \frac{1}{2} (0.50\text{ H}) (6.0\text{ A})^2 = 0.25 \times 36 = 9.0\text{ J}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Evaluate Average Power:</p>
            <p><InlineMath math="P_{\text{avg}} = V_{\text{rms}} I_{\text{rms}} \cos\left(90^\circ\right) = V_{\text{rms}} I_{\text{rms}} \times 0 = 0.00\text{ W}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> (a) Peak Voltage <InlineMath math="V_0 = 942.5\text{ V}" />; (b) Maximum Stored Energy <InlineMath math="U_{B,\max} = 9.00\text{ J}" />; (c) Average Real Power <InlineMath math="P_{\text{avg}} = 0\text{ W}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> The inductor exchanges <InlineMath math="9\text{ Joules}" /> of energy with the source twice every cycle. At current peaks, exactly <InlineMath math="9\text{ J}" /> is stored in the magnetic field; one quarter-period later when current is zero, every millijoule has been returned to the source.
          </p>
        </div>
      </section>

      {/* Section 08: Common Conceptual Traps & Master Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common IISER IAT Traps &amp; Module 03 Master Synthesis</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 1: Assuming Zero Power Implies Zero Current
            </h4>
            <p className="text-xs text-slate-300">
              Students frequently confuse zero power dissipation with zero current. An ideal inductor can carry tens or hundreds of amperes of alternating current while dissipating exactly <strong>zero watts</strong> of heat. The current is called <strong>wattless current</strong> because it is in exact phase quadrature (<InlineMath math="90^\circ" />) with the voltage.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 2: Using an Ordinary Resistor Instead of a Choke Coil to Reduce AC Current
            </h4>
            <p className="text-xs text-slate-300">
              In tube lights and fluorescent fixtures, a <strong>choke coil</strong> (high inductance, minimal resistance) is used to step down the current without waste. Replacing it with a pure resistor would produce identical current limitation but would generate massive, continuous <InlineMath math="I^2 R" /> thermal loss!
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 pt-4">
          <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wide">
            Module 03 Master Synthesis
          </h3>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
            <li>Self-induction opposes time rates of change of current via Lenz back-EMF <InlineMath math="e = -L\frac{di}{dt}" />.</li>
            <li>In an ideal inductor, alternating current lags applied voltage by a quarter-period (<InlineMath math="90^\circ" /> or <InlineMath math="\pi/2\text{ rad}" />).</li>
            <li>Inductive reactance <InlineMath math="X_L = 2\pi f L" /> is measured in ohms and increases linearly with AC frequency.</li>
            <li>An inductor acts as a short circuit (<InlineMath math="X_L = 0" />) for steady DC and as an open circuit / choke (<InlineMath math="X_L \to \infty" />) for high-frequency AC.</li>
            <li>The average real power dissipated in an ideal inductor over any full cycle is identically zero (<InlineMath math="P_{\text{avg}} = 0" />).</li>
          </ul>
        </div>
      </section>
    </article>
  );
};
