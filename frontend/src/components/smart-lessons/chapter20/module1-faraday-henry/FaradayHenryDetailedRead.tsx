import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { FaradayHenryLab } from './FaradayHenryLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Zap, Activity } from 'lucide-react';

export const FaradayHenryDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Compass className="w-4 h-4" />
          <span>Module 01 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Discovery of Electromagnetic Induction
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Pioneering investigations of Michael Faraday and Joseph Henry: from moving bar magnets and galvanometer deflections to transient mutual induction and the foundational principles of induced electromotive force.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation and the Grand Symmetry</h2>
        </div>
        <p>
          In 1820, Hans Christian Oersted made the revolutionary discovery that an electric current deflects a magnetic compass needle, demonstrating that electricity produces magnetism. For over a decade, physicists across Europe asked the reciprocal question:
        </p>
        <div className="p-4 rounded-xl bg-slate-900 border-l-4 border-amber-400 text-slate-200 italic font-serif text-sm sm:text-base">
          "If an electric current can generate a magnetic field, can a magnetic field be harnessed to generate an electric current without any chemical battery?"
        </div>
        <p>
          Early attempts universally failed because experimenters placed coils of copper wire in the strongest stationary magnetic fields they could generate, expecting steady electricity to flow. Nothing happened. In August 1831, the English experimentalist <strong>Michael Faraday</strong> discovered the missing secret: a magnetic field does not produce electricity by its mere presence; electricity is generated <em>only when the magnetic environment is changing in time</em>. Concurrently, in the United States, <strong>Joseph Henry</strong> made identical observations, discovering both mutual and self-induction.
        </p>
      </section>

      {/* Section 02: Definitions & Terminology */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Essential Definitions and Terminology</h2>
        </div>
        <p>
          Before examining the experimental arrangements, let us establish precise scientific definitions:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Electromagnetic Induction (EMI)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The physical phenomenon whereby an electromotive force (EMF) is induced across the terminals of an electric conductor or circuit whenever the magnetic flux linking the circuit changes with time.
            </p>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm font-heading flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Induced Electromotive Force (<InlineMath math="\mathcal{E}" />)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The potential difference developed across open terminals (or circulation of electric field along a closed contour) due to changing magnetic conditions. SI Unit: <strong>Volt (V)</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: The Landmark Experiments */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Lightbulb className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — The Landmark Experiments of Faraday and Henry</h2>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-1">
          Experiment A: Moving Magnet and Stationary Conducting Coil
        </h3>
        <p>
          Faraday connected a multi-turn insulated copper coil to a sensitive center-zero analog galvanometer. A permanent bar magnet was moved along the central symmetry axis of the coil:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-slate-800 text-xs sm:text-sm my-2">
            <thead>
              <tr className="bg-slate-900 text-slate-200">
                <th className="border border-slate-800 p-2.5">Experimental Action</th>
                <th className="border border-slate-800 p-2.5">Galvanometer Response</th>
                <th className="border border-slate-800 p-2.5">Physical Cause</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr className="border border-slate-800/60 bg-slate-950/40">
                <td className="border border-slate-800 p-2.5 font-medium">Magnet stationary inside or near coil</td>
                <td className="border border-slate-800 p-2.5 text-slate-400">Exact zero deflection (<InlineMath math="\theta = 0" />)</td>
                <td className="border border-slate-800 p-2.5">Magnetic flux is constant (<InlineMath math="d\Phi/dt = 0" />)</td>
              </tr>
              <tr className="border border-slate-800/60">
                <td className="border border-slate-800 p-2.5 font-medium">North pole moves rapidly towards coil</td>
                <td className="border border-slate-800 p-2.5 text-amber-300">Momentary deflection to the right</td>
                <td className="border border-slate-800 p-2.5">Flux linking the coil is increasing (<InlineMath math="d\Phi/dt > 0" />)</td>
              </tr>
              <tr className="border border-slate-800/60 bg-slate-950/40">
                <td className="border border-slate-800 p-2.5 font-medium">North pole held stationary inside coil</td>
                <td className="border border-slate-800 p-2.5 text-slate-400">Needle immediately relaxes to zero</td>
                <td className="border border-slate-800 p-2.5">Despite maximum flux, rate of change is zero</td>
              </tr>
              <tr className="border border-slate-800/60">
                <td className="border border-slate-800 p-2.5 font-medium">North pole withdrawn away from coil</td>
                <td className="border border-slate-800 p-2.5 text-emerald-300">Momentary deflection to the left</td>
                <td className="border border-slate-800 p-2.5">Flux linking the coil is decreasing (<InlineMath math="d\Phi/dt < 0" />)</td>
              </tr>
              <tr className="border border-slate-800/60 bg-slate-950/40">
                <td className="border border-slate-800 p-2.5 font-medium">South pole moves towards coil</td>
                <td className="border border-slate-800 p-2.5 text-emerald-300">Deflection to the left (opposite of North approach)</td>
                <td className="border border-slate-800 p-2.5">Vector magnetic field direction is inverted</td>
              </tr>
              <tr className="border border-slate-800/60">
                <td className="border border-slate-800 p-2.5 font-medium">Faster relative motion of magnet</td>
                <td className="border border-slate-800 p-2.5 text-cyan-300 font-semibold">Larger angular deflection</td>
                <td className="border border-slate-800 p-2.5">Rate of flux change <InlineMath math="|d\Phi/dt|" /> is proportional to velocity</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-4">
          Experiment B: Two Stationary Coils and a Changing Primary Current
        </h3>
        <p>
          Faraday next eliminated mechanical motion entirely. He placed two stationary coils side-by-side: a <em>primary coil (P)</em> connected to a battery and a mechanical tap key, and a <em>secondary coil (S)</em> connected solely to a sensitive galvanometer.
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li><strong>Switching ON (Make):</strong> The instant the primary key is closed, current grows from <InlineMath math="0" /> to steady value <InlineMath math="I_0" />. During this transient growth, the galvanometer needle deflects briskly in one direction and then immediately returns to zero.</li>
          <li><strong>Steady Current:</strong> While the primary circuit carries a steady DC current (<InlineMath math="I = \text{const}" />), the secondary galvanometer needle reads exactly zero, even if the primary current is extremely large!</li>
          <li><strong>Switching OFF (Break):</strong> The instant the primary key is opened, current collapses from <InlineMath math="I_0" /> to <InlineMath math="0" />. The galvanometer deflects briskly in the <em>opposite</em> direction and returns to zero.</li>
        </ul>

        <h3 className="text-base font-bold text-white font-heading pt-4">
          Experiment C: Faraday's Iron Ring (Mutual Inductive Coupling)
        </h3>
        <p>
          Faraday wound two separate coils onto opposite halves of a closed toroidal soft iron ring. When the primary coil was energized, the soft iron ring channeled and amplified the magnetic flux lines through its high magnetic permeability (<InlineMath math="\mu_r \approx 10^3" />), producing dramatic galvanometer kicks on the secondary winding. This historical apparatus was the world's first electrical <strong>transformer</strong>.
        </p>
      </section>

      {/* Section 04: Conceptual Deeper Insight */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Deeper Conceptual Understanding: Motion vs. Flux Change</h2>
        </div>
        <p>
          A common student trap is to believe that <em>mechanical motion</em> is necessary for electromagnetic induction. It is not.
        </p>
        <p>
          Experiment B definitively proves that <strong>relative motion is merely one convenient mechanical mechanism for changing magnetic flux</strong>. The truly fundamental physical requirement is the <strong>time rate of change of magnetic flux linkage</strong>:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\mathcal{E} = -\frac{d\lambda}{dt} = -N\frac{d\Phi_B}{dt}" />
          <p className="text-xs text-slate-400 mt-1">
            Whether flux changes via mechanical motion (speed <InlineMath math="v = dx/dt" />) or via electromagnetic transients (current rate <InlineMath math="dI/dt" />), the induced EMF obeys the identical mathematical law.
          </p>
        </div>
      </section>

      {/* Section 05: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Interactive Physics Laboratory: Faraday's Discovery</h2>
        </div>
        <p className="text-sm text-slate-300">
          Operate the interactive apparatus below to explore both Experiment 1 (Moving Magnet &amp; Coil) and Experiment 2 (Two Coupled Coils with Changing Current). Observe the instantaneous needle deflections, flux rates, and sign reversals.
        </p>
        <FaradayHenryLab />
      </section>

      {/* Section 06: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 1.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 1.1 • Average Induced EMF
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Foundational • Flux Collapse
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A flat circular coil of <InlineMath math="N = 200" /> turns and radius <InlineMath math="r = 5.0\text{ cm}" /> is oriented with its plane perpendicular to a uniform magnetic field of initial magnitude <InlineMath math="B_1 = 0.40\text{ T}" />. The magnetic field is steadily reduced to zero (<InlineMath math="B_2 = 0" />) over a time interval of <InlineMath math="\Delta t = 25\text{ ms}" />. Determine the average induced EMF in the coil.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Number of turns: <InlineMath math="N = 200" /></p>
            <p>• Coil radius: <InlineMath math="r = 5.0\text{ cm} = 0.050\text{ m}" /></p>
            <p>• Area of coil: <InlineMath math="A = \pi r^2 = \pi (0.050)^2 = 2.50\pi \times 10^{-3}\text{ m}^2 \approx 7.854 \times 10^{-3}\text{ m}^2" /></p>
            <p>• Initial and final field: <InlineMath math="B_1 = 0.40\text{ T}, \quad B_2 = 0\text{ T}" /></p>
            <p>• Time duration: <InlineMath math="\Delta t = 25\text{ ms} = 2.5 \times 10^{-2}\text{ s}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> The average induced EMF is given by Faraday's law for macroscopic time intervals: <InlineMath math="\mathcal{E}_{\text{avg}} = -N\frac{\Delta\Phi_B}{\Delta t}" />.</p>
            <p><strong>Step 2 — Mathematical formulation:</strong> Because the field is perpendicular to the coil's plane, the angle between the magnetic field vector <InlineMath math="\vec{B}" /> and the area normal <InlineMath math="\hat{n}" /> is <InlineMath math="\theta = 0^\circ" />, so <InlineMath math="\Phi = BA\cos 0^\circ = BA" />.</p>
            <BlockMath math="\Delta\Phi_B = \Phi_2 - \Phi_1 = (B_2 - B_1)A = (0 - 0.40)(2.5\pi \times 10^{-3}) = -1.0\pi \times 10^{-3}\text{ Wb} \approx -3.142 \times 10^{-3}\text{ Wb}" />
            <p><strong>Step 3 — Substitute quantities with visible units:</strong></p>
            <BlockMath math="\mathcal{E}_{\text{avg}} = -(200) \cdot \frac{-3.1416 \times 10^{-3}\text{ Wb}}{25 \times 10^{-3}\text{ s}}" />
            <p><strong>Step 4 — Evaluate algebra and arithmetic:</strong></p>
            <BlockMath math="\mathcal{E}_{\text{avg}} = 200 \times \frac{3.1416 \times 10^{-3}}{0.025} = 200 \times 0.12566 = +25.13\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The average magnitude of the induced EMF is <InlineMath math="\mathcal{E}_{\text{avg}} = 25.1\text{ V}" /> (or <InlineMath math="8\pi\text{ V}" />).
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that because the external flux is collapsing (<InlineMath math="\Delta\Phi_B < 0" />), the negative sign in Faraday's law produces a positive EMF that drives an induced current whose own magnetic field points in the original field direction, attempting to sustain the vanishing flux.
          </p>
        </div>

        {/* Example 1.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 1.2 • Magnet Velocity & Induced EMF
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Spatial Gradient
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A bar magnet moves along the axis of a tightly wound coil of <InlineMath math="N = 100" /> turns and cross-sectional area <InlineMath math="A = 20\text{ cm}^2" />. At a certain distance from the coil, the magnetic field along the axis has a spatial gradient of <InlineMath math="|dB/dx| = 12.5\text{ T/m}" />. If the magnet is moving at speed <InlineMath math="v = 2.4\text{ m/s}" />, calculate the magnitude of instantaneous induced EMF generated in the coil.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Coil turns: <InlineMath math="N = 100" /></p>
            <p>• Coil area: <InlineMath math="A = 20\text{ cm}^2 = 20 \times 10^{-4}\text{ m}^2 = 2.0 \times 10^{-3}\text{ m}^2" /></p>
            <p>• Spatial gradient of magnetic field: <InlineMath math="|dB/dx| = 12.5\text{ T/m}" /></p>
            <p>• Speed of magnet: <InlineMath math="v = dx/dt = 2.4\text{ m/s}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> By the chain rule of calculus, the time rate of change of magnetic field experienced by the stationary coil is <InlineMath math="\frac{dB}{dt} = \frac{dB}{dx}\frac{dx}{dt} = \frac{dB}{dx}v" />.</p>
            <p><strong>Step 2 — Write the formula:</strong> Since the coil area <InlineMath math="A" /> is constant: <InlineMath math="\mathcal{E} = -N\frac{d\Phi_B}{dt} = -NA\frac{dB}{dt} = -NA\left(\frac{dB}{dx}v\right)" />.</p>
            <p><strong>Step 3 — Substitute quantities with visible units:</strong></p>
            <BlockMath math="|\mathcal{E}| = (100) \cdot (2.0 \times 10^{-3}\text{ m}^2) \cdot (12.5\text{ T/m}) \cdot (2.4\text{ m/s})" />
            <p><strong>Step 4 — Evaluate algebra and arithmetic:</strong></p>
            <BlockMath math="|\mathcal{E}| = 0.20 \cdot 12.5 \cdot 2.4 = 2.50 \cdot 2.4 = 6.00\text{ V}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The instantaneous magnitude of the induced EMF is exactly <InlineMath math="|\mathcal{E}| = 6.0\text{ V}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> This example illustrates the direct physical connection between the velocity of a moving magnet and the induced voltage: moving the magnet twice as fast doubles the rate of flux change (<InlineMath math="d\Phi/dt \propto v" />), thereby doubling the galvanometer deflection.
          </p>
        </div>

        {/* Example 1.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 1.3 • Transient Induction in Coupled Coils
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Experiment B Transient
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              In an arrangement identical to Faraday's two-coil experiment, a secondary coil consisting of <InlineMath math="N_s = 500" /> turns is wound around a primary coil. When the primary switch is suddenly closed, the magnetic flux linking each turn of the secondary coil rises from zero to <InlineMath math="\Phi_2 = 1.80 \times 10^{-4}\text{ Wb}" /> in a transient rise time of <InlineMath math="\Delta t = 6.0\text{ ms}" />. If the total resistance of the secondary circuit is <InlineMath math="R_s = 15.0\ \Omega" />, calculate (a) the average induced EMF in the secondary coil, and (b) the average induced current.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Secondary turns: <InlineMath math="N_s = 500" /></p>
            <p>• Initial flux per turn: <InlineMath math="\Phi_1 = 0" /></p>
            <p>• Final flux per turn: <InlineMath math="\Phi_2 = 1.80 \times 10^{-4}\text{ Wb}" /></p>
            <p>• Rise duration: <InlineMath math="\Delta t = 6.0\text{ ms} = 6.0 \times 10^{-3}\text{ s}" /></p>
            <p>• Secondary resistance: <InlineMath math="R_s = 15.0\ \Omega" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> The average induced EMF is given by <InlineMath math="|\mathcal{E}_{\text{avg}}| = N_s \frac{\Delta\Phi_B}{\Delta t}" />, and by Ohm's law, average current is <InlineMath math="I_{\text{avg}} = \frac{|\mathcal{E}_{\text{avg}}|}{R_s}" />.</p>
            <p><strong>Step 2 — Evaluate average EMF:</strong></p>
            <BlockMath math="|\mathcal{E}_{\text{avg}}| = 500 \cdot \frac{1.80 \times 10^{-4}\text{ Wb}}{6.0 \times 10^{-3}\text{ s}} = 500 \times 0.0300\text{ V} = 15.0\text{ V}" />
            <p><strong>Step 3 — Evaluate average induced current:</strong></p>
            <BlockMath math="I_{\text{avg}} = \frac{15.0\text{ V}}{15.0\ \Omega} = 1.00\text{ A}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The average induced EMF in the secondary is <InlineMath math="15.0\text{ V}" />, driving an average transient current of <InlineMath math="1.00\text{ A}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Once the <InlineMath math="6.0\text{ ms}" /> current growth concludes, the primary current becomes steady, <InlineMath math="d\Phi/dt" /> drops instantly to zero, and the secondary current immediately ceases.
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
              Trap 1: Believing a powerful stationary magnetic field creates a current
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> The magnitude of the magnetic field <InlineMath math="B" /> itself does not generate an EMF. An ultra-strong 10 Tesla superconducting magnet sitting stationary inside a 1000-turn coil produces exactly <InlineMath math="0\text{ V}" /> across the coil terminals. Only the <em>time derivative</em> <InlineMath math="dB/dt" /> (or spatial movement producing <InlineMath math="d\Phi/dt" />) can induce an electromotive force.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Believing physical motion is mandatory for induction
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> As demonstrated in Faraday's two-coil experiment and electrical transformers, an induced EMF is produced between stationary conductors whenever the primary current changes. Motion is merely one way to vary flux.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Confusing Induced EMF with Induced Current
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Induced EMF <InlineMath math="\mathcal{E}" /> exists across the open terminals of any coil experiencing changing flux, even if the circuit is completely broken (<InlineMath math="R = \infty" />). Induced current <InlineMath math="I = \mathcal{E}/R" /> requires a closed conducting path.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 01 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Electricity and magnetism are unified dynamically: changing magnetic fields generate non-electrostatic electric fields.</li>
          <li>In a coil-magnet arrangement, moving the magnet induces an EMF whose polarity reverses when the direction of motion or pole orientation is inverted.</li>
          <li>Higher relative velocity <InlineMath math="v" /> and greater turn count <InlineMath math="N" /> yield proportionally larger induced EMFs.</li>
          <li>Two coupled stationary coils demonstrate that induction occurs without physical motion during transient current changes (the foundation of the AC transformer).</li>
          <li>An induced EMF exists across open terminals; sustained current requires a closed conducting circuit.</li>
        </ul>
      </section>
    </article>
  );
};
