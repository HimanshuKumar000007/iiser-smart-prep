import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { PhasorLab } from './PhasorLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, RotateCw, Activity } from 'lucide-react';

export const PhasorDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Compass className="w-4 h-4" />
          <span>Module 02 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Representation of AC by Rotating Vectors: Phasors
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Phasors — Visualizing the Phase Relationship Between AC Voltage and Current, Complex Vector Geometry, Phase Difference Conventions, and Geometric Addition.
        </p>
      </div>

      {/* Section 01: Why Phasors Are Necessary */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Why Phasors Are Necessary: The Trigonometric Bottleneck</h2>
        </div>
        <p>
          In direct current circuits, adding voltages across series elements involves simple scalar addition: <InlineMath math="V_{\text{total}} = V_1 + V_2 + V_3" />. In alternating current circuits containing resistors, inductors, and capacitors, every component experiences voltages and currents that oscillate at the same angular frequency <InlineMath math="\omega" />, but with different <strong>phase angles</strong>.
        </p>
        <p>
          Attempting to analyze such circuits using pure trigonometric addition:
        </p>
        <BlockMath math="v(t) = V_{01}\sin(\omega t + \phi_1) + V_{02}\sin(\omega t + \phi_2) + V_{03}\sin(\omega t + \phi_3)" />
        <p>
          quickly leads to cumbersome trigonometric expansions and differential equations.
        </p>
        <p>
          To solve this problem elegantly, physicists and electrical engineers represent each sinusoidal quantity as a <strong>phasor</strong>—a planar vector whose length represents the amplitude of the physical quantity, rotating counter-clockwise about the origin with uniform angular speed <InlineMath math="\omega" />.
        </p>
      </section>

      {/* Section 02: Mathematical Representation of a Phasor */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Mathematical Representation: Vectors &amp; Projections</h2>
        </div>
        <p>
          Consider an arbitrary sinusoidal voltage:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t + \phi)" />
        <p>
          This is mathematically represented by a vector <InlineMath math="\vec{V}" /> in a two-dimensional Cartesian or complex plane:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-amber-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. Length (Magnitude)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The length of the arrow equals the peak amplitude <InlineMath math="V_0" /> (or, in power engineering, the root-mean-square value <InlineMath math="V_{\text{rms}} = V_0/\sqrt{2}" />, scaled uniformly across all phasors in the problem).
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-cyan-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. Orientation (Angle)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The angle formed by the vector with the positive horizontal reference axis at time <InlineMath math="t = 0" /> is the initial phase <InlineMath math="\phi" />. At any time <InlineMath math="t" />, its instantaneous angle is <InlineMath math="\theta(t) = \omega t + \phi" />.
            </p>
          </div>
        </div>

        <p className="pt-2">
          The instantaneous physical voltage <InlineMath math="v(t)" /> at any moment is simply the <strong>projection of the rotating vector onto the vertical axis</strong>:
        </p>
        <BlockMath math="v(t) = V_0 \sin(\omega t + \phi) = \text{Vertical Projection of } \vec{V}" />
        <p className="text-xs text-slate-400">
          (Note: If the sinusoidal wave is formulated in terms of cosines, <InlineMath math="v(t) = V_0\cos(\omega t)" />, the physical instantaneous quantity corresponds to the projection onto the horizontal axis.)
        </p>
      </section>

      {/* Section 03: Phase Difference */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <RotateCw className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Phase Difference: Lead, Lag, and In-Phase</h2>
        </div>
        <p>
          Let two sinusoidal quantities of the same angular frequency <InlineMath math="\omega" /> be defined as:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-amber-300">
            Voltage: <InlineMath math="v(t) = V_0 \sin(\omega t + \phi_v)" />
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-cyan-300">
            Current: <InlineMath math="i(t) = I_0 \sin(\omega t + \phi_i)" />
          </div>
        </div>
        <p>
          The <strong>phase difference</strong> between voltage and current is defined by:
        </p>
        <BlockMath math="\Delta\phi = \phi_v - \phi_i" />
        <p>
          Because both vectors rotate at the exact same angular velocity <InlineMath math="\omega" />, the angle between them remains <strong>strictly constant in time</strong>. We classify the interaction into three definitive regimes:
        </p>

        <div className="space-y-3 pt-1">
          <div className="bg-slate-900 border border-emerald-500/30 p-4 rounded-xl space-y-1">
            <h3 className="text-sm font-bold text-emerald-400 font-heading">
              1. In Phase (<InlineMath math="\Delta\phi = 0^\circ" />)
            </h3>
            <p className="text-xs text-slate-300">
              The vectors <InlineMath math="\vec{V}" /> and <InlineMath math="\vec{I}" /> point in the exact same direction. Both quantities peak and cross zero simultaneously. Occurs exclusively in a <strong>pure resistor</strong> or an LCR circuit at <strong>resonance</strong>.
            </p>
          </div>

          <div className="bg-slate-900 border border-amber-500/30 p-4 rounded-xl space-y-1">
            <h3 className="text-sm font-bold text-amber-400 font-heading">
              2. Voltage Leads Current (<InlineMath math="\Delta\phi > 0" />, or Current Lags Voltage)
            </h3>
            <p className="text-xs text-slate-300">
              The voltage vector <InlineMath math="\vec{V}" /> is ahead of the current vector <InlineMath math="\vec{I}" /> in the counter-clockwise rotation direction. Voltage reaches its maximum value earlier in time than current by a time lead:
              <InlineMath math="\Delta t = \frac{\Delta\phi}{\omega} = \frac{\Delta\phi}{2\pi f}" />. Occurs in <strong>inductive circuits</strong> (pure inductor has <InlineMath math="\Delta\phi = +90^\circ = +\pi/2" />).
            </p>
          </div>

          <div className="bg-slate-900 border border-cyan-500/30 p-4 rounded-xl space-y-1">
            <h3 className="text-sm font-bold text-cyan-400 font-heading">
              3. Current Leads Voltage (<InlineMath math="\Delta\phi < 0" />, or Voltage Lags Current)
            </h3>
            <p className="text-xs text-slate-300">
              The current vector <InlineMath math="\vec{I}" /> is ahead of the voltage vector <InlineMath math="\vec{V}" /> in counter-clockwise rotation. Current reaches its peak earlier than voltage. Occurs in <strong>capacitive circuits</strong> (pure capacitor has <InlineMath math="\Delta\phi = -90^\circ = -\pi/2" />).
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Phasor Addition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Geometric Vector Addition of Same-Frequency AC Quantities</h2>
        </div>
        <p>
          Because phasors behave as two-dimensional geometric vectors, the sum of two sinusoidal voltages of identical angular frequency <InlineMath math="\omega" />:
        </p>
        <BlockMath math="v(t) = v_1(t) + v_2(t) = V_{01}\sin(\omega t + \phi_1) + V_{02}\sin(\omega t + \phi_2)" />
        <p>
          is simply the projection of the <strong>vector resultant</strong> <InlineMath math="\vec{V} = \vec{V}_1 + \vec{V}_2" />!
        </p>
        <p>
          Using standard Cartesian component decomposition:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            Horizontal Component:
            <BlockMath math="V_x = V_{01}\cos\phi_1 + V_{02}\cos\phi_2" />
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            Vertical Component:
            <BlockMath math="V_y = V_{01}\sin\phi_1 + V_{02}\sin\phi_2" />
          </div>
        </div>
        <p>
          The resultant peak amplitude <InlineMath math="V_0" /> and resultant phase angle <InlineMath math="\phi" /> are:
        </p>
        <BlockMath math="V_0 = \sqrt{V_x^2 + V_y^2} = \sqrt{V_{01}^2 + V_{02}^2 + 2V_{01}V_{02}\cos(\phi_1 - \phi_2)}" />
        <BlockMath math="\tan\phi = \frac{V_y}{V_x} = \frac{V_{01}\sin\phi_1 + V_{02}\sin\phi_2}{V_{01}\cos\phi_1 + V_{02}\cos\phi_2}" />
        <p className="text-xs text-emerald-300 bg-slate-900 border border-emerald-500/30 p-3 rounded-xl">
          <strong>Key Insight:</strong> This identical vector addition formula mirrors the law of cosines from mechanics! Phasor algebra replaces difficult trigonometric identities with straightforward high-school vector addition.
        </p>
      </section>

      {/* Section 05: Visual Connection to R, L and C */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — The Fundamental Triad: Visual Connection to R, L and C</h2>
        </div>
        <p>
          Before diving into the detailed derivations of inductors and capacitors in Modules 03 and 04, memorize this foundational phasor relationship table:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-950 text-amber-400 font-mono uppercase">
              <tr>
                <th className="p-3 border-b border-slate-800">Element</th>
                <th className="p-3 border-b border-slate-800">Phase Relationship</th>
                <th className="p-3 border-b border-slate-800">Phase Angle (<InlineMath math="\phi_v - \phi_i" />)</th>
                <th className="p-3 border-b border-slate-800">Mnemonic / Geometry</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr className="bg-slate-900/50">
                <td className="p-3 font-bold text-white">Pure Resistor (R)</td>
                <td className="p-3 text-emerald-300 font-semibold">Voltage and Current in Phase</td>
                <td className="p-3 font-mono text-amber-300">0° (0 rad)</td>
                <td className="p-3">Vectors collinear</td>
              </tr>
              <tr className="bg-slate-900/80">
                <td className="p-3 font-bold text-white">Pure Inductor (L)</td>
                <td className="p-3 text-amber-300 font-semibold">Current Lags Voltage by 90°</td>
                <td className="p-3 font-mono text-amber-300">+90° (+π/2 rad)</td>
                <td className="p-3 font-mono text-amber-400">ELI (E leads I in L)</td>
              </tr>
              <tr className="bg-slate-900/50">
                <td className="p-3 font-bold text-white">Pure Capacitor (C)</td>
                <td className="p-3 text-cyan-300 font-semibold">Current Leads Voltage by 90°</td>
                <td className="p-3 font-mono text-cyan-300">-90° (-π/2 rad)</td>
                <td className="p-3 font-mono text-cyan-400">ICE (I leads E in C)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Combined Universal Mnemonic: <strong className="text-white">"ELI the ICE man"</strong>: In an Inductor (<InlineMath math="L" />), Voltage (<InlineMath math="E" />) leads Current (<InlineMath math="I" />). In a Capacitor (<InlineMath math="C" />), Current (<InlineMath math="I" />) leads Voltage (<InlineMath math="E" />).
        </p>
      </section>

      {/* Section 06: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Physics Laboratory: Rotating Phasor Explorer</h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Use the phase slider or canonical circuit presets below to manipulate the angular offset between voltage and current vectors. Watch the live projection track the waveforms in real-time.
        </p>
        <PhasorLab />
      </section>

      {/* Section 07: Three Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Instructional Solved Teaching Examples</h2>
        </div>

        {/* Example 2.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 2.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Phase Difference &amp; Lead/Lag Identification</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> An AC voltage source produces <InlineMath math="v(t) = 120\cos\left(100\pi t - \frac{\pi}{6}\right)\text{ V}" /> and drives a current <InlineMath math="i(t) = 4\sin\left(100\pi t + \frac{\pi}{3}\right)\text{ A}" />.</p>
            <p><strong>Determine:</strong> (a) The phase difference <InlineMath math="\Delta\phi" /> between voltage and current, and (b) whether voltage leads or lags current.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Convert Both Functions to the Same Trigonometric Form:</p>
            <p>Convert the voltage from cosine to sine using <InlineMath math="\cos\theta = \sin\left(\theta + \frac{\pi}{2}\right)" />:</p>
            <p><InlineMath math="v(t) = 120\sin\left(100\pi t - \frac{\pi}{6} + \frac{\pi}{2}\right) = 120\sin\left(100\pi t + \frac{\pi}{3}\right)\text{ V}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Compare Phase Angles:</p>
            <p>Voltage phase: <InlineMath math="\phi_v = +\frac{\pi}{3}\text{ rad} = +60^\circ" /></p>
            <p>Current phase: <InlineMath math="\phi_i = +\frac{\pi}{3}\text{ rad} = +60^\circ" /></p>
            <p>Phase difference: <InlineMath math="\Delta\phi = \phi_v - \phi_i = 60^\circ - 60^\circ = 0^\circ" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> <InlineMath math="\Delta\phi = 0^\circ" />. The voltage and current are <strong>exactly in phase</strong>!
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Despite the confusing mix of sine and cosine in the problem statement, converting to identical sine references reveals zero phase difference. The circuit behaves as a pure ohmic resistor of value <InlineMath math="R = 120/4 = 30\,\Omega" />.
          </p>
        </div>

        {/* Example 2.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 2.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Phasor Superposition of Perpendicular Voltages</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> Two AC sources connected in series produce voltages <InlineMath math="v_1(t) = 60\sin(\omega t)\text{ V}" /> and <InlineMath math="v_2(t) = 80\sin\left(\omega t + \frac{\pi}{2}\right)\text{ V}" />.</p>
            <p><strong>Determine:</strong> The equation for the total resultant voltage <InlineMath math="v(t) = v_1(t) + v_2(t)" />.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Represent as Vector Phasors:</p>
            <p>Let <InlineMath math="\vec{V}_1" /> point along the positive reference axis: <InlineMath math="\vec{V}_1 = 60\hat{i}\text{ V}" /> (<InlineMath math="\phi_1 = 0" />).</p>
            <p>Since <InlineMath math="v_2" /> leads by <InlineMath math="\pi/2" />: <InlineMath math="\vec{V}_2 = 80\hat{j}\text{ V}" /> (<InlineMath math="\phi_2 = \pi/2" />).</p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Vector Addition:</p>
            <p>Resultant vector: <InlineMath math="\vec{V} = 60\hat{i} + 80\hat{j}" /></p>
            <p>Resultant amplitude: <InlineMath math="V_0 = \sqrt{60^2 + 80^2} = \sqrt{3600 + 6400} = \sqrt{10000} = 100\text{ V}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 3 — Resultant Phase Angle:</p>
            <p><InlineMath math="\tan\phi = \frac{V_y}{V_x} = \frac{80}{60} = \frac{4}{3} \implies \phi = \arctan\left(\frac{4}{3}\right) \approx 53.13^\circ \approx 0.927\text{ rad}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> <InlineMath math="v(t) = 100\sin(\omega t + 53.13^\circ)\text{ V} = 100\sin(\omega t + 0.927\text{ rad})\text{ V}" />.
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Notice that scalar addition would erroneously give <InlineMath math="60 + 80 = 140\text{ V}" />! Because the two voltages are in phase quadrature (<InlineMath math="90^\circ" /> out of phase), their peak sum follows the Pythagorean theorem: <InlineMath math="\sqrt{60^2 + 80^2} = 100\text{ V}" />.
          </p>
        </div>

        {/* Example 2.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400">
              SOLVED TEACHING EXAMPLE 2.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Oscilloscope Time Delay to Phase Conversion</span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm">
            <p><strong>Physical Situation:</strong> On a dual-channel oscilloscope displaying <InlineMath math="50\text{ Hz}" /> signals, the voltage waveform crosses the time axis towards positive values <InlineMath math="2.5\text{ milliseconds}" /> before the current waveform crosses the zero axis.</p>
            <p><strong>Determine:</strong> (a) The period <InlineMath math="T" />, (b) the phase difference in degrees and radians, and (c) state which quantity leads.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs font-mono">
            <p className="text-slate-400 font-bold">Step 1 — Calculate Time Period:</p>
            <p><InlineMath math="T = \frac{1}{f} = \frac{1}{50\text{ Hz}} = 0.020\text{ s} = 20\text{ ms}" /></p>

            <p className="text-slate-400 font-bold pt-1">Step 2 — Convert Time Shift to Phase Angle:</p>
            <p>Given delay: <InlineMath math="\Delta t = 2.5\text{ ms} = 2.5 \times 10^{-3}\text{ s}" /></p>
            <p>Phase fraction: <InlineMath math="\frac{\Delta\phi}{360^\circ} = \frac{\Delta t}{T} = \frac{2.5\text{ ms}}{20\text{ ms}} = \frac{1}{8}" /></p>
            <p><InlineMath math="\Delta\phi = \frac{1}{8} \times 360^\circ = 45^\circ" /></p>
            <p>In radians: <InlineMath math="\Delta\phi = \frac{1}{8} \times 2\pi = \frac{\pi}{4}\text{ rad} \approx 0.7854\text{ rad}" /></p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/50 p-3.5 rounded-xl text-xs sm:text-sm text-emerald-200">
            <strong>Final Result:</strong> Period <InlineMath math="T = 20\text{ ms}" />; Phase angle <InlineMath math="\Delta\phi = 45^\circ = \pi/4\text{ rad}" />. <strong>Voltage leads current by 45°</strong> (or current lags voltage by 45°).
          </div>

          <p className="text-xs text-slate-400">
            <strong>Physical Interpretation:</strong> Because voltage achieves its zero crossing earlier in time, it is physically ahead in phase. This 45° lag in current is characteristic of an inductive circuit where inductive reactance equals resistance (<InlineMath math="X_L = R" />).
          </p>
        </div>
      </section>

      {/* Section 08: Common Conceptual Traps & Master Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common IISER IAT Traps &amp; Module 02 Master Synthesis</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 1: Believing Phasors Represent Actual Spatial Vectors
            </h4>
            <p className="text-xs text-slate-300">
              Unlike electric field <InlineMath math="\vec{E}" /> or magnetic field <InlineMath math="\vec{B}" /> which exist as real 3D spatial vector fields with coordinates in meters, phasors are mathematical abstraction arrows in a state plane. They do not rotate mechanically in the circuit board.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/30 p-4 rounded-xl space-y-1">
            <h4 className="text-rose-400 font-bold text-sm">
              Trap 2: Adding Phasors of Different Frequencies
            </h4>
            <p className="text-xs text-slate-300">
              Phasor vector addition is valid <strong>strictly when all sources share the identical frequency (<InlineMath math="\omega_1 = \omega_2" />)</strong>! If frequencies differ, the angle between the vectors changes continually with time (<InlineMath math="\Delta\phi(t) = (\omega_1 - \omega_2)t" />), and no stationary geometric vector diagram can represent their sum.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2 pt-4">
          <h3 className="text-sm font-bold text-amber-400 font-mono uppercase tracking-wide">
            Module 02 Master Synthesis
          </h3>
          <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
            <li>A phasor is a rotating vector whose magnitude represents peak amplitude and whose vertical projection gives instantaneous value.</li>
            <li>Phase difference <InlineMath math="\Delta\phi = \phi_v - \phi_i" /> quantifies the relative time displacement between voltage and current.</li>
            <li>In pure resistors, voltage and current are in phase (<InlineMath math="\Delta\phi = 0" />).</li>
            <li>In pure inductors, voltage leads current by <InlineMath math="90^\circ" /> (<InlineMath math="\Delta\phi = +90^\circ" />).</li>
            <li>In pure capacitors, current leads voltage by <InlineMath math="90^\circ" /> (<InlineMath math="\Delta\phi = -90^\circ" />).</li>
            <li>Sinusoidal quantities of identical frequency can be superposed using standard 2D vector addition rules.</li>
          </ul>
        </div>
      </section>
    </article>
  );
};
