import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { FaradayLawLab } from './FaradayLawLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Activity, TrendingUp } from 'lucide-react';

export const FaradayLawDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Activity className="w-4 h-4" />
          <span>Module 03 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Faraday’s Law and Induced EMF
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          The quantitative calculus formulation of electromagnetic induction: instantaneous vs. average electromotive force, the three canonical mechanisms of flux change, polynomial and harmonic flux differentiation, and the time-independence of transferred electric charge.
        </p>
      </div>

      {/* Section 01: Physical Foundation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Foundation: From Qualitative to Quantitative</h2>
        </div>
        <p>
          While the experiments of Faraday and Henry qualitatively established that varying magnetic flux produces an electric effect, engineering and scientific prediction required a rigorous mathematical law.
        </p>
        <p>
          Faraday deduced that the <strong>magnitude of induced electromotive force</strong> is directly proportional to the <strong>time rate of change of magnetic flux linkage</strong>. The faster the flux changes, the greater the voltage developed across the circuit.
        </p>
      </section>

      {/* Section 02: Mathematical Statement */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Mathematical Statement of Faraday’s Law</h2>
        </div>
        <p>
          For a single closed conducting loop linking a time-dependent magnetic flux <InlineMath math="\Phi_B(t)" />, the instantaneous induced electromotive force <InlineMath math="\mathcal{E}" /> is given by:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E} = -\frac{d\Phi_B}{dt}" />
        </div>
        <p>
          For a coil consisting of <InlineMath math="N" /> tightly wound turns of identical geometry:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E} = -N\frac{d\Phi_B}{dt} = -\frac{d\lambda}{dt}" />
          <p className="text-xs text-slate-400 mt-1">
            where <InlineMath math="\lambda = N\Phi_B" /> is the total magnetic flux linkage of the coil.
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Instantaneous EMF vs. Average EMF
        </h3>
        <p>
          It is essential to distinguish between the instantaneous derivative and the macroscopic average:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Instantaneous EMF:</span>
            <div className="font-mono text-sm text-amber-300 py-1">
              <InlineMath math="\mathcal{E}(t) = -N\lim_{\Delta t \to 0}\frac{\Delta\Phi_B}{\Delta t} = -N\frac{d\Phi_B}{dt}" />
            </div>
            <p className="text-xs text-slate-400">
              Evaluated at an exact instant of time <InlineMath math="t" /> by differentiating the flux function.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Average EMF:</span>
            <div className="font-mono text-sm text-amber-300 py-1">
              <InlineMath math="\mathcal{E}_{\text{avg}} = -N\frac{\Delta\Phi_B}{\Delta t} = -N\frac{\Phi_2 - \Phi_1}{t_2 - t_1}" />
            </div>
            <p className="text-xs text-slate-400">
              Calculated across a finite macroscopic time duration <InlineMath math="\Delta t" />.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-400 pt-1">
          The negative sign in the equation expresses <strong>Lenz's law</strong>: the induced electromotive force acts in a direction that opposes the instantaneous change in magnetic flux responsible for producing it.
        </p>
      </section>

      {/* Section 03: Three Canonical Mechanisms */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — The Three Canonical Mechanisms of Flux Change</h2>
        </div>
        <p>
          Since magnetic flux is defined as <InlineMath math="\Phi_B = BA\cos\theta" />, applying the product rule of differential calculus demonstrates that an electromotive force can be induced through three distinct physical mechanisms:
        </p>

        <div className="space-y-3 pt-1">
          {/* Mechanism 1 */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono text-xs">Method 1</span>
              Changing Magnetic Field Strength: <InlineMath math="B = B(t)" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The coil has fixed area <InlineMath math="A" /> and fixed orientation angle <InlineMath math="\theta" />, but the external magnetic field varies in time (e.g. an AC electromagnet or collapsing field):
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-xs font-mono text-amber-300 text-center">
              <InlineMath math="\mathcal{E} = -NA\cos\theta \frac{dB}{dt}" />
            </div>
          </div>

          {/* Mechanism 2 */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-xs">Method 2</span>
              Changing Effective Loop Area: <InlineMath math="A = A(t)" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The magnetic field <InlineMath math="B" /> is constant, but the area of the circuit changes mechanically (e.g. a conducting rod sliding across rails or a flexible loop expanding/contracting):
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-xs font-mono text-amber-300 text-center">
              <InlineMath math="\mathcal{E} = -NB\cos\theta \frac{dA}{dt}" />
            </div>
          </div>

          {/* Mechanism 3 */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs">Method 3</span>
              Changing Orientation Angle: <InlineMath math="\theta = \theta(t)" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Both <InlineMath math="B" /> and <InlineMath math="A" /> are constant, but the coil rotates at angular speed <InlineMath math="\omega" />, so <InlineMath math="\theta = \omega t" /> (the operating principle of electrical generators):
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-xs font-mono text-amber-300 text-center">
              <InlineMath math="\mathcal{E} = -NBA \frac{d(\cos\omega t)}{dt} = NBA\omega\sin(\omega t)" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Induced Current and Total Transferred Charge */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Induced Current and the Time-Independent Charge Theorem</h2>
        </div>
        <p>
          If the coil forms a complete closed circuit of total resistance <InlineMath math="R" /> (including the wire's internal resistance and external load), the instantaneous induced current <InlineMath math="I(t)" /> follows from Ohm's law:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="I(t) = \frac{\mathcal{E}(t)}{R} = -\frac{N}{R}\frac{d\Phi_B}{dt}" />
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          The Time-Independence of Total Induced Charge
        </h3>
        <p>
          Now consider the total electric charge <InlineMath math="\Delta q" /> that passes through any cross-section of the circuit during a time interval from <InlineMath math="t_1" /> to <InlineMath math="t_2" />:
        </p>
        <BlockMath math="\Delta q = \int_{t_1}^{t_2} I(t)\,dt = \int_{t_1}^{t_2} \left(-\frac{N}{R}\frac{d\Phi_B}{dt}\right) dt = -\frac{N}{R}\int_{\Phi_1}^{\Phi_2} d\Phi_B" />
        <p>
          Evaluating the elementary integral yields the master result:
        </p>
        <div className="bg-slate-900 border-2 border-emerald-500/40 p-4 rounded-xl text-center">
          <BlockMath math="\Delta q = \frac{N}{R}|\Delta\Phi_B| = \frac{N|\Phi_2 - \Phi_1|}{R}" />
          <p className="text-xs text-emerald-300 mt-1 font-semibold">
            Fundamental Theorem: The total charge induced is strictly determined by the net change in magnetic flux (<InlineMath math="\Delta\Phi_B" />) and the circuit resistance (<InlineMath math="R" />). It is completely independent of the time interval (<InlineMath math="\Delta t" />) or how rapidly the change occurred!
          </p>
        </div>
      </section>

      {/* Section 05: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Interactive Calculus Laboratory: Flux Rate vs. Induced EMF</h2>
        </div>
        <p className="text-sm text-slate-300">
          Use the interactive waveform simulator below to analyze the calculus connection between <InlineMath math="\Phi_B(t)" /> and <InlineMath math="\mathcal{E}(t) = -N\frac{d\Phi_B}{dt}" />. Scrub through time to observe how the tangent slope directly dictates instantaneous voltage.
        </p>
        <FaradayLawLab />
      </section>

      {/* Section 06: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 3.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 3.1 • Time-Independence of Induced Charge
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              IISER Classic • Charge vs Time
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A 150-turn circular coil of radius <InlineMath math="8.0\text{ cm}" /> and total resistance <InlineMath math="R = 5.0\ \Omega" /> is oriented perpendicular to a uniform magnetic field of <InlineMath math="B_1 = 0.60\text{ T}" />. The magnetic field is completely reduced to zero (<InlineMath math="B_2 = 0" />). Calculate the average induced EMF and total charge that flows through the wire if the field collapses in: (a) <InlineMath math="\Delta t_a = 0.10\text{ s}" />, and (b) <InlineMath math="\Delta t_b = 0.50\text{ s}" />.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Coil turns: <InlineMath math="N = 150" /></p>
            <p>• Radius: <InlineMath math="r = 0.080\text{ m}" /></p>
            <p>• Area: <InlineMath math="A = \pi r^2 = \pi (0.080)^2 = 6.40\pi \times 10^{-3}\text{ m}^2 \approx 0.020106\text{ m}^2" /></p>
            <p>• Resistance: <InlineMath math="R = 5.0\ \Omega" /></p>
            <p>• Change in field: <InlineMath math="\Delta B = |0 - 0.60| = 0.60\text{ T}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate flux change per turn:</strong></p>
            <BlockMath math="|\Delta\Phi_B| = (\Delta B)A = (0.60\text{ T})(6.40\pi \times 10^{-3}\text{ m}^2) = 3.84\pi \times 10^{-3}\text{ Wb} \approx 0.012064\text{ Wb}" />
            <p><strong>Step 2 — Evaluate Case (a) with <InlineMath math="\Delta t_a = 0.10\text{ s}" />:</strong></p>
            <BlockMath math="|\mathcal{E}_{\text{avg, a}}| = N\frac{|\Delta\Phi_B|}{\Delta t_a} = 150 \cdot \frac{0.012064\text{ Wb}}{0.10\text{ s}} = 18.1\text{ V}" />
            <BlockMath math="\Delta q_a = \frac{N|\Delta\Phi_B|}{R} = \frac{150 \times 0.012064\text{ Wb}}{5.0\ \Omega} = \frac{1.8096}{5.0} = 0.362\text{ C}" />
            <p><strong>Step 3 — Evaluate Case (b) with <InlineMath math="\Delta t_b = 0.50\text{ s}" />:</strong></p>
            <BlockMath math="|\mathcal{E}_{\text{avg, b}}| = N\frac{|\Delta\Phi_B|}{\Delta t_b} = 150 \cdot \frac{0.012064\text{ Wb}}{0.50\text{ s}} = 3.62\text{ V}" />
            <BlockMath math="\Delta q_b = \frac{N|\Delta\Phi_B|}{R} = \frac{150 \times 0.012064\text{ Wb}}{5.0\ \Omega} = 0.362\text{ C}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            In Case (a), <InlineMath math="\mathcal{E}_{\text{avg}} = 18.1\text{ V}" />; in Case (b), <InlineMath math="\mathcal{E}_{\text{avg}} = 3.62\text{ V}" /> (a 5-fold reduction). However, in both cases, the total charge transported is exactly <InlineMath math="\Delta q = 0.362\text{ C}" />!
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> When the flux collapses 5 times slower, the induced EMF and current are 5 times smaller, but the current flows for 5 times longer. The product <InlineMath math="I \cdot \Delta t" /> is invariant.
          </p>
        </div>

        {/* Example 3.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 3.2 • Instantaneous Polynomial Flux Differentiation
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Calculus Application
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The magnetic flux linking each turn of a <InlineMath math="N = 250" />-turn stationary coil varies with time according to the cubic polynomial:
              <BlockMath math="\Phi_B(t) = 4.0t^3 - 5.0t^2 + 8.0t + 2.0\text{ (in mWb)}" />
              Determine the instantaneous induced EMF across the coil terminals at the instant <InlineMath math="t = 2.0\text{ s}" />.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Number of turns: <InlineMath math="N = 250" /></p>
            <p>• Flux function: <InlineMath math="\Phi_B(t) = (4t^3 - 5t^2 + 8t + 2) \times 10^{-3}\text{ Wb}" /></p>
            <p>• Target instant: <InlineMath math="t = 2.0\text{ s}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> Instantaneous EMF is <InlineMath math="\mathcal{E}(t) = -N\frac{d\Phi_B}{dt}" />.</p>
            <p><strong>Step 2 — Differentiate the flux function:</strong></p>
            <BlockMath math="\frac{d\Phi_B}{dt} = \frac{d}{dt}\left[ (4.0t^3 - 5.0t^2 + 8.0t + 2.0) \times 10^{-3} \right] = (12.0t^2 - 10.0t + 8.0) \times 10^{-3}\text{ Wb/s}" />
            <p><strong>Step 3 — Evaluate derivative at <InlineMath math="t = 2.0\text{ s}" />:</strong></p>
            <BlockMath math="\left.\frac{d\Phi_B}{dt}\right|_{t=2.0} = [12.0(2.0)^2 - 10.0(2.0) + 8.0] \times 10^{-3} = [48.0 - 20.0 + 8.0] \times 10^{-3} = 36.0 \times 10^{-3}\text{ Wb/s}" />
            <p><strong>Step 4 — Compute induced EMF:</strong></p>
            <BlockMath math="\mathcal{E}(2.0) = -N\left.\frac{d\Phi_B}{dt}\right|_{t=2.0} = -(250)(36.0 \times 10^{-3}\text{ V}) = -9.00\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The instantaneous induced EMF is <InlineMath math="\mathcal{E} = -9.00\text{ V}" /> (magnitude <InlineMath math="9.00\text{ V}" />).
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> The negative sign indicates that because the flux is increasing at a rate of <InlineMath math="+36\text{ mWb/s}" />, the induced EMF opposes this growth.
          </p>
        </div>

        {/* Example 3.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 3.3 • Expanding Loop in a Uniform Field
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Advanced • Area Variation
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A single circular elastic loop of wire is situated in a uniform perpendicular magnetic field of magnitude <InlineMath math="B = 0.45\text{ T}" />. Due to radial mechanical tension, the radius of the loop expands uniformly according to <InlineMath math="r(t) = r_0 + v_r t" />, where <InlineMath math="r_0 = 4.0\text{ cm}" /> and the expansion speed is constant at <InlineMath math="v_r = 1.50\text{ cm/s}" />. Determine the magnitude of the induced EMF in the loop at the instant when the loop radius has reached <InlineMath math="r = 10.0\text{ cm}" />.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Number of turns: <InlineMath math="N = 1" /></p>
            <p>• Magnetic field: <InlineMath math="B = 0.45\text{ T}" /></p>
            <p>• Radial expansion velocity: <InlineMath math="v_r = dr/dt = 1.50\text{ cm/s} = 0.0150\text{ m/s}" /></p>
            <p>• Radius at target instant: <InlineMath math="r = 10.0\text{ cm} = 0.100\text{ m}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Express magnetic flux as a function of radius:</strong></p>
            <BlockMath math="\Phi_B(t) = B \cdot A(t) = B \cdot (\pi r^2)" />
            <p><strong>Step 2 — Apply the chain rule of differentiation:</strong></p>
            <BlockMath math="\frac{d\Phi_B}{dt} = B \cdot \frac{d}{dt}(\pi r^2) = B \cdot \left(2\pi r \frac{dr}{dt}\right) = 2\pi B r v_r" />
            <p><strong>Step 3 — Substitute quantities with visible units:</strong></p>
            <BlockMath math="|\mathcal{E}| = 2\pi \cdot (0.45\text{ T}) \cdot (0.100\text{ m}) \cdot (0.0150\text{ m/s})" />
            <p><strong>Step 4 — Evaluate algebra and arithmetic:</strong></p>
            <BlockMath math="|\mathcal{E}| = 2\pi \cdot 0.45 \cdot 0.00150 = 2\pi \cdot 6.75 \times 10^{-4} = 1.35\pi \times 10^{-3}\text{ V} \approx 4.24 \times 10^{-3}\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The instantaneous induced EMF is <InlineMath math="|\mathcal{E}| = 1.35\pi\text{ mV} \approx 4.24\text{ mV}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that as the loop expands, the perimeter <InlineMath math="2\pi r" /> sweeps through magnetic field lines at speed <InlineMath math="v_r" />. The product <InlineMath math="B(2\pi r)v_r" /> represents motional Lorentz force integrated along the circumference.
          </p>
        </div>
      </section>

      {/* Section 07: Misconceptions and Exam Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Common Misconceptions &amp; IISER IAT Conceptual Traps</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              Trap 1: Confusing Maximum Flux with Maximum Induced EMF
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Students frequently assume that when flux is at its peak (<InlineMath math="\Phi_{\text{max}}" />), the EMF must also be maximum. In reality, the derivative of any function at its crest or trough is zero: <InlineMath math="d\Phi/dt = 0 \implies \mathcal{E} = 0" />! The EMF is maximum when flux passes through zero with maximum slope.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Believing total transferred charge depends on elapsed time
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> While induced current <InlineMath math="I = \mathcal{E}/R" /> depends inversely on <InlineMath math="\Delta t" />, total transferred charge <InlineMath math="\Delta q = N|\Delta\Phi_B|/R" /> is completely independent of time. Whether you pull a magnet out in 1 microsecond or 10 minutes, the net charge moved through a ballistic galvanometer is identical.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Forgetting the turn multiplier in polynomial differentiation
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> If a problem gives the flux linking a single turn as <InlineMath math="\Phi_B(t)" />, remember to multiply by <InlineMath math="N" />: <InlineMath math="\mathcal{E} = -N(d\Phi_B/dt)" />. Failing to include <InlineMath math="N" /> produces answers that are orders of magnitude too small.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 03 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Faraday's law states that <InlineMath math="\mathcal{E} = -N\frac{d\Phi_B}{dt}" />: induced EMF is proportional to the negative rate of change of flux linkage.</li>
          <li>Average EMF over macroscopic interval <InlineMath math="\Delta t" /> is <InlineMath math="\mathcal{E}_{\text{avg}} = -N\frac{\Delta\Phi_B}{\Delta t}" />.</li>
          <li>EMF can be induced via three distinct methods: changing <InlineMath math="B(t)" />, changing <InlineMath math="A(t)" />, or rotating the coil <InlineMath math="\theta(t)" />.</li>
          <li>Induced current in a closed loop is <InlineMath math="I(t) = \frac{\mathcal{E}(t)}{R}" />.</li>
          <li>Total charge transferred <InlineMath math="\Delta q = \frac{N|\Delta\Phi_B|}{R}" /> is completely independent of the duration <InlineMath math="\Delta t" />.</li>
        </ul>
      </section>
    </article>
  );
};
