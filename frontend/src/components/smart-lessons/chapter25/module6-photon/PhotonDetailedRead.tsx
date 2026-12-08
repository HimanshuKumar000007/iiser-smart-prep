import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { PhotonLab } from './PhotonLab';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Disc,
  ArrowRight,
  ShieldCheck,
  Compass,
  Rocket
} from 'lucide-react';

export const PhotonDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-purple-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-purple-500/20 px-3 py-1 font-mono text-xs font-bold text-purple-400 uppercase tracking-widest">
            Module 06 • Relativistic Corpuscles of Light
          </span>
          <span className="text-xs text-slate-400">• The Physics of the Photon</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Particle Nature of Light — The Photon
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          The quantum of electromagnetic radiation viewed as an elementary particle. Understand relativistic invariants, zero rest mass, linear momentum <InlineMath math="p = h/\lambda" />, photon flux, elastic collisions, and radiation pressure on solar sails.
        </p>
      </header>

      {/* SECTION 01: The Photon Concept & Invariants */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Photon Concept &amp; Universal Invariants
          </h2>
        </div>
        <p className="text-slate-300">
          When electromagnetic radiation interacts with matter (emission, absorption, and scattering), it behaves not as continuous distributed waves, but as a discrete stream of localized particles called <strong>photons</strong>. Every photon exhibits six fundamental, invariant physical properties:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-sky-400 font-bold">1. Universal Speed</span>
            <p className="text-slate-300 mt-1">
              In vacuum, all photons travel at the exact same constant speed:
              <br />
              <InlineMath math="c = 2.99792 \times 10^8\text{ m/s}" />
              <br />
              regardless of reference frame, frequency, or intensity.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-amber-400 font-bold">2. Zero Invariant Rest Mass</span>
            <p className="text-slate-300 mt-1">
              A photon cannot exist at rest. Its rest mass is strictly zero:
              <br />
              <InlineMath math="m_0 = 0" />
              <br />
              Its relativistic effective inertial mass is <InlineMath math="m_{\text{rel}} = E/c^2 = h\nu/c^2" />.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-purple-400 font-bold">3. Energy Quanta</span>
            <p className="text-slate-300 mt-1">
              Each photon carries energy strictly determined by its frequency:
              <br />
              <InlineMath math="E = h\nu = \frac{hc}{\lambda}" />
              <br />
              Photons are electrically neutral (charge <InlineMath math="q = 0" />).
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-emerald-400 font-bold">4. Linear Momentum</span>
            <p className="text-slate-300 mt-1">
              Despite having zero rest mass, every photon carries definite linear momentum:
              <br />
              <InlineMath math="p = \frac{E}{c} = \frac{h}{\lambda}" />
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-rose-400 font-bold">5. Deflection Invariance</span>
            <p className="text-slate-300 mt-1">
              Because photons have zero electric charge (<InlineMath math="q=0" />), they are <strong>never deflected by static electric or magnetic fields</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-cyan-400 font-bold">6. Creation &amp; Destruction</span>
            <p className="text-slate-300 mt-1">
              In collisions with matter, total photon number is <em>not conserved</em>. Photons can be created (emission) or completely annihilated (absorption).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Relativistic Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Relativistic Energy-Momentum Relation for Photons
          </h2>
        </div>
        <p className="text-slate-300">
          In Special Relativity, the invariant relationship connecting total energy <InlineMath math="E" />, momentum <InlineMath math="p" />, and rest mass <InlineMath math="m_0" /> for any particle is:
        </p>

        <BlockMath math="E^2 = p^2 c^2 + m_0^2 c^4" />

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
          <p className="text-xs text-slate-300">
            For a photon, the rest mass is identically zero (<InlineMath math="m_0 = 0" />). Substituting <InlineMath math="m_0 = 0" /> into the invariant relation:
          </p>
          <BlockMath math="E^2 = p^2 c^2 + 0 \implies E = p c" />
          <p className="text-xs text-slate-300">
            Therefore, the momentum of a photon is:
          </p>
          <BlockMath math="p = \frac{E}{c} = \frac{h\nu}{c} = \frac{h}{\lambda}" />
          <p className="text-xs text-slate-400">
            This relationship establishes that light carries mechanical momentum. Whenever light strikes a surface, this momentum is transferred to the object, creating a measurable physical force and mechanical pressure.
          </p>
        </div>
      </section>

      {/* SECTION 03: Photons in Collisions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Photons in Collisions: Energy &amp; Momentum Conservation
          </h2>
        </div>
        <p className="text-slate-300">
          In any collision between a photon and a subatomic particle (such as an electron in the Compton effect or Raman scattering), the fundamental conservation laws of physics hold with absolute mathematical precision:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="font-bold text-sky-400 text-xs uppercase tracking-wider">Conservation of Total Energy</h3>
            <BlockMath math="\sum E_{\text{initial}} = \sum E_{\text{final}} \implies h\nu + m_e c^2 = h\nu' + \sqrt{p_e^2 c^2 + m_e^2 c^4}" />
            <p className="text-xs text-slate-300 mt-2">
              The total relativistic energy of the system before collision exactly equals the total relativistic energy after collision.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="font-bold text-purple-400 text-xs uppercase tracking-wider">Conservation of Vector Momentum</h3>
            <BlockMath math="\sum \vec{p}_{\text{initial}} = \sum \vec{p}_{\text{final}} \implies \vec{p}_{\text{photon}} = \vec{p}\,'_{\text{photon}} + \vec{p}_e" />
            <p className="text-xs text-slate-300 mt-2">
              The vector sum of momentum components along all Cartesian axes (<InlineMath math="x, y, z" />) is conserved.
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-amber-500/10 border border-amber-500/20 p-3 text-xs text-amber-200">
          <strong>Crucial Distinction:</strong> In macroscopic collisions between billiard balls, the number of balls is conserved. In photon collisions, <em>photon number is not necessarily conserved</em>. In the photoelectric effect, the photon is annihilated (1 initial, 0 final). In Compton scattering, 1 photon enters and 1 scattered photon of lower frequency emerges.
        </div>
      </section>

      {/* SECTION 04: Photon Flux & Intensity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Photon Flux and Optical Intensity Relations
          </h2>
        </div>
        <p className="text-slate-300">
          Consider a monochromatic light beam of optical power <InlineMath math="P" /> (Watts), frequency <InlineMath math="\nu" />, and cross-sectional area <InlineMath math="A" />. The intensity of the beam is:
        </p>

        <BlockMath math="I = \frac{P}{A} \quad (\text{W/m}^2)" />

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
          <p className="text-xs text-slate-300">
            Since each photon carries energy <InlineMath math="E = h\nu = \frac{hc}{\lambda}" />, the rate of photons crossing the beam per second—known as the <strong>photon flux</strong> (<InlineMath math="\dot{N}" />)—is:
          </p>
          <BlockMath math="\dot{N} = \frac{P}{E} = \frac{P}{h\nu} = \frac{P \lambda}{hc}" />

          <p className="text-xs text-slate-300">
            The <strong>photon flux density</strong> (<InlineMath math="n_{\text{flux}}" />), which is the number of photons incident per unit area per second, is:
          </p>
          <BlockMath math="n_{\text{flux}} = \frac{\dot{N}}{A} = \frac{I}{h\nu} = \frac{I \lambda}{hc}" />
        </div>
      </section>

      {/* SECTION 05: Radiation Force & Radiation Pressure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Radiation Force &amp; Radiation Pressure (Complete Derivation)
          </h2>
        </div>
        <p className="text-slate-300">
          By Newton&apos;s second law, force is the rate of change of linear momentum: <InlineMath math="F = \frac{\Delta p_{\text{total}}}{\Delta t} = \dot{N} \cdot \Delta p_{\text{single}}" />. The mechanical force exerted on a target surface depends critically on whether light is absorbed, reflected, or incident at an angle.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Case 1: Absorption */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sky-400 font-bold text-xs uppercase tracking-wider">Case 1: Complete Absorption (<InlineMath math="r = 0" />)</span>
              <span className="text-[10px] text-slate-400 font-mono">Blackbody Target</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Initial momentum: <InlineMath math="p_i = p = h/\lambda" />. Final momentum: <InlineMath math="p_f = 0" />.
              <br />
              Momentum transferred per photon: <InlineMath math="\Delta p = p_i - p_f = p = \frac{h}{\lambda}" />.
            </p>
            <BlockMath math="F_{\text{abs}} = \dot{N} \cdot p = \left(\frac{P}{h\nu}\right) \left(\frac{h\nu}{c}\right) = \frac{P}{c}" />
            <BlockMath math="P_{\text{rad, abs}} = \frac{F}{A} = \frac{I}{c}" />
          </div>

          {/* Case 2: Perfect Normal Reflection */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-purple-400 font-bold text-xs uppercase tracking-wider">Case 2: Perfect Reflection (<InlineMath math="r = 1" />)</span>
              <span className="text-[10px] text-slate-400 font-mono">Ideal Mirror</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Initial momentum: <InlineMath math="p_i = +p" />. Rebounding momentum: <InlineMath math="p_f = -p" />.
              <br />
              Momentum transferred per photon: <InlineMath math="\Delta p = p_i - p_f = 2p = \frac{2h}{\lambda}" /> (DOUBLED!).
            </p>
            <BlockMath math="F_{\text{refl}} = \dot{N} \cdot (2p) = \frac{2P}{c}" />
            <BlockMath math="P_{\text{rad, refl}} = \frac{F}{A} = \frac{2I}{c}" />
          </div>

          {/* Case 3: Partial Reflection */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">Case 3: Partial Reflection (<InlineMath math="r \in [0, 1]" />)</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              A fraction <InlineMath math="r" /> is reflected (<InlineMath math="\Delta p = 2p" />), and a fraction <InlineMath math="(1-r)" /> is absorbed (<InlineMath math="\Delta p = p" />):
            </p>
            <BlockMath math="F = \frac{P}{c}(1 + r)" />
            <BlockMath math="P_{\text{rad}} = \frac{I}{c}(1 + r)" />
          </div>

          {/* Case 4: Oblique Incidence */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">Case 4: Oblique Incidence at Angle <InlineMath math="\theta" /></span>
            <p className="text-xs text-slate-300 leading-relaxed">
              For an ideal mirror at angle of incidence <InlineMath math="\theta" /> to the surface normal, the normal momentum change is <InlineMath math="\Delta p_{\perp} = 2p\cos\theta" />:
            </p>
            <BlockMath math="F_{\text{normal}} = \frac{2P\cos\theta}{c}" />
            <BlockMath math="P_{\text{rad}} = \frac{2I\cos^2\theta}{c}" />
          </div>
        </div>
      </section>

      {/* SECTION 06: Simulation Integration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Simulation 25.06
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Operate the virtual laser and radiation pressure workbench below. Compare the recoil force exerted on an ideal absorber (<InlineMath math="r=0" />) versus an ideal mirror (<InlineMath math="r=1" />) and adjust the incident angle to test solar sail dynamics.
        </p>

        <PhotonLab />
      </section>

      {/* SECTION 07: Wave-Particle Duality */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Wave-Particle Duality of Light
          </h2>
        </div>
        <p className="text-slate-300">
          Light possesses an inherent dual nature. Whether light reveals its wave character or its particle character depends strictly on the physical dimensions of the experimental apparatus:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-purple-300 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3 w-40">Regime</th>
                <th className="p-3">Physical Manifestation</th>
                <th className="p-3">Dominant Phenomena</th>
                <th className="p-3 w-48">Governing Physics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Wave Picture</td>
                <td className="p-3 text-slate-300">Continuous propagating field; energy spread over wavefront.</td>
                <td className="p-3 text-sky-400">Interference (YDSE), Diffraction, Polarisation, Reflection, Refraction.</td>
                <td className="p-3 text-slate-400 font-mono">Apparatus size &gt;&gt; λ</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Particle Picture</td>
                <td className="p-3 text-slate-300">Discrete localized energy corpuscle (photon); one-to-one collision.</td>
                <td className="p-3 text-emerald-400">Photoelectric effect, Compton scattering, Blackbody radiation.</td>
                <td className="p-3 text-slate-400 font-mono">Atomic scale (~ λ)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 08: 4 Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>

        {/* Example 6.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wider">
              Teaching Example 6.1 • Energy and Momentum of a Monochromatic Laser Photon
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Foundational
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A helium-neon (He-Ne) gas laser emits bright red light at a wavelength of <InlineMath math="\lambda = 632.8\text{ nm}" />. Calculate:
              <br />
              (a) The energy of a single photon in Joules and in electron-volts (eV).
              <br />
              (b) The linear momentum <InlineMath math="p" /> of the photon.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Photon Energy Calculation:</p>
              <BlockMath math="E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34}\text{ J}\cdot\text{s}) \times (3.0 \times 10^8\text{ m/s})}{632.8 \times 10^{-9}\text{ m}} = 3.141 \times 10^{-19}\text{ J}" />
              <p>In electron-volts:</p>
              <BlockMath math="E = \frac{3.141 \times 10^{-19}\text{ J}}{1.602 \times 10^{-19}\text{ J/eV}} = 1.961\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">2. Linear Momentum Calculation:</p>
              <BlockMath math="p = \frac{h}{\lambda} = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{632.8 \times 10^{-9}\text{ m}} = 1.047 \times 10^{-27}\text{ kg}\cdot\text{m/s}" />
              <p>Alternatively via <InlineMath math="p = E/c" />:</p>
              <BlockMath math="p = \frac{3.141 \times 10^{-19}\text{ J}}{3.0 \times 10^8\text{ m/s}} = 1.047 \times 10^{-27}\text{ N}\cdot\text{s}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Photon energy: <InlineMath math="E = 3.14 \times 10^{-19}\text{ J} = 1.96\text{ eV}" />.
                <br />
                (b) Photon linear momentum: <InlineMath math="p = 1.05 \times 10^{-27}\text{ kg}\cdot\text{m/s}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wider">
              Teaching Example 6.2 • Photon Flux from a Domestic Lamp
            </span>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
              Standard
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A sodium street lamp has an electrical rating of <InlineMath math="100\text{ W}" /> and converts <InlineMath math="60\%" /> of electrical energy into yellow light of average wavelength <InlineMath math="\lambda = 589\text{ nm}" />. How many photons does the lamp radiate per second in all directions?
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Radiant Optical Power:</p>
              <BlockMath math="P = 0.60 \times 100\text{ W} = 60.0\text{ W} = 60.0\text{ J/s}" />

              <p className="text-sky-400 font-bold pt-2">2. Single Photon Energy:</p>
              <BlockMath math="E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34}\text{ J}\cdot\text{s}) \times (3.0 \times 10^8\text{ m/s})}{589 \times 10^{-9}\text{ m}} = 3.375 \times 10^{-19}\text{ J}" />

              <p className="text-sky-400 font-bold pt-2">3. Photon Emission Rate (Flux):</p>
              <BlockMath math="\dot{N} = \frac{P}{E} = \frac{60.0\text{ J/s}}{3.375 \times 10^{-19}\text{ J}} = 1.778 \times 10^{20}\text{ photons/second}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                The lamp emits approximately <InlineMath math="\mathbf{1.78 \times 10^{20}\text{ photons/second}}" /> (over 170 quintillion photons every second!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wider">
              Teaching Example 6.3 • Radiation Force: Absorber vs. Reflector Comparison
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              IISER Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A parallel laser beam of power <InlineMath math="P = 15.0\text{ W}" /> is incident normally upon a target. Calculate the total mechanical radiation force exerted on the target if:
              <br />
              (a) The surface is completely absorbing (blackbody).
              <br />
              (b) The surface is an ideal plane mirror with <InlineMath math="100\%" /> reflectivity.
              <br />
              (c) The surface has reflectivity <InlineMath math="r = 80\%" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Case (a): Complete Absorption (<InlineMath math="r = 0" />):</p>
              <BlockMath math="F_{\text{abs}} = \frac{P}{c} = \frac{15.0\text{ W}}{3.0 \times 10^8\text{ m/s}} = 5.00 \times 10^{-8}\text{ N} = 50.0\text{ nN}" />

              <p className="text-sky-400 font-bold pt-2">2. Case (b): Ideal Reflection (<InlineMath math="r = 1" />):</p>
              <BlockMath math="F_{\text{refl}} = \frac{2P}{c} = 2 \times (5.00 \times 10^{-8}\text{ N}) = 1.00 \times 10^{-7}\text{ N} = 100.0\text{ nN}" />

              <p className="text-sky-400 font-bold pt-2">3. Case (c): Partial Reflection (<InlineMath math="r = 0.80" />):</p>
              <BlockMath math="F = \frac{P}{c}(1 + r) = (5.00 \times 10^{-8}\text{ N}) \times (1 + 0.80) = 9.00 \times 10^{-8}\text{ N} = 90.0\text{ nN}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Absorber force: <InlineMath math="F = 50.0\text{ nN}" />.
                <br />
                (b) Mirror force: <InlineMath math="F = 100.0\text{ nN}" /> (Exactly double!).
                <br />
                (c) 80% reflective sail force: <InlineMath math="F = 90.0\text{ nN}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-purple-400 uppercase tracking-wider">
              Teaching Example 6.4 • Solar Radiation Pressure on an Interplanetary Solar Sail
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Advanced IISER Astrophysics
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> At Earth&apos;s orbit, the solar constant (solar radiant intensity) is <InlineMath math="I = 1360\text{ W/m}^2" />. A spacecraft deploys a perfectly reflecting planar solar sail of area <InlineMath math="A = 1.0 \times 10^5\text{ m}^2" /> (100 m × 100 m).
              <br />
              (a) Calculate the radiation pressure on the sail at normal incidence.
              <br />
              (b) Calculate the total propulsive thrust force exerted by sunlight on the sail.
              <br />
              (c) If the sail is tilted at an angle of <InlineMath math="\theta = 30^\circ" /> relative to the incoming rays, what is the new normal thrust?
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Normal Radiation Pressure:</p>
              <BlockMath math="P_{\text{rad}} = \frac{2I}{c} = \frac{2 \times 1360\text{ W/m}^2}{3.0 \times 10^8\text{ m/s}} = 9.067 \times 10^{-6}\text{ N/m}^2 \approx 9.07\text{ }\mu\text{Pa}" />

              <p className="text-sky-400 font-bold pt-2">2. Total Thrust Force at Normal Incidence:</p>
              <BlockMath math="F_{\text{normal}} = P_{\text{rad}} \cdot A = (9.067 \times 10^{-6}\text{ N/m}^2) \times (1.0 \times 10^5\text{ m}^2) = 0.907\text{ N}" />

              <p className="text-sky-400 font-bold pt-2">3. Oblique Incidence at <InlineMath math="\theta = 30^\circ" />:</p>
              <p>For an oblique sail, the normal thrust scales as <InlineMath math="\cos^2\theta" /> (one factor of <InlineMath math="\cos\theta" /> from projected intercept area, one factor from normal momentum resolution):</p>
              <BlockMath math="F_{\text{thrust}}(\theta) = F_{\text{normal}} \cdot \cos^2(30^\circ) = 0.9067 \times \left(\frac{\sqrt{3}}{2}\right)^2 = 0.9067 \times \frac{3}{4} = 0.680\text{ N}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Normal solar radiation pressure: <InlineMath math="P_{\text{rad}} = 9.07\text{ }\mu\text{Pa}" />.
                <br />
                (b) Total propulsion thrust at <InlineMath math="\theta = 0^\circ" />: <InlineMath math="F = 0.91\text{ N}" />.
                <br />
                (c) Thrust at <InlineMath math="\theta = 30^\circ" />: <InlineMath math="F = 0.68\text{ N}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: Trap Doors & Common Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/20 text-xs font-bold font-mono text-purple-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Trap Doors &amp; IISER IAT Conceptual Pitfalls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 1: &quot;Rest Mass&quot; vs &quot;Relativistic Mass&quot;</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Never say a photon has &quot;mass&quot; without qualifying it. The <em>rest mass</em> of a photon is zero (<InlineMath math="m_0 = 0" />). It can never be brought to rest. Its effective relativistic inertial mass in motion is <InlineMath math="m_{\text{rel}} = h\nu/c^2" />.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 2: The <InlineMath math="\cos\theta" /> vs <InlineMath math="\cos^2\theta" /> Oblique Trap</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              If a beam of total power <InlineMath math="P" /> falls on a sail at angle <InlineMath math="\theta" />, the normal force is <InlineMath math="F = \frac{2P\cos\theta}{c}" />. But if intensity <InlineMath math="I" /> is given, the intercepted power is <InlineMath math="P = I A \cos\theta" />, making the pressure <InlineMath math="P_{\text{rad}} = \frac{2I\cos^2\theta}{c}" />. IISER questions frequently test whether students catch this factor of <InlineMath math="\cos\theta" />!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Module Synthesis */}
      <footer className="rounded-2xl border border-purple-500/30 bg-slate-900/90 p-6 space-y-3">
        <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 06 Synthesis: Matter and Light Symmetry</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          In 1905, Einstein established that radiation (traditionally considered a continuous wave) exhibits corpuscular particle properties with momentum <InlineMath math="p = h/\lambda" />. In 1924, a young French prince asked the inverse question: if nature loves symmetry, shouldn&apos;t material particles (traditionally considered corpuscles) exhibit wave properties? In Module 07, we explore Louis de Broglie&apos;s matter-wave hypothesis and the Davisson-Germer electron diffraction experiment that unified modern physics.
        </p>
      </footer>
    </article>
  );
};
export default PhotonDetailedRead;
