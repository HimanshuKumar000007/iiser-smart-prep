import React from 'react';
import {
  Zap,
  Activity,
  Flame,
  ShieldCheck,
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  TrendingDown,
  Layers,
  ArrowRight,
  Sun,
  Radio,
  Eye
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { EmSpectrumLab } from './EmSpectrumLab';

export const EmSpectrumDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
          <span>Module 03</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 8</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          The Electromagnetic Spectrum — Radio Waves to Gamma Rays
        </h1>
        <p className="mt-3 text-slate-300 text-sm md:text-base max-w-2xl">
          Explore the magnificent continuous panorama of electromagnetic radiation spanning more than 20 orders of magnitude, unravel the physical generation mechanisms across all seven spectral bands, derive the quantum photon energy relation <InlineMath math="E = hf = hc/\lambda" />, and discover how electromagnetic waves power modern astrophysics and medicine.
        </p>
      </div>

      {/* SECTION 01: One Physical Phenomenon, Many Wavelengths */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            01
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            One Physical Phenomenon, Many Wavelengths
          </h2>
        </div>

        <p>
          Whether we consider a kilometer-long radio wave vibrating an antenna, the warm infrared glow of human skin, the vibrant red hues of a sunset, or the lethal high-energy gamma rays exploding from an atomic nucleus, <strong>they are all the exact same physical entity: electromagnetic radiation</strong>!
        </p>

        <p>
          In a vacuum, every single electromagnetic wave travels at the exact same invariant speed of light:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-center font-mono text-amber-300">
          <BlockMath math="c = 2.99792458 \times 10^8\text{ m/s} \approx 3.0 \times 10^8\text{ m/s}" />
        </div>

        <p>
          Because the propagation speed in vacuum is constant, wavelength (<InlineMath math="\lambda" />) and frequency (<InlineMath math="f" />) are locked in strict, inverse mathematical reciprocity:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-emerald-500/30 text-center space-y-2">
          <BlockMath math="c = f\lambda \iff \lambda = \frac{c}{f} \iff f = \frac{c}{\lambda}" />
          <p className="text-xs text-slate-400">
            A doubling of frequency halves the wavelength; a thousand-fold increase in frequency compresses the wavelength a thousand-fold!
          </p>
        </div>
      </section>

      {/* SECTION 02: The Seven Major Regions */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            02
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The Seven Major Spectral Regions
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          The continuous spectrum is traditionally classified into seven canonical bands based on historical discovery, physical production mechanism, and interaction with matter:
        </p>

        <div className="space-y-4">
          {/* Region 1: Radio Waves */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-red-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-red-400 uppercase">1. Radio Waves</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="\lambda > 0.1\text{ m}" />, <InlineMath math="f < 3 \times 10^9\text{ Hz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Produced by accelerated motion of conduction charges in conducting wires and metal antennas (resonant LC tank circuits).
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Amplitude Modulation (AM: 530–1710 kHz, reflects from ionosphere), Frequency Modulation (FM: 88–108 MHz, line-of-sight propagation), cellular telephony, and radio astronomy (pulsars, 21-cm hydrogen line).
            </p>
          </div>

          {/* Region 2: Microwaves */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-orange-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-orange-400 uppercase">2. Microwaves</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="1\text{ mm} < \lambda < 0.1\text{ m}" />, <InlineMath math="3\text{ GHz} < f < 300\text{ GHz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Generated by specialized vacuum electron tubes such as klystrons, magnetrons, and solid-state Gunn diodes.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Radar navigation systems, satellite communication links, 5G Wi-Fi networks, and microwave ovens (operating at <InlineMath math="\approx 2.45\text{ GHz}" />, matching the rotational transition absorption of polar water molecules).
            </p>
          </div>

          {/* Region 3: Infrared Radiation */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-amber-400 uppercase">3. Infrared (IR) Waves</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="700\text{ nm} < \lambda < 1\text{ mm}" />, <InlineMath math="300\text{ GHz} < f < 400\text{ THz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Emitted by thermal vibrations and rotational transitions of atoms and molecules in warm bodies (heat radiation).
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Thermal imaging night-vision cameras, television remote controls, greenhouse warming (absorption by atmospheric <InlineMath math="\text{CO}_2" /> and water vapor), physical therapy heating lamps.
            </p>
          </div>

          {/* Region 4: Visible Light */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-400 uppercase">4. Visible Light</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="400\text{ nm} < \lambda < 700\text{ nm}" />, <InlineMath math="400\text{ THz} < f < 750\text{ THz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Emitted when valence electrons in atoms drop from excited electronic energy levels to lower levels, as in incandescent filaments, gas discharges, and LEDs.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Human visual sight, optical microscopy, photography, and biological photosynthesis. The spectrum runs from red (<InlineMath math="\approx 700\text{ nm}" />) to violet (<InlineMath math="\approx 400\text{ nm}" />).
            </p>
          </div>

          {/* Region 5: Ultraviolet Radiation */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-purple-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-purple-400 uppercase">5. Ultraviolet (UV) Radiation</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="1\text{ nm} < \lambda < 400\text{ nm}" />, <InlineMath math="750\text{ THz} < f < 3 \times 10^{16}\text{ Hz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> High-temperature electric arcs, gas discharge tubes (mercury vapor lamps), and the Sun.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Germicidal water purification (disrupts viral and bacterial DNA), mineral fluorescence, forensic detection, LASIK eye surgery, and human cutaneous Vitamin D synthesis. Largely absorbed by the stratospheric ozone (<InlineMath math="\text{O}_3" />) layer.
            </p>
          </div>

          {/* Region 6: X-Rays */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-sky-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-sky-400 uppercase">6. X-Rays</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="10^{-3}\text{ nm} < \lambda < 10\text{ nm}" />, <InlineMath math="3 \times 10^{16}\text{ Hz} < f < 3 \times 10^{19}\text{ Hz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Rapid deceleration of high-energy relativistic electrons colliding with heavy metal targets like tungsten (Bremsstrahlung or braking radiation), and inner K-shell atomic transitions.
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Diagnostic medical radiography and CT scans (penetrates muscle and skin, stopped by calcium-dense bone), airport security baggage screening, and X-ray crystallography for crystal lattice determination.
            </p>
          </div>

          {/* Region 7: Gamma Rays */}
          <div className="bg-slate-900/80 p-4 rounded-xl border border-pink-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-pink-400 uppercase">7. Gamma Rays (<InlineMath math="\gamma" />)</span>
              <span className="text-xs font-mono text-slate-400"><InlineMath math="\lambda < 10^{-3}\text{ nm}" />, <InlineMath math="f > 3 \times 10^{19}\text{ Hz}" /></span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Generation:</strong> Nuclear transitions, radioactive decay of unstable nuclei (e.g. <InlineMath math="^{60}\text{Co}" />), matter-antimatter annihilation, and extreme cosmic phenomena (supernovae, quasars, and gamma-ray bursts).
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Applications & Physics:</strong> Cancer radiotherapy (targeted tumor ablation), food and surgical tool radiation sterilization, and nuclear physics research. Extreme ionizing hazard requiring thick lead shielding.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Complete Spectrum Comparison Reference Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            03
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Complete Spectrum Master Reference Table
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs md:text-sm border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-950 text-slate-300 border-b border-slate-800 font-semibold">
              <tr>
                <th className="p-3">Spectral Band</th>
                <th className="p-3">Wavelength (<InlineMath math="\lambda" />)</th>
                <th className="p-3">Frequency (<InlineMath math="f" />)</th>
                <th className="p-3">Photon Energy (<InlineMath math="E" />)</th>
                <th className="p-3">Primary Physical Detector</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 bg-slate-900/50">
              <tr>
                <td className="p-3 font-semibold text-red-400">Radio</td>
                <td className="p-3 font-mono text-slate-300">&gt; 0.1 m</td>
                <td className="p-3 font-mono text-slate-300">&lt; 3 GHz</td>
                <td className="p-3 font-mono text-slate-300">&lt; 12 μeV</td>
                <td className="p-3 text-slate-400">Tuned LC antenna receivers</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-orange-400">Microwave</td>
                <td className="p-3 font-mono text-slate-300">0.1 m – 1 mm</td>
                <td className="p-3 font-mono text-slate-300">3 GHz – 300 GHz</td>
                <td className="p-3 font-mono text-slate-300">12 μeV – 1.2 meV</td>
                <td className="p-3 text-slate-400">Point-contact diodes, horn antennas</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-amber-400">Infrared</td>
                <td className="p-3 font-mono text-slate-300">1 mm – 700 nm</td>
                <td className="p-3 font-mono text-slate-300">300 GHz – 400 THz</td>
                <td className="p-3 font-mono text-slate-300">1.2 meV – 1.8 eV</td>
                <td className="p-3 text-slate-400">Thermopiles, bolometers, photodiodes</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-emerald-400">Visible</td>
                <td className="p-3 font-mono text-slate-300">700 nm – 400 nm</td>
                <td className="p-3 font-mono text-slate-300">400 THz – 750 THz</td>
                <td className="p-3 font-mono text-slate-300">1.8 eV – 3.1 eV</td>
                <td className="p-3 text-slate-400">Human eye retina, photocells, CCDs</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-purple-400">Ultraviolet</td>
                <td className="p-3 font-mono text-slate-300">400 nm – 1 nm</td>
                <td className="p-3 font-mono text-slate-300">750 THz – 30 PHz</td>
                <td className="p-3 font-mono text-slate-300">3.1 eV – 124 eV</td>
                <td className="p-3 text-slate-400">Photocells, photographic emulsions</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-sky-400">X-Rays</td>
                <td className="p-3 font-mono text-slate-300">10 nm – 10⁻³ nm</td>
                <td className="p-3 font-mono text-slate-300">30 PHz – 30 EHz</td>
                <td className="p-3 font-mono text-slate-300">124 eV – 124 keV</td>
                <td className="p-3 text-slate-400">Photographic film, GM counters</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-pink-400">Gamma Rays</td>
                <td className="p-3 font-mono text-slate-300">&lt; 10⁻³ nm</td>
                <td className="p-3 font-mono text-slate-300">&gt; 30 EHz</td>
                <td className="p-3 font-mono text-slate-300">&gt; 124 keV</td>
                <td className="p-3 text-slate-400">Scintillation detectors, semiconductor detectors</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 04: Frequency, Wavelength and Energy */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            04
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Frequency, Wavelength and Quantum Photon Energy
          </h2>
        </div>

        <p>
          While classical electromagnetic theory treats waves as continuous fields, quantum electrodynamics reveals that electromagnetic radiation consists of discrete energy packets called <strong>photons</strong>.
        </p>

        <p>
          By Planck’s quantum postulate and Einstein’s photoelectric equation, the energy carried by a single photon of frequency <InlineMath math="f" /> is:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-emerald-500/40 text-center space-y-2">
          <BlockMath math="E = hf = \frac{hc}{\lambda}" />
          <p className="text-xs text-slate-400">
            Where Planck's constant is <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s} = 4.1357 \times 10^{-15}\text{ eV}\cdot\text{s}" />.
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-950/40 to-slate-900 p-4 rounded-xl border border-blue-500/30 space-y-2 text-xs md:text-sm">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <Lightbulb className="w-4 h-4" />
            Crucial Distinction: Photon Energy vs. Radiation Power
          </div>
          <p className="text-slate-300">
            <strong>Photon energy</strong> depends <em>only</em> on frequency (<InlineMath math="E = hf" />). An X-ray photon has thousands of times more energy than an FM radio photon.
          </p>
          <p className="text-slate-300">
            However, a commercial FM radio transmitter emitting <InlineMath math="50\text{ kW}" /> of total power pours out an astronomical number of low-energy photons per second (<InlineMath math="\sim 10^{30}\text{ photons/s}" />), whereas a diagnostic dental X-ray tube emits very few photons (<InlineMath math="\sim 10^{14}\text{ photons/s}" />), even though each individual X-ray photon possesses ionizing energy!
          </p>
        </div>
      </section>

      {/* SECTION 05: Spectrum Ordering and Memory Techniques */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            05
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Spectrum Ordering & Mnemonic Techniques
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          To master the sequence for competitive examination questions in IISER IAT, learn the canonical mnemonic:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-2xl border border-amber-500/40 text-center space-y-3">
          <div className="text-base sm:text-lg font-bold text-amber-300 tracking-wide font-mono">
            <span className="text-red-400">R</span>aging <span className="text-orange-400">M</span>artians <span className="text-amber-400">I</span>nvaded <span className="text-emerald-400">V</span>enus <span className="text-purple-400">U</span>sing <span className="text-sky-400">X</span>-ray <span className="text-pink-400">G</span>uns
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-400">
            <span>Radio</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>Microwave</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>Infrared</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>Visible</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>UV</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>X-ray</span> <ArrowRight className="w-3 h-3 text-slate-600 inline" />
            <span>Gamma</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-400 font-bold uppercase">Moving Left to Right (Radio → Gamma):</span>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>Frequency (<InlineMath math="f" />):</strong> Increases dramatically (<InlineMath math="10^4\text{ Hz} \to 10^{22}\text{ Hz}" />).</li>
              <li><strong>Photon Energy (<InlineMath math="E" />):</strong> Increases from micro-eV to Mega-eV.</li>
              <li><strong>Wavelength (<InlineMath math="\lambda" />):</strong> Shrinks from kilometers to femtometers.</li>
            </ul>
          </div>

          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
            <span className="text-amber-400 font-bold uppercase">Vacuum Invariance:</span>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li><strong>Wave Speed in Vacuum:</strong> Identical for all (<InlineMath math="c = 3.0 \times 10^8\text{ m/s}" />).</li>
              <li>A gamma ray does NOT travel faster than a radio wave in vacuum!</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 06: Applications and Physical Mechanisms */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            06
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Physical Mechanisms Underlying Everyday Applications
          </h2>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-orange-400">Why Microwaves Heat Food (Dielectric Heating):</strong>
            <p className="text-slate-300">
              Water molecules possess a permanent electric dipole moment. In a microwave oven operating at <InlineMath math="2.45\text{ GHz}" />, the oscillating electric field reverses direction 2.45 billion times per second, exerting torque on the water dipoles. As water molecules continually rotate to align with the alternating field, friction between adjacent molecules converts electromagnetic energy directly into thermal kinetic energy!
            </p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-amber-400">Why Thermal Cameras Detect Humans via Infrared:</strong>
            <p className="text-slate-300">
              By Wien’s displacement law (<InlineMath math="\lambda_{\max} T = b \approx 2.898 \times 10^{-3}\text{ m}\cdot\text{K}" />), any object at human body temperature (<InlineMath math="T \approx 310\text{ K}" />) emits peak thermal radiation at <InlineMath math="\lambda_{\max} \approx 9.35\,\mu\text{m}" />, placed squarely in the mid-infrared spectrum. Night-vision microbolometers detect this thermal radiance without needing any visible light.
            </p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-purple-400">Why Ultraviolet Causes Sunburn & Sterilization:</strong>
            <p className="text-slate-300">
              UV photons carry energies of <InlineMath math="3.1\text{ to }124\text{ eV}" />, which exceeds the chemical bond dissociation energy of organic biomolecules (<InlineMath math="\sim 3\text{ to }5\text{ eV}" />). UV radiation directly breaks carbon bonds and cross-links thymine base pairs in DNA, destroying bacterial replication and producing sunburn inflammation in skin.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 07: Virtual Laboratory Simulator */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            07
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Interactive Virtual Physics Laboratory
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          Scrub through the continuous logarithmic spectrum, select real-world presets, and calculate photon energies and wavelengths in real time:
        </p>

        <EmSpectrumLab />
      </section>

      {/* SECTION 08: 3 Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            08
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Master Solved Teaching Examples (IISER IAT Benchmarks)
          </h2>
        </div>

        {/* EXAMPLE 3.1 */}
        <div className="bg-[#0b1021] border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Solved Teaching Example 3.1
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Visible Photon Energy Conversion
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A laser emits yellow-green visible light of wavelength <InlineMath math="\lambda = 550.0\text{ nm}" /> in vacuum. Calculate: (a) the oscillation frequency <InlineMath math="f" /> of the light, (b) the energy of a single photon in Joules, and (c) the photon energy expressed in electron-volts (<InlineMath math="\text{eV}" />).
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-emerald-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="\lambda = 550.0 \times 10^{-9}\text{ m}" /></div>
                <div><InlineMath math="c = 3.0 \times 10^8\text{ m/s}" /></div>
                <div><InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" /></div>
                <div><InlineMath math="1\text{ eV} = 1.602 \times 10^{-19}\text{ J}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Frequency is obtained from the wave speed relation <InlineMath math="f = c / \lambda" />. Photon energy in Joules is <InlineMath math="E = hf" />, and conversion to electron-volts is <InlineMath math="E(\text{eV}) = E(\text{J}) / (1.602 \times 10^{-19})" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="f = \frac{c}{\lambda},\quad E = hf = \frac{hc}{\lambda},\quad E_{\text{eV}} = \frac{E}{e}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="f = \frac{3.0 \times 10^8\text{ m/s}}{550.0 \times 10^{-9}\text{ m}} = 5.4545 \times 10^{14}\text{ Hz} = 545.5\text{ THz}" />
                <BlockMath math="E = (6.626 \times 10^{-34}\text{ J}\cdot\text{s}) \times (5.4545 \times 10^{14}\text{ s}^{-1}) = 3.614 \times 10^{-19}\text{ J}" />
                <BlockMath math="E_{\text{eV}} = \frac{3.614 \times 10^{-19}\text{ J}}{1.6022 \times 10^{-19}\text{ J/eV}} \approx 2.256\text{ eV}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Shortcut Formula Verification</span>
              <p className="text-slate-300 mt-1">
                Verify using the popular physics shortcut formula <InlineMath math="E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})} = \frac{1240}{550} \approx 2.255\text{ eV}" />. Matches precisely.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="f = 5.45 \times 10^{14}\text{ Hz}" /></div>
                <div><InlineMath math="E = 3.61 \times 10^{-19}\text{ J}" /></div>
                <div><InlineMath math="E_{\text{eV}} = 2.26\text{ eV}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                Visible light photons carry quantum energies of 2.26 eV, which matches the electronic bandgap of visual opsin proteins in the human eye and semiconductors like GaP/GaAsP used in yellow-green LEDs!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 3.2 */}
        <div className="bg-[#0b1021] border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Solved Teaching Example 3.2
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Radio vs. Microwave Wavelength Scaling
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                An AM radio ground transmission station broadcasts at <InlineMath math="f_{\text{AM}} = 1000\text{ kHz}" />, while an advanced Ka-band satellite communication uplink operates in the microwave regime at <InlineMath math="f_{\text{sat}} = 30.0\text{ GHz}" />. Compare the wavelengths of these two signals by calculating: (a) <InlineMath math="\lambda_{\text{AM}}" />, (b) <InlineMath math="\lambda_{\text{sat}}" />, and (c) the exact ratio <InlineMath math="\lambda_{\text{AM}} / \lambda_{\text{sat}}" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-emerald-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="f_{\text{AM}} = 1.0 \times 10^6\text{ Hz}" /></div>
                <div><InlineMath math="f_{\text{sat}} = 3.0 \times 10^{10}\text{ Hz}" /></div>
                <div><InlineMath math="c = 3.0 \times 10^8\text{ m/s}" /></div>
                <div><InlineMath math="\text{Medium: Vacuum/Air}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                In vacuum, all electromagnetic waves travel at speed <InlineMath math="c" />. Wavelength is inversely proportional to frequency: <InlineMath math="\lambda = c / f" />. The ratio of wavelengths is the inverse ratio of their frequencies: <InlineMath math="\lambda_1 / \lambda_2 = f_2 / f_1" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\lambda_{\text{AM}} = \frac{c}{f_{\text{AM}}},\quad \lambda_{\text{sat}} = \frac{c}{f_{\text{sat}}},\quad \text{Ratio} = \frac{\lambda_{\text{AM}}}{\lambda_{\text{sat}}} = \frac{f_{\text{sat}}}{f_{\text{AM}}}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\lambda_{\text{AM}} = \frac{3.0 \times 10^8\text{ m/s}}{1.0 \times 10^6\text{ Hz}} = 300\text{ m}" />
                <BlockMath math="\lambda_{\text{sat}} = \frac{3.0 \times 10^8\text{ m/s}}{3.0 \times 10^{10}\text{ Hz}} = 1.0 \times 10^{-2}\text{ m} = 1.0\text{ cm} = 10\text{ mm}" />
                <BlockMath math="\text{Ratio} = \frac{300\text{ m}}{0.010\text{ m}} = 30,000" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Ratio Check</span>
              <p className="text-slate-300 mt-1">
                Check via frequencies: <InlineMath math="f_{\text{sat}} / f_{\text{AM}} = (30 \times 10^9) / (1.0 \times 10^6) = 30,000" />. Exact match.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="\lambda_{\text{AM}} = 300\text{ m}" /></div>
                <div><InlineMath math="\lambda_{\text{sat}} = 1.0\text{ cm}" /></div>
                <div><InlineMath math="\text{Ratio} = 30,000\times" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                The AM radio wave is 30,000 times longer than the satellite microwave! Because <InlineMath math="\lambda_{\text{AM}} = 300\text{ m}" /> is comparable to buildings and hills, AM waves bend around obstacles by diffraction. In contrast, 1 cm microwaves travel along sharp, narrow line-of-sight beams, perfect for high-bandwidth satellite dish links!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 3.3 */}
        <div className="bg-[#0b1021] border border-emerald-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Solved Teaching Example 3.3
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              UV vs. X-Ray Ionization Threshold
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A germicidal ultraviolet lamp emits radiation of wavelength <InlineMath math="\lambda_{\text{UV}} = 250\text{ nm}" />, while a diagnostic medical radiography tube generates X-rays of wavelength <InlineMath math="\lambda_{\text{X}} = 0.050\text{ nm} = 50\text{ pm}" />. Calculate: (a) the photon energy of the UV radiation in eV, (b) the photon energy of the X-ray in keV, and (c) explain using these numerical values why X-rays easily strip inner-shell electrons (ionizing radiation) whereas UV light primarily excites outer valence electrons.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-emerald-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="\lambda_{\text{UV}} = 250\text{ nm}" /></div>
                <div><InlineMath math="\lambda_{\text{X}} = 0.050\text{ nm}" /></div>
                <div><InlineMath math="hc \approx 1240\text{ eV}\cdot\text{nm}" /></div>
                <div><InlineMath math="1\text{ keV} = 1000\text{ eV}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Use the photon energy relationship <InlineMath math="E = hc / \lambda" />. Compare the resulting photon energies with atomic ionization potentials (typical valence ionization energy <InlineMath math="\approx 5\text{ to }15\text{ eV}" />, deep inner-shell binding energies <InlineMath math="\sim 1\text{ to }20\text{ keV}" />).
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="E_{\text{UV}} = \frac{hc}{\lambda_{\text{UV}}},\quad E_{\text{X}} = \frac{hc}{\lambda_{\text{X}}}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="E_{\text{UV}} = \frac{1240\text{ eV}\cdot\text{nm}}{250\text{ nm}} = 4.96\text{ eV}" />
                <BlockMath math="E_{\text{X}} = \frac{1240\text{ eV}\cdot\text{nm}}{0.050\text{ nm}} = 24,800\text{ eV} = 24.8\text{ keV}" />
                <BlockMath math="\text{Energy Ratio} = \frac{24800\text{ eV}}{4.96\text{ eV}} = 5000\times" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Joules Verification</span>
              <p className="text-slate-300 mt-1">
                In Joules: <InlineMath math="E_{\text{X}} = 24800 \times 1.602 \times 10^{-19} \approx 3.97 \times 10^{-15}\text{ J}" />. This is thousands of times higher than the thermal kinetic energy of room-temperature molecules (<InlineMath math="k_B T \approx 0.025\text{ eV}" />).
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="E_{\text{UV}} = 4.96\text{ eV}" /></div>
                <div><InlineMath math="E_{\text{X}} = 24.8\text{ keV}" /></div>
                <div><InlineMath math="\text{Ratio} = 5,000\times" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                A single 24.8 keV X-ray photon delivers 5,000 times more energy than a 4.96 eV UV photon! This massive energy is far in excess of atomic ionization thresholds, allowing X-rays to violently knock out tightly bound inner-shell core electrons, creating free ion pairs—which is why X-rays are classified as deeply penetrating ionizing radiation requiring strict radioprotection!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: IISER IAT Conceptual Traps & Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm border border-red-500/30">
            09
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The IISER IAT Trap Door: Subtle Conceptual Hazards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 1: The "Gamma Travels Faster Than Radio" Myth
            </div>
            <p className="text-xs text-slate-300">
              A classic competitive exam trap! Students intuitively think higher energy photons travel faster. <strong>In vacuum, all electromagnetic waves travel at the exact same speed <InlineMath math="c = 3.0 \times 10^8\text{ m/s}" />!</strong> Speed is independent of frequency, wavelength, or photon energy.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 2: Strict Boundary Illusion
            </div>
            <p className="text-xs text-slate-300">
              Exam questions often ask whether a <InlineMath math="10^{-11}\text{ m}" /> wave is an X-ray or a Gamma ray. The boundaries between bands are <strong>not sharp or physical</strong>; they overlap significantly. The distinction between hard X-rays and gamma rays is primarily based on <strong>how they are generated</strong> (atomic electronic transitions vs. nuclear transitions), not just their wavelength!
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 3: Crossing into a Medium
            </div>
            <p className="text-xs text-slate-300">
              When an electromagnetic wave travels from air into glass (<InlineMath math="n = 1.5" />), what changes? Many students write that frequency changes. <strong>Frequency <InlineMath math="f" /> never changes</strong> across a stationary boundary because it is determined by the source oscillator! Speed slows to <InlineMath math="v = c/n" /> and wavelength shrinks to <InlineMath math="\lambda = \lambda_0 / n" />.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 4: Intensity vs. Photon Energy in Photoelectric Effect
            </div>
            <p className="text-xs text-slate-300">
              Increasing the intensity of a red laser beam increases the <em>number of photons per second</em>, but does not change the energy of any individual photon (<InlineMath math="E = hf" />). A high-intensity red beam cannot eject electrons from a metal whose work function exceeds the red photon energy, whereas a single faint UV photon can!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Chapter 22 Grand Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm border border-emerald-500/30">
            10
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Chapter 22 Grand Epistemological Synthesis & Master Directory
          </h2>
        </div>

        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
          <div className="text-sm text-slate-300">
            You have now mastered the three pillars of Electromagnetic Waves for the IISER Aptitude Test (IAT):
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-amber-400 font-bold uppercase">1. Displacement Current (M01)</span>
              <p className="text-slate-300">
                <InlineMath math="I_d = \varepsilon_0 \frac{d\Phi_E}{dt}" />. Resolves Ampère’s law paradox for time-varying fields. In ideal capacitor, <InlineMath math="I_d \equiv I_c" />. Total current continuity is preserved across vacuum.
              </p>
            </div>

            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-cyan-400 font-bold uppercase">2. EM Waves & Energy (M02)</span>
              <p className="text-slate-300">
                Transverse coupled fields <InlineMath math="\vec{E} \perp \vec{B} \perp \hat{k}" />. Vacuum speed <InlineMath math="c = 1/\sqrt{\mu_0\varepsilon_0}" />. In phase, <InlineMath math="E_0 = c B_0" />. Equal energy densities <InlineMath math="u_E = u_B" />. Poynting flux <InlineMath math="\vec{S}" />.
              </p>
            </div>

            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-emerald-400 font-bold uppercase">3. The Spectrum (M03)</span>
              <p className="text-slate-300">
                Continuous sequence: Radio <InlineMath math="\to" /> Microwave <InlineMath math="\to" /> IR <InlineMath math="\to" /> Visible <InlineMath math="\to" /> UV <InlineMath math="\to" /> X-ray <InlineMath math="\to" /> Gamma. In vacuum, all travel at speed <InlineMath math="c" />. Photon energy <InlineMath math="E = hf = hc/\lambda" />.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
