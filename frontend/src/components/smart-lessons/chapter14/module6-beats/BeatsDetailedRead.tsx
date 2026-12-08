import { InlineMath, BlockMath } from '../MathView';
import { BeatsLab } from './BeatsLab';
import { BookOpen, Compass, Zap, Sparkles } from 'lucide-react';

interface Props {
  onComplete?: () => void;
}

export function BeatsDetailedRead({ onComplete }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 06</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Beats and Acoustic Superposition
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          The physical origin of acoustic beats, rigorous mathematical sum-to-product envelope derivation, psychoacoustic perception limits, tuning fork mechanics, and complete chapter synthesis.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Physical Origin of Acoustic Beats
        </h2>
        <p>
          When two sound waves of equal amplitude but <strong>slightly different frequencies</strong> (<InlineMath math="f_1 \approx f_2" />) travel through the same region of air, the human ear does not perceive two separate musical tones.
        </p>
        <p>
          Instead, the listener perceives a single composite tone whose perceived pitch corresponds to the average frequency <InlineMath math="f_{\text{avg}} = \frac{f_1 + f_2}{2}" />, but whose volume (intensity) pulsates periodically between loud and soft. This rhythmic swelling and fading of acoustic loudness is known as <strong>beats</strong>.
        </p>
        <p>
          The phenomenon arises directly from the <strong>time-dependent phase drift</strong> between the two sources. Because the frequencies differ, the two waves continuously slip in and out of phase with each other:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>Constructive Moments:</strong> When the crests of both waves align simultaneously, they add constructively, creating an acoustic loudness peak (waxing of sound).
          </li>
          <li>
            <strong>Destructive Moments:</strong> A fraction of a second later, the faster wave pulls half a cycle ahead of the slower wave. Crest meets trough, canceling the disturbance and creating a minimum in loudness (waning of sound).
          </li>
        </ul>
      </section>

      {/* Section 02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Mathematical Derivation of the Beat Frequency
        </h2>
        <p>
          Consider a listener stationed at a fixed location. Let the acoustic displacement waves arriving from the two sources be represented as:
        </p>
        <BlockMath math="y_1(t) = A \sin(2\pi f_1 t)" />
        <BlockMath math="y_2(t) = A \sin(2\pi f_2 t)" />
        <p>
          By the principle of superposition, the resultant displacement at the listener's ear is:
        </p>
        <BlockMath math="y(t) = y_1(t) + y_2(t) = A\left[ \sin(2\pi f_1 t) + \sin(2\pi f_2 t) \right]" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Application of the Sum-to-Product Trigonometric Identity
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Applying the standard trigonometric sum-to-product identity:
          </p>
          <BlockMath math="\sin C + \sin D = 2 \cos\left(\frac{C - D}{2}\right) \sin\left(\frac{C + D}{2}\right)" />
          <p className="text-xs sm:text-sm text-white/80">
            With <InlineMath math="C = 2\pi f_1 t" /> and <InlineMath math="D = 2\pi f_2 t" />, we find:
          </p>
          <BlockMath math="\frac{C - D}{2} = \pi(f_1 - f_2)t \quad \text{and} \quad \frac{C + D}{2} = \pi(f_1 + f_2)t" />
          <p className="text-xs sm:text-sm text-white/80">
            Substituting these into the resultant displacement yields:
          </p>
          <BlockMath math="y(t) = \left[ 2A \cos\left(\pi(f_1 - f_2)t\right) \right] \sin\left(\pi(f_1 + f_2)t\right)" />
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">
            Physical Decomposition into Carrier and Modulation Envelope:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
              <h5 className="text-sm font-bold text-cyan-300 font-heading">1. Rapid Carrier Oscillation</h5>
              <BlockMath math="\sin\left[2\pi\left(\frac{f_1 + f_2}{2}\right)t\right]" />
              <p className="text-xs text-white/70">
                A rapid acoustic oscillation at the average pitch <InlineMath math="f_{\text{avg}} = \frac{f_1 + f_2}{2}" />. This determines the musical note heard by the listener.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
              <h5 className="text-sm font-bold text-amber-300 font-heading">2. Slowly Modulated Envelope</h5>
              <BlockMath math="A_{\text{mod}}(t) = 2A \left| \cos\left[\pi(f_1 - f_2)t\right] \right|" />
              <p className="text-xs text-white/70">
                A slowly undulating amplitude envelope that periodically scales the volume of the carrier tone between <InlineMath math="0" /> and <InlineMath math="2A" />.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
          <h4 className="text-sm font-bold text-emerald-300 font-heading">
            Why the Beat Frequency is |f₁ - f₂| (The Factor-of-2 Proof)
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            A common student blunder is assuming the beat frequency is the frequency of the cosine term, <InlineMath math="\frac{f_1 - f_2}{2}" />.
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            Crucial Physical Fact: The human ear responds to acoustic <strong>intensity</strong> (energy flux), which is proportional to the square of amplitude: <InlineMath math="I \propto A_{\text{mod}}^2 \propto \cos^2[\pi(f_1 - f_2)t]" />.
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            Using the trigonometric power-reduction identity:
          </p>
          <BlockMath math="\cos^2[\pi(f_1 - f_2)t] = \frac{1 + \cos[2\pi(f_1 - f_2)t]}{2}" />
          <p className="text-xs sm:text-sm text-white/80">
            Both the positive peak (<InlineMath math="+2A" />) and negative peak (<InlineMath math="-2A" />) of the cosine envelope correspond to maximum displacement and therefore represent <strong>loudness maxima</strong>. Because the absolute value <InlineMath math="|\cos\theta|" /> reaches maximum twice per complete <InlineMath math="2\pi" /> cosine cycle, the loudness peaks at exactly twice the envelope frequency:
          </p>
          <BlockMath math="f_{\text{beat}} = 2 \times \left(\frac{|f_1 - f_2|}{2}\right) = |f_1 - f_2|" />
          <BlockMath math="T_{\text{beat}} = \frac{1}{|f_1 - f_2|}" />
        </div>
      </section>

      {/* Section 03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Conditions for Audible Beats
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>Close Frequencies (<InlineMath math="|f_1 - f_2| \le 10\text{ Hz}" />):</strong> Due to the persistence of hearing in the human auditory cortex (<InlineMath math="\sim 0.1\text{ s}" />), discrete waxing and waning can be distinguished by ear only when the beat frequency does not exceed roughly 10 Hz. If <InlineMath math="|f_1 - f_2| > 10\text{ Hz}" />, the individual loudness pulses blur together into a harsh, dissonant acoustic sensation.
          </li>
          <li>
            <strong>Superposition at the Observer:</strong> Both wave disturbances must reach the listener's eardrum simultaneously with approximately equal intensity.
          </li>
          <li>
            <strong>Comparable Amplitudes (<InlineMath math="A_1 \approx A_2" />):</strong> If <InlineMath math="A_1 = 100" /> and <InlineMath math="A_2 = 1" />, the resultant amplitude modulates only between 99 and 101 (a 1% change), which is imperceptible to human hearing. Deep modulation requires <InlineMath math="A_1 \sim A_2" />.
          </li>
        </ul>
      </section>

      {/* Section 04 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Tuning Fork Applications and Frequency Resolution
        </h2>
        <p>
          Beats provide an extraordinarily sensitive method for measuring unknown acoustic frequencies and tuning musical instruments.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">1. Loading a Fork with Wax</h4>
            <p className="text-xs sm:text-sm text-white/80">
              Attaching a tiny piece of wax to the prong of a tuning fork increases its effective vibrating mass and rotational inertia. From the mechanical oscillator relation <InlineMath math="f \propto \sqrt{k/m}" />, <strong>loading with wax strictly decreases the frequency of the fork</strong>:
            </p>
            <BlockMath math="f_{\text{loaded}} < f_{\text{original}}" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading">2. Filing / Shaving a Fork</h4>
            <p className="text-xs sm:text-sm text-white/80">
              Filing or scraping metal off the prong reduces the vibrating mass of the fork without significantly decreasing its elastic stiffness. Consequently, <strong>filing strictly increases the frequency of the fork</strong>:
            </p>
            <BlockMath math="f_{\text{filed}} > f_{\text{original}}" />
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Deducing Unknown Frequencies: The Two-Candidate Logic
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            If an unknown fork <InlineMath math="A" /> produces <InlineMath math="b" /> beats per second with a standard fork <InlineMath math="B" /> of known frequency <InlineMath math="f_B" />, two candidate values exist:
          </p>
          <BlockMath math="f_A = f_B + b \quad \text{or} \quad f_A = f_B - b" />
          <p className="text-xs sm:text-sm text-white/80">
            To determine which candidate is correct, load fork <InlineMath math="A" /> with wax (<InlineMath math="f_A \downarrow" />) and count the new beat frequency <InlineMath math="b'" />:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-white/80">
            <li>
              If the beat frequency <strong>decreases</strong> (<InlineMath math="b' < b" />), lowering <InlineMath math="f_A" /> moved it closer to <InlineMath math="f_B" />. Therefore, <InlineMath math="f_A" /> was originally higher: <InlineMath math="f_A = f_B + b" />.
            </li>
            <li>
              If the beat frequency <strong>increases</strong> (<InlineMath math="b' > b" />), lowering <InlineMath math="f_A" /> moved it further below <InlineMath math="f_B" />. Therefore, <InlineMath math="f_A" /> was originally lower: <InlineMath math="f_A = f_B - b" />.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 05: Comparison Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Beats vs. Spatial Interference: Fundamental Differences
        </h2>
        <div className="w-full overflow-x-auto rounded-xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-amber-400 font-heading">
                <th className="p-3.5">Physical Aspect</th>
                <th className="p-3.5">Spatial Interference</th>
                <th className="p-3.5">Acoustic Beats</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-sans">
              <tr>
                <td className="p-3.5 font-bold text-white">Source Frequencies</td>
                <td className="p-3.5">Strictly identical (<InlineMath math="f_1 = f_2" /> / coherent)</td>
                <td className="p-3.5 text-amber-300">Slightly different (<InlineMath math="f_1 \approx f_2" />, <InlineMath math="|f_1 - f_2| \le 10\text{ Hz}" />)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Observed Variation</td>
                <td className="p-3.5">Spatial: intensity varies with position <InlineMath math="x" /></td>
                <td className="p-3.5 text-amber-300">Temporal: intensity varies with time <InlineMath math="t" /> at a fixed <InlineMath math="x" /></td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Max/Min Distribution</td>
                <td className="p-3.5">Stationary spatial fringes / nodal lines</td>
                <td className="p-3.5 text-amber-300">Periodic waxing and waning at rate <InlineMath math="|f_1 - f_2|" /></td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Primary Mathematical Tool</td>
                <td className="p-3.5">Phasor addition at fixed <InlineMath math="\Delta\phi(x)" /></td>
                <td className="p-3.5 text-amber-300">Trigonometric sum-to-product identity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 06: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Acoustic Beats Laboratory & Audio Synthesizer
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Adjust the two tuning fork frequencies. Observe the resulting amplitude envelope modulation curve in real time, and press <strong>"Play Sound"</strong> to hear the acoustic beats through your device speakers.
        </p>

        <BeatsLab />
      </section>

      {/* Section 07: Final Chapter Conceptual Synthesis */}
      <section className="p-5 sm:p-7 rounded-3xl bg-gradient-to-r from-[#181106] via-[#120F1C] to-[#080B18] border border-amber-500/30 space-y-5 shadow-2xl">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading">
          <Sparkles className="w-6 h-6" />
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Chapter 14 Master Conceptual Synthesis: The Unified Architecture of Waves
          </h3>
        </div>

        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
          All phenomena in wave mechanics flow seamlessly from one unified physical framework:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-[10.5px] font-mono text-amber-400 uppercase font-bold">1. Transmission</span>
            <h5 className="font-bold text-white font-heading">Speed Is Invariant</h5>
            <p className="text-white/70">
              The transmission medium determines wave speed (<InlineMath math="v = \sqrt{E/\rho}" />), while the oscillating source dictates frequency (<InlineMath math="f" />). Wavelength adjusts automatically: <InlineMath math="\lambda = v/f" />.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-[10.5px] font-mono text-cyan-400 uppercase font-bold">2. Superposition</span>
            <h5 className="font-bold text-white font-heading">Linearity & Coherence</h5>
            <p className="text-white/70">
              Waves pass through one another without loss of identity. Counter-propagating waves create stationary <strong>standing waves</strong>; collinear waves of differing frequencies produce <strong>beats</strong>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/5 space-y-1">
            <span className="text-[10.5px] font-mono text-emerald-400 uppercase font-bold">3. Boundaries</span>
            <h5 className="font-bold text-white font-heading">Impedance Matching</h5>
            <p className="text-white/70">
              Rigid boundaries enforce <InlineMath math="y = 0" /> with a <InlineMath math="\pi" /> phase flip; free boundaries allow amplitude doubling with zero phase shift. Energy is conserved at every interface.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F]/80 border border-amber-500/20 text-xs sm:text-sm text-amber-200">
          <strong>Master Study Strategy for IISER IAT:</strong> Review all 6 modules thoroughly. When you feel confident in your conceptual and mathematical grasp of progressive waves, standing harmonics, and acoustic beats, proceed to the dedicated <strong>IMP Questions</strong> tab to test your numerical and problem-solving mastery under exam conditions.
        </div>

        {onComplete && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={onComplete}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-black font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-lg shadow-amber-950/60"
            >
              Complete Chapter 14 Detailed Read ✓
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
