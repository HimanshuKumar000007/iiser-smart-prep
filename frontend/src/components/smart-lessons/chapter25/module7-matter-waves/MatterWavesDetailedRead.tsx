import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MatterWavesLab } from './MatterWavesLab';
import {
  Sparkles,
  Waves,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Compass,
  ArrowRight,
  ShieldCheck,
  Disc,
  Award,
  BookOpen
} from 'lucide-react';

export const MatterWavesDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-indigo-500/20 px-3 py-1 font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest">
            Module 07 • The Grand Quantum Synthesis
          </span>
          <span className="text-xs text-slate-400">• Wave-Particle Duality of Matter</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Wave Nature of Matter — de Broglie Hypothesis &amp; Davisson-Germer Experiment
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Louis de Broglie&apos;s symmetry principle uniting matter and light. Derive matter-wave wavelengths for accelerated electrons, thermal neutrons, and macroscopic bodies. Explore the landmark 1927 Davisson-Germer electron diffraction experiment and Max Born&apos;s probability interpretation.
        </p>
      </header>

      {/* SECTION 01: The de Broglie Symmetry Hypothesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The de Broglie Symmetry Hypothesis (1924)
          </h2>
        </div>
        <p className="text-slate-300">
          In his 1924 doctoral dissertation at the Sorbonne, French physicist Louis-Victor de Broglie proposed an audacious hypothesis rooted in two guiding aesthetic principles:
        </p>

        <div className="rounded-xl border border-indigo-500/30 bg-slate-900/80 p-5 space-y-3">
          <p className="text-xs text-slate-300">
            1. <strong>Physical Universe Composition:</strong> The entire physical universe consists of two entities: radiation (energy) and matter (particles).
            <br />
            2. <strong>Nature Loves Symmetry:</strong> If radiant electromagnetic waves (such as light and X-rays) can manifest dual corpuscular particle attributes (photons with momentum <InlineMath math="p = h/\lambda" />), then by fundamental physical symmetry, <em>material particles in motion (electrons, protons, neutrons, atoms) must also manifest wave-like properties</em>!
          </p>

          <p className="text-xs text-slate-300">
            De Broglie inverted Einstein&apos;s photon equation <InlineMath math="p = h/\lambda" /> to assign a <strong>matter wavelength</strong> (<InlineMath math="\lambda" />) to any material entity of mass <InlineMath math="m" /> moving with velocity <InlineMath math="v" />:
          </p>

          <BlockMath math="\lambda = \frac{h}{p} = \frac{h}{m v}" />

          <p className="text-xs text-slate-400">
            This wavelength is known as the <strong>de Broglie wavelength</strong>. Note that de Broglie waves are neither electromagnetic waves nor acoustic sound waves; they are <em>matter waves</em> (or probability amplitude waves).
          </p>
        </div>
      </section>

      {/* SECTION 02: Matter Wavelength in Terms of Kinetic Energy */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Matter Wavelength in Terms of Kinetic Energy
          </h2>
        </div>
        <p className="text-slate-300">
          In non-relativistic mechanics (<InlineMath math="v \ll c" />), the kinetic energy <InlineMath math="K" /> of a particle of mass <InlineMath math="m" /> is related to its linear momentum <InlineMath math="p" /> by:
        </p>

        <BlockMath math="K = \frac{1}{2}mv^2 = \frac{p^2}{2m} \implies p = \sqrt{2mK}" />

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-300">
            Substituting <InlineMath math="p = \sqrt{2mK}" /> into de Broglie&apos;s equation gives the master kinetic energy formulation:
          </p>
          <BlockMath math="\lambda = \frac{h}{\sqrt{2mK}}" />
          <p className="text-xs text-slate-400 text-center">
            If two particles possess identical kinetic energy, their wavelengths are inversely proportional to the square root of their masses: <InlineMath math="\lambda \propto 1/\sqrt{m}" />.
          </p>
        </div>
      </section>

      {/* SECTION 03: Accelerated Electron Formula */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            De Broglie Wavelength of an Accelerated Electron: <InlineMath math="\lambda \approx \frac{1.227}{\sqrt{V}}\text{ nm}" />
          </h2>
        </div>
        <p className="text-slate-300">
          Consider an electron of rest mass <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" /> and charge <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /> accelerated from rest across an electrostatic potential difference of <InlineMath math="V" /> Volts.
        </p>

        <div className="rounded-xl border border-emerald-500/30 bg-slate-900/80 p-5 space-y-3">
          <p className="text-xs text-slate-300">
            The work done by the electrostatic field equals the acquired kinetic energy: <InlineMath math="K = eV" />. Therefore:
          </p>
          <BlockMath math="\lambda_e = \frac{h}{\sqrt{2m_e e V}}" />

          <p className="text-xs text-slate-300">
            Substituting the universal physical constants:
          </p>
          <BlockMath math="\lambda_e = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{\sqrt{2 \times (9.109 \times 10^{-31}\text{ kg}) \times (1.602 \times 10^{-19}\text{ C}) \times V}} = \frac{1.227 \times 10^{-9}}{\sqrt{V}}\text{ m}" />

          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-emerald-300 font-mono">
            <BlockMath math="\lambda_e = \frac{1.227}{\sqrt{V}} \text{ nm} = \frac{12.27}{\sqrt{V}} \text{ \AA} \quad (V \text{ in Volts})" />
          </div>

          <p className="text-xs text-slate-400">
            For example, if an electron is accelerated across <InlineMath math="V = 100\text{ V}" />, its wavelength is <InlineMath math="\lambda = 1.227 / \sqrt{100} = 0.123\text{ nm} = 1.23\text{ \AA}" />. This is on the order of interatomic spacings in crystals, making electron microscopy and diffraction readily achievable!
          </p>
        </div>
      </section>

      {/* SECTION 04: Thermal Neutrons */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Thermal Neutrons and Temperature Dependence
          </h2>
        </div>
        <p className="text-slate-300">
          Uncharged particles like neutrons cannot be accelerated by electric fields. Instead, in a nuclear reactor, fast neutrons are thermalized by elastic collisions with moderator nuclei (e.g. heavy water or graphite) until they reach thermal equilibrium at absolute temperature <InlineMath math="T" /> (Kelvin).
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
          <p className="text-xs text-slate-300">
            By the equipartition theorem of statistical mechanics, the average translational kinetic energy of a thermal particle at temperature <InlineMath math="T" /> is:
          </p>
          <BlockMath math="K = \frac{3}{2} k_B T" />
          <p className="text-xs text-slate-300">
            Substituting this into the matter-wave relation yields the <strong>thermal de Broglie wavelength</strong>:
          </p>
          <BlockMath math="\lambda_{\text{thermal}} = \frac{h}{\sqrt{2m \left(\frac{3}{2}k_B T\right)}} = \frac{h}{\sqrt{3 m k_B T}}" />
          <p className="text-xs text-slate-400 text-center">
            where <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" /> is the Boltzmann constant and <InlineMath math="m_n = 1.675 \times 10^{-27}\text{ kg}" />.
          </p>
        </div>
      </section>

      {/* SECTION 05: Macroscopic vs Microscopic Waves */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Why Don&apos;t We Observe Matter Waves in Daily Life?
          </h2>
        </div>
        <p className="text-slate-300">
          If all moving matter has an associated wave, why does a cricket ball or a speeding automobile not undergo diffraction when passing through a doorway or between two trees?
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">Macroscopic Object (e.g. 150 g Cricket Ball at 30 m/s)</span>
            <BlockMath math="p = (0.15\text{ kg}) \times (30\text{ m/s}) = 4.5\text{ kg}\cdot\text{m/s}" />
            <BlockMath math="\lambda = \frac{6.626 \times 10^{-34}}{4.5} \approx 1.5 \times 10^{-34}\text{ m}" />
            <p className="text-xs text-slate-400 mt-2">
              For diffraction to be observable, the slit or obstacle width <InlineMath math="d" /> must be comparable to the wavelength (<InlineMath math="d \sim \lambda" />). Since <InlineMath math="10^{-34}\text{ m}" /> is 20 orders of magnitude smaller than an atomic nucleus (<InlineMath math="10^{-15}\text{ m}" />), no physical aperture exists to diffract it!
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">Microscopic Entity (e.g. Electron at 54 V)</span>
            <BlockMath math="p = \sqrt{2m_e e V} \approx 4.0 \times 10^{-24}\text{ kg}\cdot\text{m/s}" />
            <BlockMath math="\lambda = \frac{6.626 \times 10^{-34}}{4.0 \times 10^{-24}} \approx 1.67 \times 10^{-10}\text{ m} = 0.167\text{ nm}" />
            <p className="text-xs text-slate-400 mt-2">
              The atomic planes in natural crystals (such as Nickel or Graphite) are spaced at <InlineMath math="d \approx 0.1 - 0.3\text{ nm}" />. Because <InlineMath math="\lambda \sim d" />, crystalline lattices act as natural three-dimensional diffraction gratings for electrons!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 06: The Davisson-Germer Experiment */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Experimental Proof: The Davisson-Germer Experiment (1927)
          </h2>
        </div>
        <p className="text-slate-300">
          In 1927 at Bell Telephone Laboratories, Clinton Davisson and Lester Germer provided the definitive experimental proof of de Broglie&apos;s hypothesis by demonstrating that an electron beam undergoes Bragg diffraction from a single crystal of nickel.
        </p>

        <div className="rounded-xl border border-indigo-500/30 bg-slate-900/80 p-5 space-y-4">
          <h3 className="font-bold text-indigo-300 text-sm">Experimental Setup &amp; The Historic 54 V, 50° Peak:</h3>
          <p className="text-xs text-slate-300">
            1. An electron gun produced a collimated beam of electrons accelerated by an adjustable potential <InlineMath math="V" /> from 40 V to 68 V.
            <br />
            2. The beam struck a target crystal of nickel at normal incidence.
            <br />
            3. A movable Faraday cup detector registered the intensity of scattered electrons at various angles <InlineMath math="\phi" />.
          </p>

          <p className="text-xs text-slate-300">
            Davisson and Germer observed a <strong>sharp, intense peak in the scattered electron current at an accelerating voltage of exactly <InlineMath math="V = 54\text{ V}" /> and scattering angle <InlineMath math="\phi = 50^\circ" /></strong>!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
            <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <span className="text-sky-400 font-bold">1. de Broglie&apos;s Theoretical Prediction:</span>
              <BlockMath math="\lambda = \frac{1.227}{\sqrt{54\text{ V}}} = \frac{1.227}{7.348} = 0.167\text{ nm} = 1.67\text{ \AA}" />
            </div>

            <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <span className="text-emerald-400 font-bold">2. Bragg&apos;s X-Ray Crystal Diffraction Law:</span>
              <p className="text-slate-300 mt-1">
                For a nickel crystal with interatomic spacing <InlineMath math="D = 0.215\text{ nm}" />:
                <br />
                Bragg angle: <InlineMath math="\theta = 90^\circ - \frac{\phi}{2} = 90^\circ - 25^\circ = 65^\circ" />
                <br />
                Lattice plane spacing: <InlineMath math="d = D \sin(\phi/2) = 0.215 \sin(25^\circ) = 0.0909\text{ nm}" />
              </p>
              <BlockMath math="\lambda = 2d \sin\theta = 2(0.0909\text{ nm}) \sin(65^\circ) = 0.165\text{ nm} = 1.65\text{ \AA}" />
            </div>
          </div>

          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-200">
            <strong>The Parity Triumph:</strong> The wavelength measured independently via Bragg crystal diffraction (<InlineMath math="0.165\text{ nm}" />) matched de Broglie&apos;s matter-wave formula (<InlineMath math="0.167\text{ nm}" />) within <InlineMath math="1\%" />! In 1929, de Broglie received the Nobel Prize in Physics; in 1937, Davisson and George Paget Thomson shared the Nobel Prize for experimentally confirming electron wave diffraction.
          </div>
        </div>
      </section>

      {/* SECTION 07: Born's Probability Wave Interpretation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Born&apos;s Statistical Probability Wave Interpretation
          </h2>
        </div>
        <p className="text-slate-300">
          What is physically waving in a matter wave? In 1926, Max Born formulated the accepted quantum interpretation:
        </p>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            The matter wave is described by a complex mathematical wave function <InlineMath math="\Psi(\vec{r}, t)" />. The wave function itself has no direct physical manifestation, but the <strong>square of its absolute magnitude <InlineMath math="|\Psi(\vec{r}, t)|^2" /> represents the probability density</strong> of locating the particle at position <InlineMath math="\vec{r}" /> at time <InlineMath math="t" />.
          </p>
          <BlockMath math="P(\vec{r}) \, dV = |\Psi(\vec{r}, t)|^2 \, dV" />
          <p className="text-xs text-slate-400 text-center">
            Where <InlineMath math="|\Psi|^2" /> is large, finding the particle is highly probable (constructive interference fringes); where <InlineMath math="|\Psi|^2 = 0" />, the particle is never found (destructive nodes).
          </p>
        </div>
      </section>

      {/* SECTION 08: Simulation Integration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Simulation 25.07
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Operate the dual-mode quantum simulator below. In <strong>Experiment B</strong>, adjust the voltage to 54 V and detector to 50° to recreate the historic Davisson-Germer diffraction peak. In <strong>Experiment A</strong>, compare the de Broglie wavelengths of electrons, protons, alpha particles, thermal neutrons, and macroscopic baseballs.
        </p>

        <MatterWavesLab />
      </section>

      {/* SECTION 09: 5 Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>

        {/* Example 7.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">
              Teaching Example 7.1 • Electron vs. Proton at Equal Accelerating Potential
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Foundational
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> An electron and a proton are both accelerated from rest through the same potential difference of <InlineMath math="V = 100\text{ V}" />.
              <br />
              (a) Calculate the de Broglie wavelength of the electron.
              <br />
              (b) Calculate the de Broglie wavelength of the proton. (Given <InlineMath math="m_p / m_e \approx 1836" />).
              <br />
              (c) Find the ratio <InlineMath math="\lambda_e / \lambda_p" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Electron Wavelength Calculation:</p>
              <BlockMath math="\lambda_e = \frac{1.227}{\sqrt{100\text{ V}}}\text{ nm} = \frac{1.227}{10} = 0.1227\text{ nm} = 1.227\text{ \AA}" />

              <p className="text-sky-400 font-bold pt-2">2. Proton Wavelength Calculation:</p>
              <p>Since both carry the same magnitude of elementary charge <InlineMath math="e" />, their kinetic energies are equal: <InlineMath math="K = eV" />.</p>
              <BlockMath math="\lambda_p = \frac{h}{\sqrt{2 m_p e V}} = \frac{h}{\sqrt{2 (1836 m_e) e V}} = \frac{\lambda_e}{\sqrt{1836}} = \frac{0.1227\text{ nm}}{42.85} \approx 2.86 \times 10^{-3}\text{ nm} = 0.0286\text{ \AA}" />

              <p className="text-sky-400 font-bold pt-2">3. Ratio Evaluation:</p>
              <BlockMath math="\frac{\lambda_e}{\lambda_p} = \sqrt{\frac{m_p}{m_e}} = \sqrt{1836} \approx 42.85" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Electron wavelength: <InlineMath math="\lambda_e = 0.123\text{ nm} = 1.23\text{ \AA}" />.
                <br />
                (b) Proton wavelength: <InlineMath math="\lambda_p = 2.86 \times 10^{-3}\text{ nm} = 0.029\text{ \AA}" />.
                <br />
                (c) Ratio: <InlineMath math="\lambda_e / \lambda_p \approx 42.9" /> (The lighter electron has a ~43× longer wavelength).
              </p>
            </div>
          </div>
        </div>

        {/* Example 7.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">
              Teaching Example 7.2 • Equal Kinetic Energy vs. Equal Momentum Comparison
            </span>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
              Standard
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A photon and an electron each possess the exact same energy of <InlineMath math="E = 100\text{ eV}" />. (For the electron, <InlineMath math="100\text{ eV}" /> is kinetic energy). Compare their de Broglie wavelengths and compute the ratio <InlineMath math="\lambda_{\text{photon}} / \lambda_{\text{electron}}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Photon Wavelength (<InlineMath math="E = hc/\lambda" />):</p>
              <BlockMath math="\lambda_{\text{photon}} = \frac{hc}{E} = \frac{1240\text{ eV}\cdot\text{nm}}{100\text{ eV}} = 12.40\text{ nm}" />

              <p className="text-sky-400 font-bold pt-2">2. Electron Wavelength (<InlineMath math="K = 100\text{ eV}" />):</p>
              <BlockMath math="\lambda_{\text{electron}} = \frac{1.227}{\sqrt{100\text{ V}}}\text{ nm} = 0.1227\text{ nm}" />

              <p className="text-sky-400 font-bold pt-2">3. Ratio Calculation:</p>
              <BlockMath math="\frac{\lambda_{\text{photon}}}{\lambda_{\text{electron}}} = \frac{12.40\text{ nm}}{0.1227\text{ nm}} \approx 101.06" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="\lambda_{\text{photon}} = 12.4\text{ nm}" /> and <InlineMath math="\lambda_{\text{electron}} = 0.123\text{ nm}" />.
                <br />
                The photon&apos;s wavelength is approximately <strong>101 times longer</strong> than that of an electron of the same energy!
              </p>
            </div>
          </div>
        </div>

        {/* Example 7.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">
              Teaching Example 7.3 • Thermal Neutron Wavelength at Room Temperature
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              IISER Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Calculate the de Broglie wavelength of a thermal neutron in thermal equilibrium with a moderator at room temperature <InlineMath math="T = 27^\circ\text{C} = 300\text{ K}" />. (Take <InlineMath math="m_n = 1.675 \times 10^{-27}\text{ kg}" />, <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" />, <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Average Kinetic Energy:</p>
              <BlockMath math="K = \frac{3}{2} k_B T = 1.5 \times (1.381 \times 10^{-23}\text{ J/K}) \times (300\text{ K}) = 6.215 \times 10^{-21}\text{ J} \approx 0.0388\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">2. Momentum Calculation:</p>
              <BlockMath math="p = \sqrt{3 m_n k_B T} = \sqrt{2 m_n K} = \sqrt{2 \times (1.675 \times 10^{-27}) \times (6.215 \times 10^{-21})} = \sqrt{2.082 \times 10^{-47}} = 4.563 \times 10^{-24}\text{ kg}\cdot\text{m/s}" />

              <p className="text-sky-400 font-bold pt-2">3. Thermal Wavelength:</p>
              <BlockMath math="\lambda = \frac{h}{p} = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{4.563 \times 10^{-24}\text{ kg}\cdot\text{m/s}} = 1.452 \times 10^{-10}\text{ m} = 0.145\text{ nm} = 1.45\text{ \AA}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Thermal neutron de Broglie wavelength: <InlineMath math="\lambda = 0.145\text{ nm} = 1.45\text{ \AA}" />.
                <br />
                Because <InlineMath math="\lambda \approx 1.5\text{ \AA}" /> matches crystal lattice spacings, thermal neutrons are ideal probes for neutron crystallography and magnetic structure determination.
              </p>
            </div>
          </div>
        </div>

        {/* Example 7.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">
              Teaching Example 7.4 • Macroscopic Rifle Bullet Matter Wavelength
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Classical Limit Proof
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A lead bullet of mass <InlineMath math="m = 10.0\text{ g}" /> is fired from a rifle with a muzzle speed of <InlineMath math="v = 400\text{ m/s}" />.
              <br />
              (a) Calculate its de Broglie wavelength.
              <br />
              (b) Explain why no wave effects (such as diffraction through a target aperture) are ever observed.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Momentum Calculation:</p>
              <BlockMath math="p = m v = (1.0 \times 10^{-2}\text{ kg}) \times (400\text{ m/s}) = 4.0\text{ kg}\cdot\text{m/s}" />

              <p className="text-sky-400 font-bold pt-2">2. de Broglie Wavelength:</p>
              <BlockMath math="\lambda = \frac{h}{p} = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{4.0\text{ kg}\cdot\text{m/s}} = 1.657 \times 10^{-34}\text{ m}" />

              <p className="text-sky-400 font-bold pt-2">3. Physical Impossibility of Observation:</p>
              <p>The smallest measurable physical distance in contemporary physics is the Planck length (<InlineMath math="\sim 1.6 \times 10^{-35}\text{ m}" />). An atomic nucleus has radius <InlineMath math="\sim 10^{-15}\text{ m}" />. Because the wavelength (<InlineMath math="1.66 \times 10^{-34}\text{ m}" />) is nineteen orders of magnitude smaller than an atomic nucleus, diffraction effects are totally unmeasurable, and classical Newtonian trajectory holds with perfection.</p>
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Bullet de Broglie wavelength: <InlineMath math="\lambda = 1.66 \times 10^{-34}\text{ m}" />.
                <br />
                (b) Completely unobservable due to astronomical scale discrepancy with all physical obstacles.
              </p>
            </div>
          </div>
        </div>

        {/* Example 7.5 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-wider">
              Teaching Example 7.5 • Davisson-Germer Diffraction Peak Analysis
            </span>
            <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
              Experimental Synthesis
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a Davisson-Germer experiment using a nickel crystal, an electron beam accelerated through <InlineMath math="V = 54.0\text{ V}" /> produces a prominent diffraction peak at a scattering angle of <InlineMath math="\phi = 50.0^\circ" />. The interatomic spacing between atomic rows on the crystal surface is <InlineMath math="D = 0.215\text{ nm}" />.
              <br />
              (a) Calculate the glance (Bragg) angle <InlineMath math="\theta" /> and lattice plane spacing <InlineMath math="d" />.
              <br />
              (b) Calculate the wavelength using first-order Bragg reflection (<InlineMath math="n = 1" />).
              <br />
              (c) Calculate the theoretical de Broglie wavelength and the percentage difference.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Geometric Parameters:</p>
              <BlockMath math="\theta = 90^\circ - \frac{\phi}{2} = 90^\circ - 25.0^\circ = 65.0^\circ" />
              <BlockMath math="d = D \sin\left(\frac{\phi}{2}\right) = (0.215\text{ nm}) \sin(25.0^\circ) = 0.215 \times 0.4226 = 0.0909\text{ nm}" />

              <p className="text-sky-400 font-bold pt-2">2. Bragg Diffraction Wavelength:</p>
              <BlockMath math="\lambda_{\text{Bragg}} = 2d \sin\theta = 2 \times (0.0909\text{ nm}) \times \sin(65.0^\circ) = 0.1818 \times 0.9063 = 0.1648\text{ nm}" />

              <p className="text-sky-400 font-bold pt-2">3. de Broglie Theoretical Wavelength:</p>
              <BlockMath math="\lambda_{\text{de Broglie}} = \frac{1.227}{\sqrt{54.0}}\text{ nm} = \frac{1.227}{7.3485} = 0.1670\text{ nm}" />

              <p className="text-sky-400 font-bold pt-2">4. Percentage Difference:</p>
              <BlockMath math="\text{Diff} = \frac{|0.1670 - 0.1648|}{0.1670} \times 100\% = \frac{0.0022}{0.1670} \times 100\% \approx 1.3\%" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Bragg angle: <InlineMath math="\theta = 65.0^\circ" /> and plane spacing: <InlineMath math="d = 0.0909\text{ nm}" />.
                <br />
                (b) Bragg experimental wavelength: <InlineMath math="\lambda_{\text{Bragg}} = 0.165\text{ nm}" />.
                <br />
                (c) de Broglie wavelength: <InlineMath math="\lambda_{\text{de Broglie}} = 0.167\text{ nm}" /> (Discrepancy <InlineMath math="< 1.3\%" />!).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Trap Doors & Common Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold font-mono text-indigo-400">
            10
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Trap Doors &amp; IISER IAT Conceptual Pitfalls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 1: Scattering Angle <InlineMath math="\phi" /> vs Bragg Angle <InlineMath math="\theta" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              In the Davisson-Germer experiment, <InlineMath math="\phi = 50^\circ" /> is the <em>scattering angle</em> between the incident and scattered beam. The glance angle <InlineMath math="\theta" /> used in Bragg&apos;s formula is <InlineMath math="\theta = 90^\circ - \phi/2 = 65^\circ" />. Substituting <InlineMath math="\phi = 50^\circ" /> directly into <InlineMath math="2d\sin\phi" /> is a classic fatal mistake in IISER questions!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 2: The <InlineMath math="1.227/\sqrt{V}" /> Formula is for ELECTRONS ONLY!</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The shortcut <InlineMath math="\lambda = \frac{1.227}{\sqrt{V}}\text{ nm}" /> assumes the rest mass of an electron (<InlineMath math="m_e" />). Never apply this numerical constant to a proton or alpha particle! For a proton, <InlineMath math="\lambda_p = \frac{0.0286}{\sqrt{V}}\text{ nm}" /> because a proton is 1836 times heavier.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 11: Chapter 25 Grand Epistemological Synthesis */}
      <footer className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-base">
          <Award className="h-6 w-6 text-amber-400" />
          <span>Chapter 25 Grand Epistemological Synthesis: The Unification of Physics</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          From Isaac Newton&apos;s 17th-century corpuscular hypothesis to Christiaan Huygens and James Clerk Maxwell&apos;s continuous electromagnetic wave triumph, light was believed to be pure wave. In 1905, Albert Einstein revealed its particle nature—light travels and interacts as photons of energy <InlineMath math="E = h\nu" /> and momentum <InlineMath math="p = h/\lambda" />.
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          In 1924, Louis de Broglie closed the grand epistemological loop by proving that matter itself possesses wave nature with wavelength <InlineMath math="\lambda = h/p" />. In 1927, Davisson and Germer proved it experimentally. Radiation and matter are two symmetric faces of the same quantum universe—a profound discovery that opened the doors to quantum mechanics, the Schrödinger equation, semiconductor physics, and modern nanotechnology.
        </p>
      </footer>
    </article>
  );
};
export default MatterWavesDetailedRead;
