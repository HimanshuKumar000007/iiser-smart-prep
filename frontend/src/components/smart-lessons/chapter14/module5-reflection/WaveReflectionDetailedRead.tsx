import { InlineMath, BlockMath } from '../MathView';
import { WaveReflectionLab } from './WaveReflectionLab';
import { BookOpen, Compass, Zap } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function WaveReflectionDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 05</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Reflection and Transmission of Waves
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          Boundary value problems, phase inversion at rigid boundaries, free-end behavior, transmission across string junctions, wave impedance matching, and acoustic echoes.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Physical Meaning of Wave Reflection
        </h2>
        <p>
          When a travelling mechanical wave reaches the boundary of its medium—such as the end of a string attached to a wall, or the junction between two dissimilar ropes—it cannot continue propagating in the same manner.
        </p>
        <p>
          Depending on the mechanical impedance and physical constraints imposed at the boundary:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>Total Reflection:</strong> If the boundary cannot absorb or transmit energy (e.g., an infinitely rigid wall or an ideal free end), 100% of the incident wave energy is reflected back into the original medium with reversed propagation velocity (<InlineMath math="-v" />).
          </li>
          <li>
            <strong>Partial Reflection and Transmission:</strong> If the wave encounters a junction between two media with differing linear densities or elasticities, the incident energy partitions into a <em>reflected wave</em> travelling backward and a <em>transmitted wave</em> continuing forward.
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
          Fixed-End Reflection: The Origin of the π Phase Reversal
        </h2>
        <p>
          Consider a taut string clamped rigidly to an immovable solid post at <InlineMath math="x = 0" />.
        </p>
        <p>
          Because the post is rigidly immobilized, the boundary condition for all time <InlineMath math="t" /> is strictly:
        </p>
        <BlockMath math="y_{\text{total}}(0, t) = y_{\text{incident}}(0, t) + y_{\text{reflected}}(0, t) = 0" />
        <p>
          This requires that at the fixed boundary:
        </p>
        <BlockMath math="y_{\text{reflected}}(0, t) = -y_{\text{incident}}(0, t)" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-3">
          <h4 className="text-sm font-bold text-rose-300 font-heading">
            Newtonian Reaction Dynamics at a Clamped Support
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Why does the reflected pulse invert?
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            As an upward transverse crest arrives at the fixed post, the string pulls upward on the post. According to Newton's third law of motion, the post exerts an equal and opposite downward reactionary force on the end of the string.
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            Because the post cannot move, this downward reactionary force jerks the adjacent string segment violently downward, generating an inverted (downward) trough that travels backward along the string.
          </p>
          <BlockMath math="y_{\text{ref}}(x, t) = -A \sin(-kx - \omega t) = A \sin(kx + \omega t + \pi)" />
          <p className="text-xs sm:text-sm text-rose-200 font-semibold text-center">
            Conclusion: Reflection from a rigid/denser boundary introduces an instantaneous phase shift of exactly π radians (180°), inverting crests into troughs.
          </p>
        </div>
      </section>

      {/* Section 03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Free-End Reflection: Zero Phase Shift
        </h2>
        <p>
          Now consider the opposite extreme: the end of the string is tied to a small, massless, frictionless ring that is free to slide up and down a vertical frictionless rod.
        </p>
        <p>
          Because the ring is massless and frictionless, it cannot support any transverse shear force from the string. The vertical component of tension at the free end must vanish identically:
        </p>
        <BlockMath math="F_{T,y} = F_T \left.\frac{\partial y}{\partial x}\right|_{x=0} = 0 \implies \left.\frac{\partial y}{\partial x}\right|_{x=0} = 0" />
        <p>
          For the total spatial derivative <InlineMath math="\left[\frac{\partial y_{\text{inc}}}{\partial x} + \frac{\partial y_{\text{ref}}}{\partial x}\right]" /> to vanish at <InlineMath math="x = 0" />, the reflected wave must have the identical mathematical sign and phase as the incident wave:
        </p>
        <BlockMath math="y_{\text{ref}}(x, t) = A \sin(kx + \omega t)" />

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
          <h4 className="text-sm font-bold text-emerald-300 font-heading">
            Amplitude Doubling at an Open Boundary
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            As the crest reaches the free boundary, it experiences no restraining downward force. The upward momentum of the string elements causes the ring to overshoot to twice the incident amplitude:
          </p>
          <BlockMath math="y_{\text{total}}(0, t) = y_{\text{inc}}(0, t) + y_{\text{ref}}(0, t) = 2A" />
          <p className="text-xs sm:text-sm text-emerald-200 font-semibold">
            Conclusion: Reflection from an open/rarer boundary undergoes zero phase shift (<InlineMath math="\Delta\phi = 0" />). An upright crest reflects back as an upright crest!
          </p>
        </div>
      </section>

      {/* Section 04 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Reflection and Transmission Across a String Junction
        </h2>
        <p>
          Consider two semi-infinite strings spliced together at <InlineMath math="x = 0" /> under uniform tension <InlineMath math="F_T" />:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-white/80">
          <li>String 1 (<InlineMath math="x < 0" />): linear density <InlineMath math="\mu_1" />, wave speed <InlineMath math="v_1 = \sqrt{F_T/\mu_1}" /></li>
          <li>String 2 (<InlineMath math="x > 0" />): linear density <InlineMath math="\mu_2" />, wave speed <InlineMath math="v_2 = \sqrt{F_T/\mu_2}" /></li>
        </ul>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Boundary Matching Conditions at x = 0
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            At the splice (<InlineMath math="x = 0" />), two physical continuity conditions must hold simultaneously:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-white/80">
            <li>
              <strong>Continuity of Displacement:</strong> The string cannot tear apart.
              <BlockMath math="y_{\text{inc}}(0,t) + y_{\text{ref}}(0,t) = y_{\text{trans}}(0,t) \implies A_{\text{inc}} + A_{\text{ref}} = A_{\text{trans}}" />
            </li>
            <li>
              <strong>Continuity of Transverse Slope:</strong> The knot is massless, so net transverse force must vanish (no kink):
              <BlockMath math="\left.\frac{\partial y_{\text{inc}}}{\partial x}\right|_{0} + \left.\frac{\partial y_{\text{ref}}}{\partial x}\right|_{0} = \left.\frac{\partial y_{\text{trans}}}{\partial x}\right|_{0} \implies k_1 A_{\text{inc}} - k_1 A_{\text{ref}} = k_2 A_{\text{trans}}" />
            </li>
          </ol>
          <p className="text-xs sm:text-sm text-white/80">
            Since <InlineMath math="k_1 = \omega/v_1" /> and <InlineMath math="k_2 = \omega/v_2" />, solving this linear system yields:
          </p>
          <BlockMath math="A_{\text{ref}} = \left(\frac{v_2 - v_1}{v_1 + v_2}\right) A_{\text{inc}}" />
          <BlockMath math="A_{\text{trans}} = \left(\frac{2v_2}{v_1 + v_2}\right) A_{\text{inc}}" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">Light to Heavy String (μ₁ &lt; μ₂ ⟹ v₂ &lt; v₁)</h4>
            <p className="text-xs text-white/80">
              Because <InlineMath math="v_2 < v_1" />, the numerator <InlineMath math="(v_2 - v_1) < 0" />:
            </p>
            <BlockMath math="A_{\text{ref}} < 0 \quad (\text{Phase shift } \pi \text{ rad})" />
            <p className="text-xs text-white/70">
              The junction acts like a partial fixed end. The reflected pulse is inverted, while the transmitted pulse is upright.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-cyan-400 font-heading">Heavy to Light String (μ₁ &gt; μ₂ ⟹ v₂ &gt; v₁)</h4>
            <p className="text-xs text-white/80">
              Because <InlineMath math="v_2 > v_1" />, the numerator <InlineMath math="(v_2 - v_1) > 0" />:
            </p>
            <BlockMath math="A_{\text{ref}} > 0 \quad (\text{Phase shift } 0 \text{ rad})" />
            <p className="text-xs text-white/70">
              The junction acts like a partial free end. Both the reflected and transmitted pulses remain upright!
            </p>
          </div>
        </div>
      </section>

      {/* Section 05 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Acoustic Echoes and Boundary Reflection of Sound
        </h2>
        <p>
          When sound waves strike a rigid obstacle (such as a cliff face, concrete wall, or closed pipe end), the longitudinal displacement of air particles is constrained to zero (<InlineMath math="s = 0" />).
        </p>
        <p>
          However, because acoustic overpressure is proportional to the negative spatial gradient of displacement (<InlineMath math="\Delta P = -B \partial s/\partial x" />), a displacement node corresponds to a <strong>pressure antinode</strong>! Consequently, an acoustic compression reflects from a rigid wall as an <strong>enhanced compression without phase inversion in pressure</strong>.
        </p>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
          <h4 className="text-sm font-bold text-amber-300 font-heading">The 17.2-Meter Echo Rule</h4>
          <p className="text-xs sm:text-sm text-white/80">
            The human brain requires a temporal separation of at least <InlineMath math="\Delta t \approx 0.1\text{ s}" /> (the physiological persistence of hearing) to perceive a reflected sound as a distinct echo rather than a continuous prolongation (reverberation).
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            For sound travelling at <InlineMath math="v \approx 344\text{ m/s}" /> (air at 20 °C) over round-trip distance <InlineMath math="2d" />:
          </p>
          <BlockMath math="2d = v \cdot \Delta t \implies d_{\min} = \frac{v \cdot \Delta t}{2} = \frac{344 \times 0.1}{2} = 17.2\text{ meters}" />
          <p className="text-xs text-white/70">
            To hear a distinct echo, the reflecting surface must be situated at least 17.2 meters away from the source.
          </p>
        </div>
      </section>

      {/* Section 06: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Boundary Reflection Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Select between Fixed End, Free End, Light-to-Heavy, and Heavy-to-Light junction presets. Trigger pulses to observe boundary phase inversions and transmitted wavefronts in real time.
        </p>

        <WaveReflectionLab />
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 05 Summary & Essential Takeaways
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Fixed End:</strong> Enforces <InlineMath math="y = 0" />. Transverse reactionary force causes a <InlineMath math="\pi" /> radian (<InlineMath math="180^\circ" />) phase reversal.
          </li>
          <li>
            <strong>Free End:</strong> Enforces zero transverse shear (<InlineMath math="\partial y/\partial x = 0" />). Undergoes zero phase shift; amplitude doubles to <InlineMath math="2A" /> at the boundary.
          </li>
          <li>
            <strong>Junction Coefficients:</strong> <InlineMath math="A_{\text{ref}} = \frac{v_2 - v_1}{v_1 + v_2} A_{\text{inc}}" /> and <InlineMath math="A_{\text{trans}} = \frac{2v_2}{v_1 + v_2} A_{\text{inc}}" />.
          </li>
          <li>
            <strong>Denser Medium Rule:</strong> Reflection from a denser/stiffer medium (<InlineMath math="v_2 < v_1" />) always inverts the pulse (<InlineMath math="A_{\text{ref}} < 0" />).
          </li>
          <li>
            <strong>Transmission Invariance:</strong> The transmitted pulse is <em>always upright</em> (<InlineMath math="A_{\text{trans}} > 0" />) regardless of medium densities.
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 06: Beats & Acoustic Superposition →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
