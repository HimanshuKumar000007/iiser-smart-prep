import { InlineMath, BlockMath } from '../MathView';
import { WaveMotionLab } from './WaveMotionLab';
import { BookOpen, Sparkles, AlertCircle, Compass, Zap } from 'lucide-react';

interface Props {
  onNext?: () => void;
}

export function TransverseLongitudinalDetailedRead({ onNext }: Props) {
  return (
    <article className="w-full mx-auto space-y-8 sm:space-y-12 text-white/90 font-sans leading-relaxed">
      {/* Module Title Header */}
      <header className="space-y-3 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
          <span>Module 01</span>
          <span>•</span>
          <span>Class 11 Foundations to IISER IAT Mastery</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Transverse and Longitudinal Waves
        </h1>
        <p className="text-sm sm:text-base text-white/70 max-w-3xl font-sans">
          The physical nature of mechanical disturbances, momentum and energy transport without bulk matter displacement, elastic restoring forces, polarization, and acoustic pressure-density oscillations.
        </p>
      </header>

      {/* Section 01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          The Nature of Wave Motion
        </h2>
        <p>
          A wave is a self-sustaining disturbance in a physical medium (or in a field) that propagates from one point to another, transporting <strong>energy</strong> and <strong>momentum</strong> over macroscopic distances without any permanent bulk transport of matter.
        </p>
        <p>
          When you pluck a guitar string or drop a pebble into a calm pond, the individual particles of the medium oscillate about their local equilibrium positions. No single water molecule travels from the center of the lake to the shoreline; rather, each molecule imparts momentum and elastic strain energy to its neighboring molecules via intermolecular forces, causing the disturbance itself to travel forward.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Two Fundamental Prerequisites for Mechanical Wave Propagation
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            For a mechanical wave to transmit through any material continuum, the medium must possess two indispensable physical properties:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80">
            <li>
              <strong>Elasticity (Restoring Force):</strong> When medium particles are displaced from their equilibrium positions, internal restoring forces must act to pull them back toward equilibrium. In a stretched string, this is provided by mechanical tension <InlineMath math="F_T" />; in fluids and gases, by the bulk modulus of elasticity <InlineMath math="B" />.
            </li>
            <li>
              <strong>Inertia (Kinetic Energy Storage):</strong> The medium particles must possess mass density <InlineMath math="\rho" /> (or linear density <InlineMath math="\mu" />) so that returning particles overshoot their equilibrium positions, converting potential energy back into kinetic energy and sustaining continuous periodic motion.
            </li>
          </ul>
        </div>

        <p>
          Because mechanical waves fundamentally rely on particle collisions and intermolecular elastic bonds to transmit strain, they <strong>cannot propagate through a vacuum</strong>. In contrast, electromagnetic waves (light, radio, X-rays) do not require a material medium; they propagate through vacuum as mutually sustaining, oscillating electric and magnetic fields governed by Maxwell's equations with speed <InlineMath math="c = 1/\sqrt{\mu_0 \varepsilon_0} \approx 3 \times 10^8\text{ m/s}" />.
        </p>
      </section>

      {/* Section 02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Transverse Waves
        </h2>
        <p>
          A mechanical wave is classified as <strong>transverse</strong> when the constituent particles of the medium oscillate in a direction <em>strictly perpendicular</em> (at right angles) to the direction of wave propagation.
        </p>
        <p>
          A familiar physical example is a taut string fixed at one end and shaken up and down at the other. While the disturbance travels horizontally along the string (<InlineMath math="+x" />), each string element moves strictly vertically (<InlineMath math="\pm y" />).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-amber-400 font-heading">Crest and Trough Anatomy</h4>
            <p className="text-xs text-white/70">
              The point of maximum positive elevation above the undisturbed equilibrium line is termed the <strong>crest</strong> (elevation <InlineMath math="+A" />). The point of maximum negative depression below equilibrium is termed the <strong>trough</strong> (depression <InlineMath math="-A" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/5 space-y-2">
            <h4 className="text-sm font-bold text-sky-400 font-heading">Wavelength and Period</h4>
            <p className="text-xs text-white/70">
              The spatial distance between two successive crests or two successive troughs is the <strong>wavelength</strong> (<InlineMath math="\lambda" />). The temporal interval required for one complete oscillation at any given position is the <strong>time period</strong> (<InlineMath math="T = 1/f" />).
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-purple-500/20 space-y-2">
          <h4 className="text-sm font-bold text-purple-300 font-heading">
            Polarization: The Signature Property of Transverse Waves
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            Because transverse oscillations occur in a plane perpendicular to the propagation axis, there are infinitely many possible transverse directions. For instance, if a wave propagates along the <InlineMath math="z" />-axis, particle oscillations can occur along the <InlineMath math="x" />-axis, the <InlineMath math="y" />-axis, or any linear combination thereof.
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            When all particle oscillations are confined to a single geometric plane containing the propagation axis, the wave is said to be <strong>linearly polarized</strong>. <em>Polarization is a property unique to transverse waves.</em> Longitudinal waves cannot be polarized because their oscillations are strictly collinear with the propagation vector.
          </p>
        </div>

        <p className="text-xs text-white/60 italic">
          <strong>Note on Water Waves:</strong> Surface ripples on water are often cited as transverse waves, but detailed hydrodynamic analysis reveals that surface fluid particles execute two-dimensional elliptical orbits. The motion combines transverse vertical displacement with longitudinal horizontal displacement, tapering off exponentially with depth.
        </p>
      </section>

      {/* Section 03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Longitudinal Waves
        </h2>
        <p>
          A wave is classified as <strong>longitudinal</strong> when the constituent particles of the medium oscillate <em>parallel (collinear)</em> to the direction of wave propagation.
        </p>
        <p>
          The primary exemplar of longitudinal waves is sound propagating through air or liquid. As a tuning fork prong vibrates outward, it pushes neighboring air molecules forward, creating a region of elevated particle density and pressure known as a <strong>compression</strong>. When the prong retracts inward, it leaves behind an expanded region of reduced particle density and pressure known as a <strong>rarefaction</strong>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-3">
          <h4 className="text-sm font-bold text-emerald-300 font-heading">
            Phase Difference Between Displacement and Pressure Waves
          </h4>
          <p className="text-xs sm:text-sm text-white/80">
            A critical concept in acoustics is that sound can be represented either as a <strong>displacement wave</strong> <InlineMath math="s(x,t)" /> or as an <strong>excess pressure disturbance</strong> <InlineMath math="\Delta P(x,t)" />.
          </p>
          <p className="text-xs sm:text-sm text-white/80">
            Consider a longitudinal displacement wave:
          </p>
          <BlockMath math="s(x,t) = s_0 \sin(kx - \omega t)" />
          <p className="text-xs sm:text-sm text-white/80">
            A small volumetric element of air with resting thickness <InlineMath math="\Delta x" /> and cross-sectional area <InlineMath math="A" /> has initial volume <InlineMath math="V = A \Delta x" />. Upon deformation, its spatial strain is <InlineMath math="\frac{\Delta V}{V} = \frac{\partial s}{\partial x}" />. From the definition of the bulk modulus of elasticity <InlineMath math="B = -\frac{\Delta P}{\Delta V / V}" />, the acoustic overpressure is:
          </p>
          <BlockMath math="\Delta P(x,t) = -B \frac{\partial s}{\partial x} = -B \left[ s_0 k \cos(kx - \omega t) \right] = -\Delta P_0 \cos(kx - \omega t)" />
          <p className="text-xs sm:text-sm text-white/80">
            Using trigonometric identities, this can be written as:
          </p>
          <BlockMath math="\Delta P(x,t) = \Delta P_0 \sin\left(kx - \omega t - \frac{\pi}{2}\right)" />
          <p className="text-xs sm:text-sm text-emerald-200 font-semibold">
            Fundamental Acoustic Theorem: The pressure disturbance wave and the particle displacement wave are 90° (<InlineMath math="\pi/2" /> radians) out of phase. At positions where medium particles experience zero displacement (equilibrium crossing), the pressure gradient and acoustic overpressure are at their absolute maximum or minimum!
          </p>
        </div>
      </section>

      {/* Section 04: Comparison Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Transverse vs. Longitudinal Waves: Scientific Comparison
        </h2>
        <div className="w-full overflow-x-auto rounded-xl border border-white/10 bg-[#080C1F]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[550px]">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-amber-400 font-heading">
                <th className="p-3.5">Physical Parameter</th>
                <th className="p-3.5">Transverse Waves</th>
                <th className="p-3.5">Longitudinal Waves</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-sans">
              <tr>
                <td className="p-3.5 font-bold text-white">Particle Oscillation Direction</td>
                <td className="p-3.5">Perpendicular (<InlineMath math="\perp" />) to wave propagation</td>
                <td className="p-3.5">Parallel (<InlineMath math="\parallel" />) to wave propagation</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Waveform Manifestation</td>
                <td className="p-3.5">Alternating Crests and Troughs</td>
                <td className="p-3.5">Alternating Compressions and Rarefactions</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Medium Elasticity Required</td>
                <td className="p-3.5">Shear Modulus (<InlineMath math="G" />) or Tension (<InlineMath math="F_T" />)</td>
                <td className="p-3.5">Bulk Modulus (<InlineMath math="B" /> / Volume Elasticity)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Fluid Bulk Propagation</td>
                <td className="p-3.5 text-rose-300">Cannot propagate in bulk fluids (since <InlineMath math="G = 0" />)</td>
                <td className="p-3.5 text-emerald-300">Propagates easily in gases, liquids, and solids</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Polarization Capability</td>
                <td className="p-3.5 text-emerald-300">Can be linearly, circularly, or elliptically polarized</td>
                <td className="p-3.5 text-rose-300">Cannot be polarized under any circumstances</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Density & Pressure Variation</td>
                <td className="p-3.5">Constant throughout homogeneous medium</td>
                <td className="p-3.5">Periodic local fluctuations (<InlineMath math="\pm\Delta P, \pm\Delta\rho" />)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Canonical Examples</td>
                <td className="p-3.5">Plucked strings, electromagnetic waves (light, radio)</td>
                <td className="p-3.5">Audible sound in air/water, seismic P-waves</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 05: Interactive Lab */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Interactive Wave Motion Dynamics Laboratory
        </h2>
        <p className="text-xs sm:text-sm text-white/70">
          Toggle between transverse and longitudinal modes. Observe how individual medium particles oscillate about stationary equilibrium coordinates, while the wave profile advances continuously.
        </p>

        <WaveMotionLab />
      </section>

      {/* Section 06: Core Conceptual Misconceptions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Common Conceptual Misunderstandings Clarified
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Misconception 1: Sound waves push air molecules across the room
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              When someone speaks to you from 10 meters away, the air molecules next to their vocal cords do not travel to your ear canal. Individual air molecules vibrate back and forth across tiny microscopic amplitudes (often less than <InlineMath math="10^{-7}\text{ m}" />). Only the acoustic pressure pulse and kinetic energy propagate across the 10-meter distance.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-1.5">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Misconception 2: Transverse sound waves can exist in deep ocean water
            </h4>
            <p className="text-xs sm:text-sm text-white/80">
              Fluids (liquids and gases) have zero static shear modulus (<InlineMath math="G = 0" />) because layers of fluid slide freely past one another without sustaining elastic shear stresses. Consequently, transverse mechanical shear waves <em>cannot</em> propagate through the bulk of water. Only longitudinal compression waves can travel through the ocean interior.
            </p>
          </div>
        </div>
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F142A] to-[#0A0D1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Module 01 Summary & Essential Takeaways
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-white/80 font-sans">
          <li>
            <strong>Wave Essence:</strong> Transfer of energy and momentum through space via local coupled oscillations, with zero net bulk matter displacement.
          </li>
          <li>
            <strong>Medium Requirements:</strong> Mechanical waves require an <em>elastic restoring mechanism</em> (tension <InlineMath math="F_T" /> or bulk modulus <InlineMath math="B" />) and <em>inertia</em> (mass density <InlineMath math="\rho" />).
          </li>
          <li>
            <strong>Transverse Waves:</strong> Particle motion <InlineMath math="\perp" /> wave propagation. Features crests/troughs and can be polarized. Requires shear rigidity (solids or stretched strings).
          </li>
          <li>
            <strong>Longitudinal Waves:</strong> Particle motion <InlineMath math="\parallel" /> wave propagation. Features compressions/rarefactions and cannot be polarized. Propagates in solids, liquids, and gases.
          </li>
          <li>
            <strong>Acoustic Phase Shift:</strong> Acoustic excess pressure <InlineMath math="\Delta P(x,t)" /> leads particle displacement <InlineMath math="s(x,t)" /> by <InlineMath math="\pi/2" /> radians (<InlineMath math="90^\circ" />).
          </li>
        </ul>

        {onNext && (
          <div className="pt-3 flex justify-end">
            <button
              onClick={onNext}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
            >
              Continue to Module 02: Progressive Waves →
            </button>
          </div>
        )}
      </section>
    </article>
  );
}
