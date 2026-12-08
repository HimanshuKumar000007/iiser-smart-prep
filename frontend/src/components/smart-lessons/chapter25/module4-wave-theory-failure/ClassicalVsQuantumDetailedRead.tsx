import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ClassicalVsQuantumLab } from './ClassicalVsQuantumLab';
import {
  AlertOctagon,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Zap,
  Flame,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export const ClassicalVsQuantumDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-rose-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-rose-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-rose-500/20 px-3 py-1 font-mono text-xs font-bold text-rose-400 uppercase tracking-widest">
            Module 04 • Conceptual Crisis in Modern Physics
          </span>
          <span className="text-xs text-slate-400">• The Breakdown of Classical Electrodynamics</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Failure of Classical Wave Theory in Explaining the Photoelectric Effect
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Why James Clerk Maxwell&apos;s magnificent 19th-century wave theory of light—which explained reflection, refraction, interference, diffraction, and polarisation—failed completely when applied to the photoelectric effect.
        </p>
      </header>

      {/* SECTION 01: The Classical Wave Model */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Classical Wave Conception of Light
          </h2>
        </div>
        <p className="text-slate-300">
          In Maxwellian classical electrodynamics, light is an electromagnetic wave: continuous, undulating sinusoidal oscillations of coupled electric (<InlineMath math="\vec{E}" />) and magnetic (<InlineMath math="\vec{B}" />) fields propagating through space. The energy carried by an electromagnetic wave is continuously distributed across its wavefront. The time-averaged intensity <InlineMath math="I" /> (energy incident per unit area per second) is given by the Poynting vector magnitude:
        </p>

        <BlockMath math="I = \langle S \rangle = \frac{1}{2} \varepsilon_0 c E_0^2" />

        <p className="text-slate-300">
          According to classical physics, when an electromagnetic wave impinges upon a metal plate, its oscillating electric field <InlineMath math="\vec{E}(t) = E_0 \cos(kx - \omega t)" /> exerts a continuous Lorentz force <InlineMath math="\vec{F} = -e\vec{E}" /> on conduction electrons. As electrons oscillate, they absorb energy smoothly and continuously until they accumulate enough energy to overcome the surface binding potential <InlineMath math="\phi" />.
        </p>
        <p className="text-slate-300">
          However, this classical description made three concrete, testable predictions. <em>Every single one of them was refuted by experiment</em>.
        </p>
      </section>

      {/* SECTION 02: Failure #1 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Failure #1: The Kinetic Energy vs. Intensity Contradiction
          </h2>
        </div>
        
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-rose-400 uppercase tracking-wider">Classical Wave Prediction</span>
            <span className="font-mono text-slate-400">Directly Contradicted</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Since wave intensity is proportional to the square of electric field amplitude (<InlineMath math="I \propto E_0^2" />), a more intense light beam exerts a stronger electric force on electrons. Therefore, higher intensity waves should impart greater kinetic energy to the liberated electrons, requiring a larger stopping potential <InlineMath math="V_s" />:
          </p>
          <div className="rounded-lg bg-slate-950 p-2.5 font-mono text-xs text-rose-400 border border-rose-900/30">
            Classical Expectation: <InlineMath math="K_{\max} \propto I \implies V_s \text{ should increase with light intensity}" />
          </div>

          <div className="pt-2 border-t border-slate-800">
            <span className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Experimental Reality</span>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Lenard and Millikan showed that stopping potential <InlineMath math="V_s" /> (and therefore <InlineMath math="K_{\max}" />) is <strong>strictly independent of light intensity</strong>. Whether using a 1-watt laser or a 1000-watt searchlight of the same frequency, the ejected electrons possess the exact same maximum speed! Higher intensity only produces more electrons per second (larger saturation current), not faster electrons.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Failure #2 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Failure #2: The Threshold Frequency Impossibility
          </h2>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-rose-400 uppercase tracking-wider">Classical Wave Prediction</span>
            <span className="font-mono text-slate-400">Directly Contradicted</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            In wave theory, energy transfer is governed by total intensity and exposure time, not frequency. Given sufficient intensity or long enough exposure time, light of <em>any frequency whatsoever</em> (including infrared or radio waves) should eventually transfer enough energy to liberate electrons from any metal surface:
          </p>
          <div className="rounded-lg bg-slate-950 p-2.5 font-mono text-xs text-rose-400 border border-rose-900/30">
            Classical Expectation: No &quot;threshold frequency&quot; should exist; any frequency at sufficient intensity will cause emission.
          </div>

          <div className="pt-2 border-t border-slate-800">
            <span className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Experimental Reality</span>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              For every material, there exists a rigid, inviolable cutoff frequency <InlineMath math="\nu_0" />. If <InlineMath math="\nu < \nu_0" />, <strong>zero photoelectrons are emitted</strong>, even if the light beam is as bright as a nuclear explosion running for months! Conversely, if <InlineMath math="\nu > \nu_0" />, photoemission occurs immediately, even with the faintest light discernible by human instruments.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: Failure #3 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Failure #3: The Classical Time Lag Calculation
          </h2>
        </div>
        <p className="text-slate-300">
          The most mathematically devastating refutation of wave theory is the calculated classical time delay (<InlineMath math="\tau" />) required for a single electron to absorb its work function from a spreading continuous wave.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <h3 className="font-bold text-sky-300 text-sm">Rigorous Derivation of the Classical Accumulation Time:</h3>
          <p className="text-xs text-slate-300">
            Consider a typical light source of power <InlineMath math="P = 100\text{ W}" /> radiating spherically in all directions. At a distance <InlineMath math="r = 1.0\text{ m}" />, the light intensity spreading over a sphere of area <InlineMath math="4\pi r^2" /> is:
          </p>
          <BlockMath math="I = \frac{P}{4\pi r^2} = \frac{100\text{ W}}{4\pi (1.0)^2} \approx 7.96\text{ W/m}^2" />

          <p className="text-xs text-slate-300">
            In a solid metal lattice, electrons are localized within atomic cross-sections. Let an atom be modeled as a disk of typical atomic radius <InlineMath math="r_a \approx 1.0 \times 10^{-10}\text{ m}" /> (1 Å). The effective absorption area of one surface atom is:
          </p>
          <BlockMath math="A_{\text{atom}} = \pi r_a^2 = \pi (1.0 \times 10^{-10}\text{ m})^2 \approx 3.14 \times 10^{-20}\text{ m}^2" />

          <p className="text-xs text-slate-300">
            Under the classical assumption of uniform continuous wave absorption, the rate at which this single atomic target receives radiant energy is:
          </p>
          <BlockMath math="P_{\text{atom}} = I \cdot A_{\text{atom}} = (7.96\text{ W/m}^2) \times (3.14 \times 10^{-20}\text{ m}^2) \approx 2.50 \times 10^{-19}\text{ J/s}" />

          <p className="text-xs text-slate-300">
            To liberate an electron from a potassium cathode (<InlineMath math="\phi = 2.30\text{ eV} = 3.68 \times 10^{-19}\text{ J}" />), the electron must accumulate energy continuously for a minimum time:
          </p>
          <BlockMath math="\tau_{\text{classical}} = \frac{\phi}{P_{\text{atom}}} = \frac{3.68 \times 10^{-19}\text{ J}}{2.50 \times 10^{-19}\text{ J/s}} \approx 1.47\text{ seconds}" />

          <p className="text-xs text-slate-400">
            If the light source is located 10 meters away, <InlineMath math="I" /> drops by a factor of 100, meaning <InlineMath math="\tau_{\text{classical}}" /> escalates to <strong>several hours</strong>! If energy is distributed across several atomic layers (e.g. 100 atoms per electron), the time lag stretches into <strong>months or years</strong>!
          </p>
        </div>
      </section>

      {/* SECTION 05: Instantaneous Reality */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Experimental Reality: Instantaneous Emission (<InlineMath math="\Delta t < 10^{-9}\text{ s}" />)
          </h2>
        </div>
        <p className="text-slate-300">
          In actual precision laboratory experiments using high-speed picosecond streak cameras, the time lag between turning on the light shutter and measuring the first photoelectron is found to be:
        </p>
        <BlockMath math="\Delta t_{\text{exp}} < 10^{-9} \text{ seconds (under 1 nanosecond)}" />
        <p className="text-slate-300 text-xs leading-relaxed">
          There is <em>no measurable accumulation period whatsoever</em>. Even when light intensity is lowered to an extreme level where only a few photons strike the photocathode per minute, whenever an electron is ejected, it is ejected immediately upon the arrival of light.
        </p>
      </section>

      {/* SECTION 06: Simulation Integration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Dual-Panel Comparator: Simulation 25.04
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Observe the side-by-side simulation below. On the left, see how continuous wave ripples dilute energy across the entire lattice. On the right, see how discrete quantum packets hit individual electrons directly with zero time lag.
        </p>

        <ClassicalVsQuantumLab />
      </section>

      {/* SECTION 07: Classical vs Quantum Matrix */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Classical Prediction vs. Quantum Observation Matrix
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-slate-300 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3 w-40">Phenomenon</th>
                <th className="p-3 text-rose-400">Classical Wave Theory</th>
                <th className="p-3 text-emerald-400">Quantum Photon Theory (Observation)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Effect of Intensity on Kinetic Energy</td>
                <td className="p-3 text-rose-300">
                  <InlineMath math="K_{\max} \propto I" />. Higher intensity imparts greater kinetic energy.
                </td>
                <td className="p-3 text-emerald-300 font-semibold">
                  <InlineMath math="K_{\max}" /> is completely independent of intensity.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Threshold Frequency (<InlineMath math="\nu_0" />)</td>
                <td className="p-3 text-rose-300">
                  No threshold exists. Any frequency can eject electrons if intensity is high enough.
                </td>
                <td className="p-3 text-emerald-300 font-semibold">
                  Strict threshold <InlineMath math="\nu_0 = \phi/h" />. For <InlineMath math="\nu < \nu_0" />, emission is impossible.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Time Lag (<InlineMath math="\Delta t" />)</td>
                <td className="p-3 text-rose-300">
                  Significant delay (<InlineMath math="\tau \sim 10^2 - 10^6\text{ s}" />) for energy accumulation.
                </td>
                <td className="p-3 text-emerald-300 font-semibold">
                  Instantaneous (<InlineMath math="\Delta t < 10^{-9}\text{ s}" />). One photon transfers all energy instantly.
                </td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-semibold text-white">Photocurrent Scaling</td>
                <td className="p-3 text-rose-300">
                  Current increases smoothly with wave amplitude.
                </td>
                <td className="p-3 text-emerald-300 font-semibold">
                  Current <InlineMath math="I \propto \text{photon flux} \propto \text{Intensity}" /> (at constant frequency).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 08: 3 Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>

        {/* Example 4.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-rose-400 uppercase tracking-wider">
              Teaching Example 4.1 • Quantitative Classical Time Delay Calculation
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              NCERT / IISER Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A point source of light of power <InlineMath math="P = 50.0\text{ W}" /> is situated at a distance of <InlineMath math="R = 2.0\text{ m}" /> from a cesium cathode whose work function is <InlineMath math="\phi = 2.14\text{ eV}" />. Assume light spreads as a spherical classical wave and each cesium atom has an effective cross-sectional radius of <InlineMath math="r_a = 1.50 \times 10^{-10}\text{ m}" />. If energy is shared equally among 5 layers of surface atoms, calculate the classical time an electron would have to wait to accumulate the work function.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Light Intensity at Distance R:</p>
              <BlockMath math="I = \frac{P}{4\pi R^2} = \frac{50.0}{4\pi (2.0)^2} = \frac{50.0}{16\pi} \approx 0.9947\text{ W/m}^2" />

              <p className="text-sky-400 font-bold pt-2">2. Surface Area of One Atom:</p>
              <BlockMath math="A_{\text{atom}} = \pi r_a^2 = \pi (1.50 \times 10^{-10}\text{ m})^2 \approx 7.069 \times 10^{-20}\text{ m}^2" />

              <p className="text-sky-400 font-bold pt-2">3. Energy Absorption Rate per Electron:</p>
              <p>Since the energy incident on one atomic area is shared among 5 layers of atoms:</p>
              <BlockMath math="P_{\text{electron}} = \frac{I \cdot A_{\text{atom}}}{5} = \frac{0.9947 \times 7.069 \times 10^{-20}}{5} = 1.406 \times 10^{-20}\text{ J/s}" />

              <p className="text-sky-400 font-bold pt-2">4. Work Function in Joules:</p>
              <BlockMath math="\phi = 2.14\text{ eV} \times 1.602 \times 10^{-19}\text{ J/eV} = 3.428 \times 10^{-19}\text{ J}" />

              <p className="text-sky-400 font-bold pt-2">5. Classical Accumulation Time:</p>
              <BlockMath math="\tau = \frac{\phi}{P_{\text{electron}}} = \frac{3.428 \times 10^{-19}\text{ J}}{1.406 \times 10^{-20}\text{ J/s}} \approx 24.38\text{ seconds}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Classical predicted time delay: <InlineMath math="\tau_{\text{classical}} = 24.4\text{ seconds}" />.
                <br />
                Experimental time delay: <InlineMath math="\tau_{\text{exp}} < 10^{-9}\text{ seconds}" /> (a discrepancy of over 10 orders of magnitude!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-rose-400 uppercase tracking-wider">
              Teaching Example 4.2 • The High-Intensity Red vs. Dim Ultraviolet Paradox
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              Conceptual Rigour
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A zinc plate (<InlineMath math="\phi = 4.31\text{ eV}" />) is illuminated under two distinct experimental conditions:
              <br />
              Condition A: Intense red laser light (<InlineMath math="\lambda = 650\text{ nm}" />) with intensity <InlineMath math="I_A = 1000\text{ W/m}^2" />.
              <br />
              Condition B: Extremely faint ultraviolet radiation (<InlineMath math="\lambda = 250\text{ nm}" />) with intensity <InlineMath math="I_B = 10^{-4}\text{ W/m}^2" />.
              <br />
              Determine whether photoelectric emission occurs in each case and calculate the maximum kinetic energy of emitted photoelectrons.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Photon Energy Evaluation using <InlineMath math="E = 1240 / \lambda(\text{nm})" />:</p>
              <p>• Condition A (Red light, 650 nm):</p>
              <BlockMath math="E_A = \frac{1240\text{ eV}\cdot\text{nm}}{650\text{ nm}} = 1.908\text{ eV}" />
              <p>• Condition B (UV light, 250 nm):</p>
              <BlockMath math="E_B = \frac{1240\text{ eV}\cdot\text{nm}}{250\text{ nm}} = 4.960\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">2. Comparison with Work Function (<InlineMath math="\phi = 4.31\text{ eV}" />):</p>
              <p>• For Condition A: <InlineMath math="E_A = 1.91\text{ eV} < \phi = 4.31\text{ eV}" />.</p>
              <p className="text-rose-400">Despite <InlineMath math="1000\text{ W/m}^2" /> (huge wave energy), no single photon has enough energy to liberate an electron. ZERO emission occurs (<InlineMath math="I = 0" />).</p>
              <p>• For Condition B: <InlineMath math="E_B = 4.96\text{ eV} > \phi = 4.31\text{ eV}" />.</p>
              <p className="text-emerald-400">Each individual UV photon carries more energy than the work function. Emission is INSTANTANEOUS!</p>

              <p className="text-sky-400 font-bold pt-2">3. Maximum Kinetic Energy for Condition B:</p>
              <BlockMath math="K_{\max} = E_B - \phi = 4.960 - 4.310 = 0.65\text{ eV} = 1.04 \times 10^{-19}\text{ J}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Condition A (Intense Red): Zero emission (<InlineMath math="K_{\max} = 0" />, <InlineMath math="I = 0" />).
                <br />
                Condition B (Dim UV): Instantaneous emission occurs with <InlineMath math="K_{\max} = 0.65\text{ eV}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-rose-400 uppercase tracking-wider">
              Teaching Example 4.3 • The Cross-Sectional Energy Flux Dilemma
            </span>
            <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
              Analytical Proof
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A photoelectric experiment uses a beam of light with intensity <InlineMath math="I = 1.0 \times 10^{-5}\text{ W/m}^2" />. If an electron in a target metal requires <InlineMath math="\phi = 2.0\text{ eV}" /> to escape, calculate:
              <br />
              (a) The classical time <InlineMath math="\tau" /> to absorb this energy, assuming the target area of the electron is <InlineMath math="10^{-20}\text{ m}^2" />.
              <br />
              (b) How many photons per second strike this same atomic area if the beam consists of monochromatic ultraviolet light with <InlineMath math="\lambda = 300\text{ nm}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Classical Calculation:</p>
              <BlockMath math="P_{\text{abs}} = I \cdot A = (1.0 \times 10^{-5}\text{ W/m}^2) \times (1.0 \times 10^{-20}\text{ m}^2) = 1.0 \times 10^{-25}\text{ W}" />
              <BlockMath math="\tau = \frac{\phi}{P_{\text{abs}}} = \frac{2.0 \times 1.6 \times 10^{-19}\text{ J}}{1.0 \times 10^{-25}\text{ J/s}} = 3.2 \times 10^6\text{ seconds} \approx 37.0\text{ days!}" />

              <p className="text-sky-400 font-bold pt-2">2. Quantum Photon Flux Calculation:</p>
              <BlockMath math="E_{\text{photon}} = \frac{hc}{\lambda} = \frac{1240\text{ eV}\cdot\text{nm}}{300\text{ nm}} = 4.133\text{ eV} = 6.62 \times 10^{-19}\text{ J}" />
              <p>Photon flux striking the target area per second:</p>
              <BlockMath math="\dot{N}_{\text{target}} = \frac{P_{\text{abs}}}{E_{\text{photon}}} = \frac{1.0 \times 10^{-25}\text{ W}}{6.62 \times 10^{-19}\text{ J}} = 1.51 \times 10^{-7}\text{ photons/second}" />
              <p>Time between successive photon hits on this single atom: <InlineMath math="\Delta t_{\text{hit}} = \frac{1}{\dot{N}} \approx 6.6 \times 10^6\text{ seconds}" />. But when ONE photon DOES arrive, it transfers all its <InlineMath math="4.13\text{ eV}" /> in a single collision of duration <InlineMath math="< 10^{-15}\text{ s}" />, causing immediate ejection!</p>
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Classical continuous time: <InlineMath math="\tau = 37\text{ days}" />.
                <br />
                Quantum interaction duration: <InlineMath math="\Delta t_{\text{collision}} < 10^{-15}\text{ s}" />. Once a photon arrives, emission is instantaneous!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: Trap Doors & Common Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-mono text-rose-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Trap Doors &amp; IISER IAT Conceptual Pitfalls
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Trap Door 1: &quot;Intensity&quot; Misunderstood as Wave Power Alone</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Classical intuition tempts students to believe that increasing intensity &quot;pumps more energy into an electron&quot;. In quantum physics, increasing intensity with constant frequency merely increases the <em>number of photons arriving per second</em>, not the energy of individual photons. One electron interacts with exactly ONE photon.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Trap Door 2: Assuming Multi-Photon Absorption Under Normal Light</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              At standard laboratory intensities (<InlineMath math="I \sim 10^{-2} - 10^3\text{ W/m}^2" />), the probability of two photons striking the same electron within the Heisenberg uncertainty collision time (<InlineMath math="\sim 10^{-15}\text{ s}" />) is negligible (<InlineMath math="\sim 10^{-20}" />). Multi-photon photoemission occurs only under extreme petawatt ultra-short focused pulsed lasers, never in standard photoelectric experiments.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Module Synthesis */}
      <footer className="rounded-2xl border border-rose-500/30 bg-slate-900/90 p-6 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 04 Synthesis: The Death of the Continuous Energy Hypothesis</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The total failure of the classical wave model on kinetic energy, threshold frequency, and emission time lag forced physicists to reconsider the very nature of electromagnetic radiation. In Module 05, we explore Albert Einstein&apos;s 1905 revolutionary breakthrough—postulating that light consists of localized quanta of energy—and his immortal photoelectric equation that resolved all three contradictions simultaneously.
        </p>
      </footer>
    </article>
  );
};
export default ClassicalVsQuantumDetailedRead;
