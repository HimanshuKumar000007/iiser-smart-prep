import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { AtomicSpectraLab } from './AtomicSpectraLab';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const AtomicSpectraDetailedRead: React.FC<ModuleProps> = ({ onNext, onPrev }) => {
  return (
    <div className="space-y-10 text-slate-300 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* Module Title Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
            Module 02
          </span>
          <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">
            Atomic Physics &bull; Spectroscopy &bull; Quantum Transitions
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Atomic Spectra — Emission and Absorption
        </h1>
        <p className="text-base text-slate-400 mt-2">
          Deconstruct continuous vs line spectra, understand photon emission and absorption mechanisms, explore Fraunhofer lines, and master energy-frequency relations.
        </p>
      </div>

      {/* Section 01: The Spectroscopic Mystery */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          01. The Historical Spectroscopic Mystery
        </h2>
        <p>
          Throughout the late 19th century, physicists discovered that light produced by heating solids or dense liquids formed a continuous, unbroken rainbow of colors containing all visible wavelengths. However, when an electric discharge was passed through an evacuated glass tube containing a rarefied gas (such as hydrogen, helium, or neon) at low pressure, the emitted light behaved radically differently: when dispersed through a prism or diffraction grating, it did not form a continuous band, but rather a set of sharply separated, isolated colored bright lines against a completely black background.
        </p>
        <p>
          Furthermore, each chemical element produced an absolutely identical, immutable set of characteristic spectral lines, irrespective of how the gas was excited. Just as human fingerprints distinguish individuals, these atomic line spectra served as an unambiguous, unmistakable optical signature for each chemical element. Classical electrodynamics completely failed to explain why atoms emitted only these discrete, razor-sharp wavelengths instead of a smooth continuum of radiation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              Continuous Spectrum (Thermal / Blackbody)
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Produced by incandescent solids, molten liquids, or extremely dense gases under high pressure (e.g., filament of a bulb, the core of stars). All wavelengths in a wide band are present without gaps due to overlapping interactions among countless tightly packed atoms.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-sm mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              Discrete Line Spectrum (Isolated Atoms)
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Produced by low-pressure gases or vapors excited by electrical discharge, heat, or radiation. Because gas atoms are isolated from one another, the emitted wavelengths represent intrinsic, quantized transitions between stationary electronic states of individual atoms.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02: Emission vs Absorption Spectra */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          02. Emission vs. Absorption Line Spectra
        </h2>
        <p>
          Atomic spectra manifest in two complementary physical modalities:
        </p>

        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-emerald-400">A.</span> Atomic Emission Spectrum
            </h3>
            <p className="text-sm text-slate-300 mb-3">
              When energy is supplied to an atomic gas (via thermal collisions or energetic electron bombardment), atomic electrons jump from their lower-energy ground or low-lying states into higher-energy excited states. These excited states are unstable, with typical lifetimes on the order of <InlineMath math="\sim 10^{-8}\text{ s}" />.
            </p>
            <p className="text-sm text-slate-300 mb-3">
              As the electron spontaneously de-excites from an initial state of energy <InlineMath math="E_i" /> to a lower final state of energy <InlineMath math="E_f" /> (where <InlineMath math="E_i > E_f" />), energy conservation dictates that a single photon of energy <InlineMath math="hf" /> is created and carried away:
            </p>
            <BlockMath math="\Delta E = E_i - E_f = hf = \frac{hc}{\lambda}" />
            <p className="text-xs text-slate-400">
              When viewed through a spectroscope, this appears as bright, distinct chromatic lines on an otherwise pitch-black background.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-purple-400">B.</span> Atomic Absorption Spectrum
            </h3>
            <p className="text-sm text-slate-300 mb-3">
              When continuous white light (containing a complete spectrum of all visible wavelengths) is transmitted through a cold, unexcited gas, atoms in their ground state absorb photons whose energy <InlineMath math="hf" /> precisely matches the energy difference between the ground state and an available excited state:
            </p>
            <BlockMath math="hf = E_f - E_i \quad \implies \quad \lambda = \frac{hc}{E_f - E_i}" />
            <p className="text-sm text-slate-300 mb-3">
              Photons with non-matching energies pass through the gas completely unattenuated because there are no quantum eigenstates available to accommodate their energy. When the absorbed photons are subsequently re-emitted, they are radiated randomly in all <InlineMath math="4\pi" /> steradians of solid angle, meaning virtually none continue in the direct forward beam direction.
            </p>
            <p className="text-xs text-slate-400">
              Consequently, the transmitted spectrum displays crisp, dark absorption lines at exactly those resonant wavelengths superimposed on a brilliant rainbow continuous background.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: Fraunhofer Lines & Solar Spectroscopy */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          03. Fraunhofer Lines &amp; Solar Spectroscopy
        </h2>
        <p>
          In 1814, German optician Joseph von Fraunhofer observed hundreds of sharp dark lines interrupting the continuous spectrum of sunlight. These are now famously known as <strong>Fraunhofer lines</strong>.
        </p>
        <p>
          The physical explanation relies directly on Kirchhoff&apos;s laws of spectroscopy:
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            The sun&apos;s dense, extremely hot core (<InlineMath math="T \sim 1.5 \times 10^7\text{ K}" />) and photosphere (<InlineMath math="T \sim 5800\text{ K}" />) emit an intense continuous blackbody spectrum.
          </li>
          <li>
            Surrounding the photosphere is the solar atmosphere (chromosphere and corona), which consists of cooler, gaseous elements under lower pressure.
          </li>
          <li>
            As the continuous light traverses this cooler outer gaseous mantle, atoms of hydrogen, iron, calcium, magnesium, and sodium absorb their characteristic resonant frequencies.
          </li>
          <li>
            In 1868, during a solar eclipse, astronomers observed a bright yellow emission line (<InlineMath math="\lambda = 587.6\text{ nm}" />) in the solar chromosphere that did not match any element known on Earth at the time. This led to the discovery of an entirely new chemical element, named <strong>Helium</strong> (from the Greek <em>Helios</em>, meaning Sun), 27 years before it was isolated on Earth!
          </li>
        </ul>
      </section>

      {/* Section 04: Spectroscopic Instruments */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          04. Spectroscopic Instrumentation &amp; Dispersion
        </h2>
        <p>
          To separate and quantitatively measure individual wavelengths, spectrometers utilize either <strong>prisms</strong> (refraction-based dispersion) or <strong>diffraction gratings</strong> (interference-based dispersion).
        </p>

        <div className="overflow-x-auto my-4">
          <table className="w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-800 text-slate-200 uppercase font-semibold">
              <tr>
                <th className="p-3">Attribute</th>
                <th className="p-3">Prism Spectrometer</th>
                <th className="p-3">Diffraction Grating Spectrometer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-3 font-semibold text-slate-300">Dispersion Mechanism</td>
                <td className="p-3">Wavelength-dependent refractive index <InlineMath math="n(\lambda)" /> (Cauchy&apos;s formula)</td>
                <td className="p-3">Constructive wave interference <InlineMath math="d \sin\theta = m\lambda" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-300">Deviation vs Wavelength</td>
                <td className="p-3">Violet light is deviated most; red light is deviated least (<InlineMath math="n_{\text{violet}} > n_{\text{red}}" />)</td>
                <td className="p-3">Red light is diffracted at larger angle; violet at smaller angle (<InlineMath math="\sin\theta \propto \lambda" />)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-300">Spectral Linearity</td>
                <td className="p-3">Non-linear; crowded towards the red end</td>
                <td className="p-3">Linear with angle <InlineMath math="\theta" /> for small diffraction angles</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-300">Resolving Power</td>
                <td className="p-3">Moderate (<InlineMath math="R = b \cdot \frac{dn}{d\lambda}" />)</td>
                <td className="p-3">Extremely high (<InlineMath math="R = \frac{\lambda}{\Delta \lambda} = mN" />)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 05: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          05. Interactive Virtual Laboratory: Quantum Optical Spectrometer
        </h2>
        <p>
          Use the virtual spectrometer below to toggle between emission lines, absorption dark bands, and continuous thermal radiation. Inspect the characteristic emission lines of Hydrogen, Helium, Sodium, and Mercury, and observe the exact transition frequencies and photon energies.
        </p>

        {/* Embedded Simulation 26.02 */}
        <AtomicSpectraLab />
      </section>

      {/* Section 06: Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-sky-500 pl-3">
          06. Master Solved Instructional Examples
        </h2>
        <p className="text-sm text-slate-400">
          Work through these 4 rigorously derived examples demonstrating photon energy conversions, line identification, and quantum absorption selection constraints.
        </p>

        {/* Example 2.1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 2.1
            </span>
            <span className="text-xs text-slate-400 font-mono">Wavelength to Photon Energy</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              The cyan <InlineMath math="H_\beta" /> line in the emission spectrum of atomic hydrogen is observed at a wavelength of <InlineMath math="\lambda = 486.1\text{ nm}" /> in vacuum. Calculate:
              <br />
              (a) The frequency <InlineMath math="f" /> of this spectral line.
              <br />
              (b) The energy <InlineMath math="\Delta E" /> of the emitted photon in electron-volts (<InlineMath math="\text{eV}" />) and in Joules (<InlineMath math="\text{J}" />).
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Wavelength: <InlineMath math="\lambda = 486.1\text{ nm} = 486.1 \times 10^{-9}\text{ m}" /></div>
            <div>&bull; Speed of light: <InlineMath math="c = 3.0 \times 10^8\text{ m/s}" /></div>
            <div>&bull; Planck&apos;s constant: <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" /></div>
            <div>&bull; Conversion factor: <InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm}" />, <InlineMath math="1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <p className="text-sm text-slate-300">
              The frequency of electromagnetic radiation is given by the wave relation <InlineMath math="c = f\lambda" />, hence <InlineMath math="f = c/\lambda" />. The energy of an individual photon is given by Planck-Einstein relation <InlineMath math="\Delta E = hf = \frac{hc}{\lambda}" />.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <strong>Part (a): Frequency calculation</strong>
                <BlockMath math="f = \frac{c}{\lambda} = \frac{3.00 \times 10^8\text{ m/s}}{486.1 \times 10^{-9}\text{ m}} = 6.172 \times 10^{14}\text{ Hz} = 617.2\text{ THz}" />
              </div>
              <div>
                <strong>Part (b): Photon energy calculation in eV</strong>
                <BlockMath math="\Delta E = \frac{hc}{\lambda} = \frac{1240\text{ eV}\cdot\text{nm}}{486.1\text{ nm}} = 2.551\text{ eV}" />
              </div>
              <div>
                <strong>Conversion to Joules</strong>
                <BlockMath math="\Delta E_{\text{Joules}} = 2.551 \times 1.602 \times 10^{-19}\text{ J} = 4.087 \times 10^{-19}\text{ J}" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[f] = \frac{[\text{m/s}]}{[\text{m}]} = \text{s}^{-1} = \text{Hz}" /> (correct).
              <InlineMath math="[E] = \frac{[\text{J}\cdot\text{s}][\text{m/s}]}{[\text{m}]} = \text{J}" /> (correct).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Frequency: <InlineMath math="f = 6.17 \times 10^{14}\text{ Hz}" />
              <br />
              &bull; Photon Energy: <InlineMath math="\Delta E = 2.55\text{ eV} = 4.09 \times 10^{-19}\text{ J}" />
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> In competitive exams, remember that <InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm}" /> (or <InlineMath math="12400\text{ eV}\cdot\text{\AA}" />). Using this standard shortcut saves over a minute of tedious scientific notation arithmetic with <InlineMath math="6.63 \times 10^{-34}" />.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This 2.55 eV photon corresponds exactly to the transition of an electron jumping from the <InlineMath math="n = 4" /> state down to the <InlineMath math="n = 2" /> state in the Balmer series of hydrogen.
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 2.2
            </span>
            <span className="text-xs text-slate-400 font-mono">Ground State De-excitation</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              The first excited state of a hydrogen atom lies <InlineMath math="10.2\text{ eV}" /> above the ground state. When an excited hydrogen atom de-excites to the ground state, find the wavelength and spectral region of the emitted radiation.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Energy difference: <InlineMath math="\Delta E = 10.2\text{ eV}" /></div>
            <div>&bull; <InlineMath math="hc = 1240\text{ eV}\cdot\text{nm}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <BlockMath math="\lambda = \frac{hc}{\Delta E}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <BlockMath math="\lambda = \frac{1240\text{ eV}\cdot\text{nm}}{10.2\text{ eV}} = 121.57\text{ nm} \approx 121.6\text{ nm} = 1216\text{ \AA}" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              <InlineMath math="[\text{eV}\cdot\text{nm}] / [\text{eV}] = \text{nm}" /> (correct length units).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Wavelength: <InlineMath math="\lambda = 121.6\text{ nm} = 1216\text{ \AA}" />
              <br />
              &bull; Spectral Region: <strong>Ultraviolet (UV)</strong> (Lyman-alpha, <InlineMath math="Ly_\alpha" />).
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Since <InlineMath math="\lambda < 380\text{ nm}" />, this line is completely invisible to human eyes and cannot be observed with standard glass optics (which absorb UV light below 350 nm). Quartz optics or vacuum spectrometers must be employed.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This is the famous Lyman-alpha (<InlineMath math="Ly_\alpha" />) line, the most abundant resonant line emitted and absorbed by interstellar neutral hydrogen throughout the cosmos.
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 2.3
            </span>
            <span className="text-xs text-slate-400 font-mono">Transition Level Identification</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              A prominent red line at <InlineMath math="\lambda = 656.3\text{ nm}" /> is observed in the visible emission spectrum of hydrogen gas. Using the energy levels of hydrogen <InlineMath math="E_n = -13.6/n^2\text{ eV}" />, identify the principal quantum numbers <InlineMath math="n_i" /> and <InlineMath math="n_f" /> corresponding to this transition.
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Observed wavelength: <InlineMath math="\lambda = 656.3\text{ nm}" /></div>
            <div>&bull; Photon energy: <InlineMath math="\Delta E = \frac{1240}{656.3} = 1.889\text{ eV}" /></div>
            <div>&bull; Visible series final level: <InlineMath math="n_f = 2" /> (Balmer series)</div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <p className="text-sm text-slate-300">
              All visible lines of hydrogen terminate on the <InlineMath math="n_f = 2" /> level (Balmer series). The energy difference is:
            </p>
            <BlockMath math="\Delta E = E_{n_i} - E_2 = -13.6 \left( \frac{1}{n_i^2} - \frac{1}{2^2} \right) = 13.6 \left( \frac{1}{4} - \frac{1}{n_i^2} \right)" />
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <BlockMath math="1.889 = 13.6 \left( 0.25 - \frac{1}{n_i^2} \right)" />
              <BlockMath math="\frac{1.889}{13.6} = 0.1389 = 0.25 - \frac{1}{n_i^2}" />
              <BlockMath math="\frac{1}{n_i^2} = 0.25 - 0.1389 = 0.1111 = \frac{1}{9}" />
              <BlockMath math="n_i^2 = 9 \implies n_i = 3" />
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              Quantum numbers <InlineMath math="n" /> are pure dimensionless positive integers (<InlineMath math="n \in \{1, 2, 3, \dots\}" />).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Initial state: <InlineMath math="n_i = 3" />
              <br />
              &bull; Final state: <InlineMath math="n_f = 2" />
              <br />
              &bull; Spectral Designation: <strong>Hydrogen-alpha (<InlineMath math="H_\alpha" />)</strong>
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> Whenever a problem refers to a <em>visible</em> line of hydrogen, immediately lock in <InlineMath math="n_f = 2" />! Lyman series (<InlineMath math="n_f = 1" />) lies entirely in the UV, while Paschen (<InlineMath math="n_f = 3" />), Brackett (<InlineMath math="n_f = 4" />), and Pfund (<InlineMath math="n_f = 5" />) lie in the Infrared.
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> The <InlineMath math="H_\alpha" /> line produces the characteristic crimson-magenta glow observed in emission nebulae across the Milky Way.
          </div>
        </div>

        {/* Example 2.4 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              Worked Example 2.4
            </span>
            <span className="text-xs text-slate-400 font-mono">Cold Gas Absorption Constraint</span>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">1. Problem Statement</h4>
            <p className="text-sm text-slate-300">
              A sample of pure monatomic hydrogen gas at room temperature (<InlineMath math="T = 300\text{ K}" />) is illuminated by a beam of white light.
              <br />
              (a) Which spectral series will appear as dark lines in its absorption spectrum?
              <br />
              (b) Why do the Balmer, Paschen, and Brackett series fail to appear as absorption lines at room temperature?
            </p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-1 text-slate-300">
            <div className="text-sky-400 font-bold mb-1">2. Given Parameters:</div>
            <div>&bull; Temperature: <InlineMath math="T = 300\text{ K}" /></div>
            <div>&bull; Thermal energy: <InlineMath math="k_B T \approx \frac{1}{40}\text{ eV} = 0.0259\text{ eV}" /></div>
            <div>&bull; Ground state excitation energy (<InlineMath math="n=1 \to 2" />): <InlineMath math="\Delta E_{1\to 2} = 10.2\text{ eV}" /></div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">3. Physical Principle &amp; Governing Equations</h4>
            <p className="text-sm text-slate-300">
              The fractional population of atoms in an excited state with energy <InlineMath math="E" /> relative to the ground state is governed by the Boltzmann distribution:
            </p>
            <BlockMath math="\frac{N(n)}{N(1)} = \exp\left( -\frac{E_n - E_1}{k_B T} \right)" />
            <p className="text-sm text-slate-300">
              An absorption line originating from level <InlineMath math="n" /> requires that a measurable population of atoms already reside in level <InlineMath math="n" /> before intercepting the photon beam.
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">4. Step-by-Step Mathematical Derivation</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <p>For <InlineMath math="n = 2" />, the excitation energy is <InlineMath math="\Delta E = 10.2\text{ eV}" />. Let us evaluate the Boltzmann factor at <InlineMath math="T = 300\text{ K}" />:</p>
              <BlockMath math="\frac{N(2)}{N(1)} = \exp\left(-\frac{10.2\text{ eV}}{0.0259\text{ eV}}\right) = \exp(-393.8) \approx 10^{-171} \approx 0" />
              <p>
                Because <InlineMath math="10^{-171}" /> is practically zero, effectively 100% of the hydrogen atoms are situated strictly in the ground state (<InlineMath math="n = 1" />).
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-white mb-2">5. Unit Dimensionality Check</h4>
            <p className="text-sm text-slate-300">
              The argument of the exponential <InlineMath math="\Delta E / (k_B T)" /> is a dimensionless ratio of energies (<InlineMath math="[\text{eV}] / [\text{eV}]" />).
            </p>
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 text-emerald-200 text-sm">
            <div className="font-bold flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              6. Verified Final Result
            </div>
            <div>
              &bull; Only the <strong>Lyman series</strong> (<InlineMath math="n = 1 \to n \ge 2" />, UV domain) appears in the absorption spectrum of cold hydrogen gas.
              <br />
              &bull; Balmer absorption requires electrons already occupying <InlineMath math="n = 2" />, which requires extreme temperatures (<InlineMath math="T \ge 10^4\text{ K}" /> as in stellar atmospheres) or external electrical discharge.
            </div>
          </div>

          <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-xl text-xs text-amber-300">
            <strong>7. IISER Examiner Insight &amp; Pitfall Alert:</strong> A classic IISER trick question asks: <em>&ldquo;How many spectral series appear in the emission vs absorption spectrum of hydrogen gas at room temperature?&rdquo;</em> Emission produces <strong>all</strong> series (if excited by discharge), but absorption at room temperature produces <strong>only the Lyman series</strong>!
          </div>

          <div className="text-xs text-slate-400 italic">
            <strong>8. Physical Interpretation:</strong> This fundamental asymmetry explains why interstellar cold hydrogen clouds are observed primarily through 21 cm radio transitions or ultraviolet Lyman-alpha absorption lines, but remain completely invisible in the visible Balmer bands.
          </div>
        </div>
      </section>

      {/* Section 07: Common Misconceptions & Pitfalls */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2 border-l-4 border-amber-500 pl-3">
          07. Common Misconceptions &amp; IISER IAT Trap Alerts
        </h2>

        <div className="space-y-3">
          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 1: Confusing Emission Spectrum with Absorption Spectrum Lines
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Assuming that whatever lines appear in emission must also appear in absorption under any condition.
              <br />
              <strong>Correction:</strong> Emission lines occur from transitions between <em>any</em> two states (<InlineMath math="n_i \to n_f" />). Absorption lines require an initial population in state <InlineMath math="n_i" />. At ordinary temperatures, only ground-state absorption (<InlineMath math="n=1" />) is observable.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 2: Believing Balmer Lines are Ground-State Transitions
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Because Balmer lines are the only visible lines, students often mistakenly set <InlineMath math="n_f = 1" />.
              <br />
              <strong>Correction:</strong> The ground state is <InlineMath math="n = 1" />, which corresponds to the <strong>Lyman series</strong> (lying entirely in the UV). The Balmer series terminates at <InlineMath math="n_f = 2" />.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 text-sm">
            <div className="text-rose-400 font-bold mb-1">
              Trap 3: Directionality of Absorption Re-emission
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              <strong>Mistake:</strong> Thinking that absorbed light disappears forever from the universe.
              <br />
              <strong>Correction:</strong> The excited atom rapidly re-radiates the photon, but does so isotropically in all directions. The original beam loses intensity in its forward trajectory, casting a dark line against the bright background.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Key Takeaways */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
          Module 02 Summary &amp; Key Takeaways
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="space-y-2">
            <div>&bull; <strong>Line Spectra:</strong> Characteristic discrete wavelengths emitted or absorbed by isolated atoms; direct proof of quantized electronic energy levels.</div>
            <div>&bull; <strong>Continuous Spectrum:</strong> Unbroken blackbody radiation emitted by hot dense bodies due to mutual interactions among closely packed atoms.</div>
            <div>&bull; <strong>Photon Emission:</strong> <InlineMath math="\Delta E = E_i - E_f = hf = \frac{hc}{\lambda}" /> when an electron falls to a lower orbital.</div>
          </div>
          <div className="space-y-2">
            <div>&bull; <strong>Fraunhofer Lines:</strong> Dark absorption lines in the solar spectrum caused by absorption in the cooler solar atmosphere.</div>
            <div>&bull; <strong>Room Temperature Hydrogen:</strong> Only absorbs the Lyman series because electrons exclusively populate the ground state (<InlineMath math="n = 1" />).</div>
            <div>&bull; <strong>Convenient Constant:</strong> <InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm} = 12400\text{ eV}\cdot\text{\AA}" />.</div>
          </div>
        </div>
      </section>

      {/* Module Navigation Footer */}
      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        {onPrev ? (
          <button
            onClick={onPrev}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            &larr; Prev: Rutherford Model
          </button>
        ) : <div />}
        {onNext ? (
          <button
            onClick={onNext}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all"
          >
            Next: Bohr Model of Hydrogen &rarr;
          </button>
        ) : <div />}
      </div>
    </div>
  );
};
