import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { AcGeneratorLab } from './AcGeneratorLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Flame, RotateCw, Activity } from 'lucide-react';

export const AcGeneratorDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <RotateCw className="w-4 h-4" />
          <span>Module 07 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          The Alternating Current Generator
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Converting mechanical torque into alternating electrical power: the complete sinusoidal EMF derivation, slip rings vs. commutators, the phase orthogonality of flux and voltage, root-mean-square (RMS) metrics, and opposing electromagnetic load torque.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation: Powering the Modern World</h2>
        </div>
        <p>
          Virtually all electrical energy consumed on Earth—from household lighting to mega-industrial manufacturing—originates from <strong>alternating current (AC) generators</strong> (alternators) installed in hydroelectric dams, thermal power plants, nuclear stations, and wind turbines.
        </p>
        <p>
          An AC generator is the ultimate technological realization of Faraday’s discovery: a mechanical turbine rotates an armature coil inside a magnetic field, continuously varying the orientation angle <InlineMath math="\theta(t) = \omega t" /> between the coil's area normal and the magnetic field lines. This continuous flux variation induces a clean, harmonic sinusoidal electromotive force.
        </p>
      </section>

      {/* Section 02: Essential Construction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Construction and Essential Components</h2>
        </div>
        <p>
          A standard commercial AC generator consists of five essential components:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-amber-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. Armature Coil
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              A rectangular coil composed of a large number of turns of insulated copper wire wound onto a laminated soft iron core. The soft iron core concentrates magnetic flux through the turns.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-cyan-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. Field Magnets (Stator)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Permanent magnets or powerful DC electromagnets with curved pole shoes (North and South) that establish a strong, uniform magnetic field perpendicular to the rotation axis.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-emerald-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              3. Slip Rings (<InlineMath math="R_1, R_2" />)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Two continuous brass or bronze hollow cylindrical rings mounted on the rotor shaft and insulated from each other. Each end of the armature coil is permanently soldered to its own slip ring and rotates with it.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <h3 className="font-bold text-purple-400 text-sm font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-400" />
              4. Carbon Brushes (<InlineMath math="B_1, B_2" />)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Stationary flexible blocks of graphite/carbon held in spring-loaded contact against the rotating slip rings. They collect alternating current and route it into the stationary external consumer circuit.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: Complete Mathematical Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Complete Mathematical Derivation of Induced EMF</h2>
        </div>
        <p>
          Let the armature coil have <InlineMath math="N" /> turns and planar area <InlineMath math="A" />. Suppose the coil rotates with uniform angular velocity <InlineMath math="\omega" /> about an axis perpendicular to a uniform magnetic field <InlineMath math="\vec{B}" />.
        </p>
        <p>
          At time <InlineMath math="t = 0" />, choose the initial orientation such that the area normal <InlineMath math="\hat{n}" /> is parallel to <InlineMath math="\vec{B}" /> (<InlineMath math="\theta = 0" />). At any subsequent time <InlineMath math="t" />, the angle rotated by the normal vector is:
        </p>
        <BlockMath math="\theta(t) = \omega t" />
        <p>
          The magnetic flux passing through a single turn at time <InlineMath math="t" /> is:
        </p>
        <BlockMath math="\Phi_B(t) = \vec{B} \cdot \vec{A} = BA\cos(\omega t)" />
        <p>
          The total magnetic flux linkage through all <InlineMath math="N" /> turns is:
        </p>
        <BlockMath math="\lambda(t) = N\Phi_B(t) = NBA\cos(\omega t)" />
        <p>
          Applying Faraday's law of electromagnetic induction:
        </p>
        <BlockMath math="\mathcal{E}(t) = -\frac{d\lambda}{dt} = -\frac{d}{dt}\left[ NBA\cos(\omega t) \right] = -NBA \left( -\omega\sin(\omega t) \right)" />
        <p>
          The two negative signs cancel, producing the master sinusoidal EMF equation:
        </p>
        <div className="bg-slate-900 border-2 border-emerald-500/40 p-5 rounded-2xl text-center space-y-2">
          <BlockMath math="\mathcal{E}(t) = NBA\omega\sin(\omega t) = \mathcal{E}_0\sin(\omega t)" />
          <p className="text-xs text-emerald-300 font-semibold">
            where the peak electromotive force (voltage amplitude) is <InlineMath math="\mathcal{E}_0 = NBA\omega" />.
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          The 90° Phase Orthogonality Between Flux and EMF
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Compare the mathematical expressions for flux and voltage:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-amber-300">
            Flux Linkage: <InlineMath math="\lambda(t) = \lambda_0\cos(\omega t)" />
          </div>
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-emerald-300">
            Induced EMF: <InlineMath math="\mathcal{E}(t) = \mathcal{E}_0\sin(\omega t) = \mathcal{E}_0\cos\left(\omega t - \frac{\pi}{2}\right)" />
          </div>
        </div>
        <p className="text-xs text-slate-400">
          The induced voltage lags magnetic flux linkage by a quarter cycle (<InlineMath math="90^\circ" /> or <InlineMath math="\pi/2\text{ rad}" />). When flux is at its maximum peak (<InlineMath math="\theta = 0^\circ" />), instantaneous EMF is exactly <strong>zero</strong>! When flux passes through zero (<InlineMath math="\theta = 90^\circ" />), instantaneous EMF is at its <strong>maximum peak (<InlineMath math="\mathcal{E}_0" />)</strong>!
        </p>
      </section>

      {/* Section 04: Alternating Current and RMS Values */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Alternating Current, Frequency &amp; Root-Mean-Square (RMS)</h2>
        </div>
        <p>
          If the generator supplies an external circuit of total resistance <InlineMath math="R" />, the instantaneous alternating current is:
        </p>
        <BlockMath math="i(t) = \frac{\mathcal{E}(t)}{R} = \frac{\mathcal{E}_0}{R}\sin(\omega t) = I_0\sin(\omega t)" />

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Root-Mean-Square (RMS) Values
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Because the time-average of a sinusoidal wave over a full cycle is zero (<InlineMath math="\langle \sin\omega t \rangle = 0" />), we define the <strong>effective (RMS) voltage</strong> based on equivalent DC Joule heating:
        </p>
        <BlockMath math="\mathcal{E}_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^T \mathcal{E}^2(t)\,dt} = \sqrt{\frac{\mathcal{E}_0^2}{T}\int_0^T \sin^2(\omega t)\,dt} = \frac{\mathcal{E}_0}{\sqrt{2}} \approx 0.7071\,\mathcal{E}_0" />
        <p className="text-xs sm:text-sm text-slate-300">
          Similarly, the effective root-mean-square current is:
        </p>
        <BlockMath math="I_{\text{rms}} = \frac{I_0}{\sqrt{2}} \approx 0.7071\,I_0" />
        <p className="text-xs sm:text-sm text-slate-300">
          The average electrical power delivered to a purely resistive load over a complete cycle is:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl text-center text-amber-300 font-mono text-sm">
          <InlineMath math="\langle P \rangle = \mathcal{E}_{\text{rms}} I_{\text{rms}} = \left(\frac{\mathcal{E}_0}{\sqrt{2}}\right)\left(\frac{I_0}{\sqrt{2}}\right) = \frac{1}{2}\mathcal{E}_0 I_0 = \frac{\mathcal{E}_{\text{rms}}^2}{R}" />
        </div>
      </section>

      {/* Section 05: Generator vs Motor & Counter Torque */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — AC vs. DC Generators and the Opposing Counter-Torque</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-amber-400 text-sm font-heading">AC Generator (Alternator)</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uses two <strong>continuous slip rings</strong>. Each terminal of the external circuit stays connected to the same side of the coil. The output voltage alternates symmetrically between positive and negative (<InlineMath math="\mathcal{E}_0 \to -\mathcal{E}_0" />).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-cyan-400 text-sm font-heading">DC Generator (Dynamo)</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uses a <strong>split-ring commutator</strong> (a single ring split into two isolated halves). The commutator mechanically reverses contact connections every half-turn, producing a pulsating unidirectional DC output.
            </p>
          </div>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Counter-Torque (Back-Torque) and Energy Conservation
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          When an AC generator runs with no load (<InlineMath math="R = \infty \implies I = 0" />), the rotor turns easily with minimal mechanical torque. However, the moment an electrical load is connected, induced current <InlineMath math="i(t)" /> flows through the armature.
        </p>
        <p className="text-xs sm:text-sm text-slate-300">
          This current-carrying coil inside magnetic field <InlineMath math="\vec{B}" /> experiences an opposing <strong>magnetic torque</strong>:
        </p>
        <BlockMath math="\tau_{\text{back}} = |\vec{m} \times \vec{B}| = (N i(t) A) B \sin\theta = NBA \left[ \frac{NBA\omega}{R}\sin(\omega t) \right] \sin(\omega t) = \frac{N^2 B^2 A^2 \omega}{R}\sin^2(\omega t)" />
        <p className="text-xs sm:text-sm text-slate-300">
          By Lenz's law, this counter-torque acts in the opposite direction of shaft rotation! To maintain steady rotational speed <InlineMath math="\omega" />, the turbine must exert a matching forward torque. This is why power plants burn more fuel or release more water when electrical grid demand rises!
        </p>
      </section>

      {/* Section 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Interactive Laboratory: Rotating Armature Generator</h2>
        </div>
        <p className="text-sm text-slate-300">
          Observe the rotating armature in the visualizer below. Watch how the mechanical rotation angle translates directly into the dual sinusoidal waveforms of flux and induced EMF.
        </p>
        <AcGeneratorLab />
      </section>

      {/* Section 07: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 7.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 7.1 • Multi-Turn Armature Peak &amp; RMS Voltage
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Generator Formulas
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              An AC generator armature consists of a rectangular coil of <InlineMath math="N = 200" /> turns with dimensions <InlineMath math="30.0\text{ cm} \times 20.0\text{ cm}" />. The coil rotates at a constant speed of <InlineMath math="1800\text{ RPM}" /> in a uniform magnetic field of <InlineMath math="B = 0.50\text{ T}" />. Calculate: (a) the angular frequency <InlineMath math="\omega" /> and rotational frequency <InlineMath math="f" />, (b) the peak electromotive force <InlineMath math="\mathcal{E}_0" />, and (c) the effective RMS voltage <InlineMath math="\mathcal{E}_{\text{rms}}" />.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Number of turns: <InlineMath math="N = 200" /></p>
            <p>• Area: <InlineMath math="A = (0.300\text{ m})(0.200\text{ m}) = 0.0600\text{ m}^2" /></p>
            <p>• Magnetic field: <InlineMath math="B = 0.50\text{ T}" /></p>
            <p>• Speed: <InlineMath math="\text{RPM} = 1800\text{ rev/min}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate frequency and angular speed:</strong></p>
            <BlockMath math="f = \frac{1800}{60} = 30.0\text{ Hz}" />
            <BlockMath math="\omega = 2\pi f = 2\pi (30.0) = 60\pi\text{ rad/s} \approx 188.50\text{ rad/s}" />

            <p><strong>Step 2 — Calculate peak electromotive force (<InlineMath math="\mathcal{E}_0" />):</strong></p>
            <BlockMath math="\mathcal{E}_0 = NBA\omega = (200)(0.50\text{ T})(0.0600\text{ m}^2)(60\pi\text{ rad/s}) = (6.0)(60\pi) = 360\pi\text{ V} \approx 1130.97\text{ V}" />

            <p><strong>Step 3 — Calculate RMS voltage (<InlineMath math="\mathcal{E}_{\text{rms}}" />):</strong></p>
            <BlockMath math="\mathcal{E}_{\text{rms}} = \frac{\mathcal{E}_0}{\sqrt{2}} = \frac{1130.97\text{ V}}{1.4142} \approx 799.7\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="f = 30.0\text{ Hz}" />, <InlineMath math="\omega = 188.5\text{ rad/s}" />.<br />
            (b) <InlineMath math="\mathcal{E}_0 = 360\pi\text{ V} \approx 1131\text{ V}" />.<br />
            (c) <InlineMath math="\mathcal{E}_{\text{rms}} = 800\text{ V}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that peak voltage scales directly with turn count and rotation speed. Doubling the RPM from 1800 to 3600 doubles both the output frequency (<InlineMath math="60\text{ Hz}" />) and the peak voltage!
          </p>
        </div>

        {/* Example 7.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 7.2 • Resistive Load, Power &amp; Counter-Torque
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Power &amp; Mechanical Drag
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              An AC alternator produces a peak output voltage of <InlineMath math="\mathcal{E}_0 = 170.0\text{ V}" /> at <InlineMath math="f = 60.0\text{ Hz}" /> and is connected across an external pure resistive heating element of resistance <InlineMath math="R = 25.0\ \Omega" />. Calculate: (a) the peak and RMS current, (b) the average electrical power dissipated, and (c) the peak mechanical counter-torque if the angular speed is <InlineMath math="\omega = 120\pi\text{ rad/s}" />.
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate peak and RMS current:</strong></p>
            <BlockMath math="I_0 = \frac{\mathcal{E}_0}{R} = \frac{170.0\text{ V}}{25.0\ \Omega} = 6.80\text{ A}" />
            <BlockMath math="I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = \frac{6.80\text{ A}}{1.4142} = 4.808\text{ A} \approx 4.81\text{ A}" />

            <p><strong>Step 2 — Calculate average electrical power dissipated:</strong></p>
            <BlockMath math="\langle P \rangle = \mathcal{E}_{\text{rms}} I_{\text{rms}} = \left(\frac{170.0}{\sqrt{2}}\right)(4.808) = (120.21\text{ V})(4.808\text{ A}) = 578.0\text{ W}" />
            <p className="text-slate-400 text-xs">
              Check via <InlineMath math="I_{\text{rms}}^2 R" />: <InlineMath math="(4.808)^2 \times 25.0 = 23.12 \times 25 = 578.0\text{ W}" />.
            </p>

            <p><strong>Step 3 — Calculate peak mechanical counter-torque:</strong></p>
            <p>From mechanical power balance, peak mechanical power equals peak electrical power: <InlineMath math="P_{\text{peak}} = \mathcal{E}_0 I_0 = \tau_{\text{peak}} \omega" />:</p>
            <BlockMath math="\tau_{\text{peak}} = \frac{\mathcal{E}_0 I_0}{\omega} = \frac{(170.0\text{ V})(6.80\text{ A})}{120\pi\text{ rad/s}} = \frac{1156.0\text{ W}}{376.99\text{ rad/s}} = 3.066\text{ N}\cdot\text{m}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            (a) <InlineMath math="I_0 = 6.80\text{ A}, \quad I_{\text{rms}} = 4.81\text{ A}" />.<br />
            (b) <InlineMath math="\langle P \rangle = 578\text{ W}" />.<br />
            (c) <InlineMath math="\tau_{\text{peak}} = 3.07\text{ N}\cdot\text{m}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that when the generator supplies <InlineMath math="578\text{ W}" /> of average power, the prime mover must exert a continuous mechanical torque against magnetic resistance. If the electrical circuit is disconnected (<InlineMath math="R = \infty" />), the counter-torque drops to zero!
          </p>
        </div>

        {/* Example 7.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 7.3 • Generator Optimization &amp; Scaling
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Advanced • Engineering Design
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              An engineering laboratory requires redesigning an existing AC generator that produces peak voltage <InlineMath math="\mathcal{E}_0 = 120\text{ V}" />. The frequency <InlineMath math="f = 50\text{ Hz}" /> and stator field <InlineMath math="B = 0.40\text{ T}" /> must remain strictly fixed. If the new coil geometry doubles the cross-sectional area (<InlineMath math="A' = 2A" />), determine what modification to the turn count <InlineMath math="N" /> is required to achieve a target peak output of <InlineMath math="\mathcal{E}_0' = 360\text{ V}" />.
            </p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Write the scaling ratio:</strong></p>
            <BlockMath math="\frac{\mathcal{E}_0'}{\mathcal{E}_0} = \frac{N' B' A' \omega'}{N B A \omega}" />
            <p><strong>Step 2 — Substitute fixed parameters:</strong></p>
            <p>Since <InlineMath math="B' = B" /> and <InlineMath math="\omega' = \omega" />, while <InlineMath math="A' = 2A" />:</p>
            <BlockMath math="\frac{\mathcal{E}_0'}{\mathcal{E}_0} = \frac{N'(2A)}{N(A)} = 2\frac{N'}{N}" />
            <p><strong>Step 3 — Solve for new turn count ratio:</strong></p>
            <BlockMath math="\frac{360\text{ V}}{120\text{ V}} = 3.0 = 2\frac{N'}{N} \implies \frac{N'}{N} = \frac{3.0}{2} = 1.50" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The new coil must have <InlineMath math="N' = 1.50\,N" /> (a 50% increase in the number of turns).
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Because peak EMF scales linearly with both <InlineMath math="N" /> and <InlineMath math="A" />, doubling the area provides a factor of 2, so increasing turns by 1.5 provides the remaining factor to reach the total 3-fold voltage increase (<InlineMath math="2 \times 1.5 = 3" />).
          </p>
        </div>
      </section>

      {/* Section 08: Misconceptions and Exam Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 08 — Common Misconceptions &amp; IISER IAT Conceptual Traps</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              Trap 1: Confusing Household Line Voltage (230 V) with Peak Voltage
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Error:</strong> Treating the standard Indian household specification of <InlineMath math="230\text{ V}" /> as the peak voltage <InlineMath math="\mathcal{E}_0" />.<br />
              <strong>Correction:</strong> All AC meters (voltmeters and ammeters) measure <strong>RMS values</strong>! The peak voltage in a 230 V socket is <InlineMath math="\mathcal{E}_0 = \sqrt{2} \times 230\text{ V} \approx 325\text{ V}" />, spanning from <InlineMath math="-325\text{ V}" /> to <InlineMath math="+325\text{ V}" /> (a total peak-to-peak swing of <InlineMath math="650\text{ V}" />)!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: The Phase Trap: Assuming Max Voltage occurs when Coil is Perpendicular to Field
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> When the plane of the coil is perpendicular to the field (<InlineMath math="\theta = 0" />), the magnetic flux through the coil is at its maximum peak. But the derivative of a cosine at its peak is zero! Hence, <InlineMath math="\mathcal{E} = 0" /> at this orientation. Maximum voltage occurs when the coil plane is <strong>parallel to the field</strong> (<InlineMath math="\theta = 90^\circ" />), where flux is zero but changing most rapidly!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Slip Rings vs. Split-Ring Commutators
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Slip rings are two complete, solid continuous rings used in <strong>AC generators</strong> to preserve the natural alternating polarity. Split-ring commutators are halved cylinders used in <strong>DC dynamos and motors</strong> to reverse contact connections every half-revolution.
            </p>
          </div>
        </div>
      </section>

      {/* Section 09: Final Master Chapter Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Chapter 20 Grand Synthesis: The Unified Doctrine of Electromagnetic Induction
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Electromagnetic induction represents one of the greatest unifications in the history of physical science, seamlessly linking classical mechanics, vector calculus, thermodynamics, and electrodynamics into a single coherent framework:
        </p>

        <div className="space-y-2 text-xs sm:text-sm text-slate-300 font-mono bg-slate-950 p-4 rounded-xl border border-slate-850">
          <p>1. <strong>Flux Linkage:</strong> <InlineMath math="\lambda = N\int \vec{B}\cdot d\vec{A} = NBA\cos\theta" /> quantifies the magnetic lines threading a circuit.</p>
          <p>2. <strong>Faraday's Law:</strong> <InlineMath math="\mathcal{E} = -d\lambda/dt" /> proves that changing flux generates non-electrostatic electric fields.</p>
          <p>3. <strong>Lenz's Law:</strong> Polarity opposition preserves the First Law of Thermodynamics (<InlineMath math="P_{\text{mech}} \equiv P_{\text{elec}}" />).</p>
          <p>4. <strong>Motional EMF:</strong> Translating conductors generate voltage via microscopic Lorentz forces (<InlineMath math="\mathcal{E} = B\ell v" />, rotating <InlineMath math="\mathcal{E} = \frac{1}{2}B\omega\ell^2" />).</p>
          <p>5. <strong>Inductance:</strong> Circuits exhibit electromagnetic inertia (<InlineMath math="L = \mu_0\mu_r\frac{N^2 A}{\ell}" />), storing energy in magnetic fields (<InlineMath math="U_B = \frac{1}{2}LI^2" />).</p>
          <p>6. <strong>AC Generation:</strong> Rotating a coil in a uniform field yields continuous sinusoidal power (<InlineMath math="\mathcal{E}(t) = NBA\omega\sin\omega t" />).</p>
        </div>

        <p className="text-xs text-slate-400 italic">
          Mastering these principles gives IISER IAT aspirants the tools not only to solve complex entrance examination problems with complete speed and confidence, but to deeply understand the electromagnetic foundations of the modern universe.
        </p>
      </section>
    </article>
  );
};
