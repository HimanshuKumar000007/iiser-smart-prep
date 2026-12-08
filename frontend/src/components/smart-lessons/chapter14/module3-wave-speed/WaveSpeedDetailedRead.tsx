import { InlineMath, BlockMath } from '../MathView';
import { WaveSpeedLab } from './WaveSpeedLab';
import { BookOpen, Compass, Zap } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function WaveSpeedDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 03</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          The Speed of a Travelling Wave
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          The physical origin of wave velocity, dynamic segment derivation for transverse strings, Newton's isothermal error, Laplace's adiabatic correction, and temperature scaling in ideal gases.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Physical Origin of Wave Speed: Elasticity vs. Inertia
        </h2>
        <p>
          A cornerstone of classical wave mechanics is that the speed of propagation <InlineMath math="v" /> of any mechanical wave is determined <strong>exclusively by the intrinsic properties of the medium</strong> through which it travels, and is independent of the amplitude, frequency, or wavelength set by the generating source.
        </p>
        <p>
          Fundamentally, wave speed represents the speed at which a local disturbance is communicated from one particle to the next. This rate depends on a universal competition between two physical factors:
        </p>
        <BlockMath math="v = \sqrt{\frac{\text{Elastic Restoring Factor}}{\text{Inertial Factor}}}" />
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>The Elastic Factor:</strong> Measures how strongly and rapidly the displaced medium attempts to return to equilibrium. Stronger restoring forces accelerate neighbor-to-neighbor momentum transfer, increasing wave speed.
          </li>
          <li>
            <strong>The Inertial Factor:</strong> Measures the medium's resistance to acceleration. Heavier, denser media require greater impulse to attain a given velocity, slowing down wave propagation.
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
          Wave Speed on a Stretched String: Step-by-Step Derivation
        </h2>
        <p>
          Consider a small transverse pulse travelling to the right with speed <InlineMath math="v" /> along a flexible string under tension <InlineMath math="F_T" /> and having linear mass density <InlineMath math="\mu" /> (mass per unit length, in kg/m).
        </p>
        <p>
          To analyze the transverse dynamics, transform into a reference frame moving alongside the pulse at velocity <InlineMath math="v" />. In this moving frame, the pulse appears stationary, while the string moves past it from right to left at speed <InlineMath math="v" />.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Mathematical Derivation from Curved Segment Equilibrium
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Consider a tiny circular arc of the string at the crest of the pulse, subtending a small angle <InlineMath math="\Delta\theta" /> at its center of curvature with radius <InlineMath math="R" />. The arc length of this element is:
          </p>
          <BlockMath math="\Delta l = R \Delta\theta" />
          <p className="text-xs sm:text-sm text-white/80">
            The mass of this small element is:
          </p>
          <BlockMath math="\Delta m = \mu \Delta l = \mu R \Delta\theta" />
          <p className="text-xs sm:text-sm text-white/80">
            Tension forces of magnitude <InlineMath math="F_T" /> act tangentially at both ends of the arc. The horizontal components cancel by symmetry, while the downward radial components add toward the center of curvature:
          </p>
          <BlockMath math="F_{\text{radial}} = 2 F_T \sin\left(\frac{\Delta\theta}{2}\right)" />
          <p className="text-xs sm:text-sm text-white/80">
            In the small-angle limit (<InlineMath math="\sin\alpha \approx \alpha" />), <InlineMath math="\sin(\Delta\theta/2) \approx \Delta\theta/2" />:
          </p>
          <BlockMath math="F_{\text{radial}} \approx 2 F_T \left(\frac{\Delta\theta}{2}\right) = F_T \Delta\theta" />
          <p className="text-xs sm:text-sm text-white/80">
            This net radial tension force provides the centripetal force required to keep the string element of mass <InlineMath math="\Delta m" /> moving along the circular path of radius <InlineMath math="R" /> at speed <InlineMath math="v" />:
          </p>
          <BlockMath math="F_{\text{centripetal}} = \frac{\Delta m \cdot v^2}{R} = \frac{(\mu R \Delta\theta) v^2}{R} = \mu v^2 \Delta\theta" />
          <p className="text-xs sm:text-sm text-white/80">
            Equating the restoring tension force to the required centripetal force:
          </p>
          <BlockMath math="F_T \Delta\theta = \mu v^2 \Delta\theta \implies F_T = \mu v^2" />
          <p className="text-xs sm:text-sm text-amber-300 font-semibold text-center">
            Solving for the wave speed yields the fundamental string formula:
          </p>
          <BlockMath math="v = \sqrt{\frac{F_T}{\mu}}" />
        </div>

        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
          <h4 className="text-sm font-bold text-sky-400 font-heading">Parametric Scaling Laws for Strings</h4>
          <p className="text-xs text-white/80">
            For a solid cylindrical wire of radius <InlineMath math="r" /> and volumetric density <InlineMath math="\rho" />, the linear mass density is <InlineMath math="\mu = \pi r^2 \rho" />. Substituting this into the wave speed formula gives:
          </p>
          <BlockMath math="v = \sqrt{\frac{F_T}{\pi r^2 \rho}} = \frac{1}{r}\sqrt{\frac{F_T}{\pi \rho}}" />
          <p className="text-xs text-white/70">
            Wave speed is inversely proportional to wire radius (<InlineMath math="v \propto 1/r" />) and inversely proportional to the square root of volumetric density (<InlineMath math="v \propto 1/\sqrt{\rho}" />). Doubling the wire radius halves the wave speed at constant tension.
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
          Sound Speed in Fluids: Newton's Formula and Laplace's Correction
        </h2>
        <p>
          In a fluid (liquid or gas), longitudinal sound waves propagate via volumetric compression and expansion. The general hydrodynamic speed is governed by the medium's <strong>bulk modulus of elasticity</strong> <InlineMath math="B" /> and mass density <InlineMath math="\rho" />:
        </p>
        <BlockMath math="v = \sqrt{\frac{B}{\rho}}" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              1. Newton's Isothermal Formula (Historical Flaw)
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              Sir Isaac Newton assumed that sound compressions and rarefactions occur so slowly that heat flows freely between adjacent regions, keeping temperature constant (<InlineMath math="T = \text{const}" />). For an isothermal ideal gas:
            </p>
            <BlockMath math="PV = \text{const} \implies P\Delta V + V\Delta P = 0 \implies B_T = -\frac{\Delta P}{\Delta V/V} = P" />
            <p className="text-xs text-white/70">
              Newton's formula predicted:
            </p>
            <BlockMath math="v_{\text{Newton}} = \sqrt{\frac{P}{\rho}} \approx \sqrt{\frac{1.013 \times 10^5\text{ Pa}}{1.293\text{ kg/m}^3}} \approx 280\text{ m/s}" />
            <p className="text-xs text-rose-300">
              Experimental sound speed in air at 0 °C is 331 m/s. Newton's prediction was roughly 15% too low!
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-2">
            <h4 className="text-sm font-bold text-emerald-300 font-heading">
              2. Laplace's Adiabatic Correction (The Breakthrough)
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              In 1816, Pierre-Simon Laplace realized that acoustic oscillations occur at hundreds or thousands of cycles per second. Compression and rarefaction succeed each other in fractions of a millisecond—far too rapidly for heat conduction to occur across half a wavelength (<InlineMath math="\lambda/2" />).
            </p>
            <p className="text-xs sm:text-sm text-white/80">
              Therefore, acoustic wave propagation is strictly <strong>adiabatic</strong> (<InlineMath math="P V^\gamma = \text{const}" />):
            </p>
            <BlockMath math="B_S = \gamma P" />
            <p className="text-xs text-white/70">
              Laplace's corrected formula:
            </p>
            <BlockMath math="v_{\text{Laplace}} = \sqrt{\frac{\gamma P}{\rho}} = \sqrt{\gamma} \cdot v_{\text{Newton}}" />
            <p className="text-xs text-emerald-300 font-bold">
              For diatomic air (<InlineMath math="\gamma = 1.40" />): <InlineMath math="v = \sqrt{1.40} \times 280\text{ m/s} \approx 331.3\text{ m/s}" />, achieving exact agreement with experiment!
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-2">
          <h4 className="text-sm font-bold text-amber-300 font-heading">
            Ideal Gas Formulation
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Applying the ideal gas equation of state <InlineMath math="P = \frac{\rho R T}{M}" />, where <InlineMath math="M" /> is the molar mass in kg/mol and <InlineMath math="T" /> is the absolute temperature in kelvin:
          </p>
          <BlockMath math="v = \sqrt{\frac{\gamma R T}{M}}" />
          <p className="text-xs sm:text-sm text-white/80">
            Crucial Physical Takeaway: At constant temperature, altering the static pressure of a gas has <strong>zero effect</strong> on the speed of sound! Because <InlineMath math="P \propto \rho" /> at constant <InlineMath math="T" />, the ratio <InlineMath math="P/\rho = RT/M" /> remains perfectly invariant.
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
          Temperature Dependence of Sound Speed
        </h2>
        <p>
          From the ideal gas relation <InlineMath math="v = \sqrt{\gamma R T / M}" />, the speed of sound is directly proportional to the square root of the absolute temperature in kelvin:
        </p>
        <BlockMath math="v \propto \sqrt{T}" />
        <p>
          Comparing the speed of sound <InlineMath math="v_t" /> at Celsius temperature <InlineMath math="t\ (^\circ\text{C})" /> to the speed <InlineMath math="v_0" /> at <InlineMath math="0\ ^\circ\text{C}\ (273.15\text{ K})" />:
        </p>
        <BlockMath math="\frac{v_t}{v_0} = \sqrt{\frac{273.15 + t}{273.15}} = \left(1 + \frac{t}{273.15}\right)^{1/2}" />
        <p>
          Using the binomial approximation <InlineMath math="(1 + x)^{1/2} \approx 1 + \frac{1}{2}x" /> valid for small Celsius temperatures (<InlineMath math="|t| \ll 273" />):
        </p>
        <BlockMath math="v_t \approx v_0 \left(1 + \frac{t}{546.3}\right) = v_0 + \left(\frac{v_0}{546.3}\right)t" />
        <p>
          Substituting <InlineMath math="v_0 \approx 331.3\text{ m/s}" />:
        </p>
        <BlockMath math="v_t \approx 331.3 + 0.61\,t \quad (\text{m/s})" />
        <p className="text-xs sm:text-sm text-emerald-300 font-semibold">
          For every 1 °C increase in ambient air temperature, the speed of sound increases by approximately 0.61 m/s.
        </p>
      </section>

      {/* Section 05 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Physical Comparisons Across States of Matter
        </h2>
        <p>
          A common paradox for physics students is: <em>If sound speed is inversely proportional to density (<InlineMath math="v \propto 1/\sqrt{\rho}" />), why does sound travel fastest in solids and slowest in gases?</em>
        </p>
        <p>
          The resolution lies in the elastic moduli:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
          <li>
            <strong>In Solids:</strong> Interatomic chemical bonds are extremely stiff. Young's modulus of steel (<InlineMath math="Y \approx 2 \times 10^{11}\text{ Pa}" />) is approximately <InlineMath math="2 \times 10^6" /> times greater than the atmospheric pressure of air! Even though the density of steel (<InlineMath math="\approx 7800\text{ kg/m}^3" />) is <InlineMath math="6000" /> times that of air, the astronomical stiffness vastly dominates:
            <BlockMath math="v_{\text{solid}} = \sqrt{\frac{Y}{\rho}} \approx 5100\text{ m/s (Steel)}" />
          </li>
          <li>
            <strong>In Liquids:</strong> Water possesses bulk modulus <InlineMath math="B \approx 2.2 \times 10^9\text{ Pa}" /> and density <InlineMath math="1000\text{ kg/m}^3" />:
            <BlockMath math="v_{\text{liquid}} = \sqrt{\frac{B}{\rho}} \approx 1480\text{ m/s (Water)}" />
          </li>
          <li>
            <strong>In Gases:</strong> Weak intermolecular forces yield small bulk moduli (<InlineMath math="B_S \approx 1.4 \times 10^5\text{ Pa}" />):
            <BlockMath math="v_{\text{gas}} = \sqrt{\frac{\gamma P}{\rho}} \approx 340\text{ m/s (Air at 20 °C)}" />
          </li>
        </ul>
        <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 text-center font-mono text-xs text-amber-300">
          General Speed Hierarchy: v(solids) &gt; v(liquids) &gt; v(gases)
        </div>
      </section>

      {/* Section 06: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Propagation Speed Simulator
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Experiment with string tension, linear density, gas composition, and temperature. Observe the real-time calculated speeds and visual pulse transit across the track.
        </p>

        <WaveSpeedLab />
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 03 Summary & Essential Takeaways
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Governing Balance:</strong> Wave speed is always <InlineMath math="v = \sqrt{\text{Elastic Factor} / \text{Inertial Factor}}" />.
          </li>
          <li>
            <strong>String Formula:</strong> <InlineMath math="v = \sqrt{F_T / \mu} = \frac{1}{r}\sqrt{F_T / (\pi \rho)}" />.
          </li>
          <li>
            <strong>Laplace's Adiabatic Law:</strong> Sound compressions in gases are adiabatic (<InlineMath math="B_S = \gamma P" />), resulting in <InlineMath math="v = \sqrt{\gamma P / \rho} = \sqrt{\gamma RT / M}" />.
          </li>
          <li>
            <strong>Pressure Invariance:</strong> Changing atmospheric pressure at constant temperature causes zero change in sound speed because <InlineMath math="P/\rho" /> remains constant.
          </li>
          <li>
            <strong>Absolute Temperature Rule:</strong> Sound speed scales as <InlineMath math="v \propto \sqrt{T}" /> with temperature in kelvin.
          </li>
          <li>
            <strong>State Hierarchy:</strong> Sound travels fastest in solids (<InlineMath math="\sim 5000\text{ m/s}" />) because enormous interatomic bond stiffness overcomes their higher mass density.
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 04: Principle of Superposition →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
