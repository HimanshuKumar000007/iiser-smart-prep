import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { EinsteinEquationLab } from './EinsteinEquationLab';
import {
  Sparkles,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Scale,
  LineChart,
  Target,
  ArrowRight,
  ShieldCheck,
  Compass
} from 'lucide-react';

export const EinsteinEquationDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-emerald-500/20 px-3 py-1 font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest">
            Module 05 • The 1921 Nobel Prize Epoch
          </span>
          <span className="text-xs text-slate-400">• The Master Equation of Quantum Radiation</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Einstein&apos;s Photoelectric Equation and Energy Quanta
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Albert Einstein&apos;s 1905 quantum leap: extending Max Planck&apos;s blackbody hypothesis to free radiation. Master the derivation of the photoelectric equation, the physics of threshold wavelength, graphical transformations, and the universal <InlineMath math="1240\text{ eV}\cdot\text{nm}" /> calculation shortcut.
        </p>
      </header>

      {/* SECTION 01: Energy Quanta Hypothesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Energy Quanta Hypothesis (Einstein, 1905)
          </h2>
        </div>
        <p className="text-slate-300">
          In 1900, Max Planck introduced energy quantization as a mathematical trick to resolve the ultraviolet catastrophe in blackbody radiation, assuming that atomic cavity oscillators could only emit or absorb energy in discrete steps <InlineMath math="\Delta E = nh\nu" />. Planck himself believed that once radiated into space, light propagated as continuous Maxwellian electromagnetic waves.
        </p>
        <p className="text-slate-300">
          In March 1905, twenty-six-year-old Albert Einstein took a bold, revolutionary conceptual step: <strong>radiation does not merely interact in quanta—it travels through space as discrete, localized packets of energy</strong>. Light is composed of localized energy corpuscles (later christened <em>photons</em> by Gilbert Lewis in 1926).
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-300">
            Each individual photon of monochromatic radiation with frequency <InlineMath math="\nu" /> and vacuum wavelength <InlineMath math="\lambda" /> carries an immutable energy packet:
          </p>
          <BlockMath math="E = h\nu = \frac{hc}{\lambda}" />
          <p className="text-xs text-slate-400 text-center">
            where <InlineMath math="h = 6.626 \times 10^{-34} \text{ J}\cdot\text{s} = 4.136 \times 10^{-15} \text{ eV}\cdot\text{s}" /> and <InlineMath math="c = 2.998 \times 10^8 \text{ m/s}" />.
          </p>
        </div>
      </section>

      {/* SECTION 02: Derivation from Energy Conservation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Derivation of Einstein&apos;s Photoelectric Equation
          </h2>
        </div>
        <p className="text-slate-300">
          Einstein applied the principle of conservation of energy to a single one-to-one microscopic collision between an incident photon and a conduction electron inside the metal surface:
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-4">
          <p className="text-xs text-slate-300">
            1. An incident photon of energy <InlineMath math="E = h\nu" /> is completely absorbed by a single conduction electron. The photon ceases to exist.
            <br />
            2. The electron uses a minimum portion of this absorbed energy, the work function <InlineMath math="\phi" />, to overcome the electrostatic binding potential of the positive ion lattice and escape across the surface.
            <br />
            3. If the electron was located right at the surface and experiences zero internal dissipative collisions with surrounding ions, all remaining energy appears as <strong>maximum kinetic energy</strong> (<InlineMath math="K_{\max}" />).
          </p>

          <BlockMath math="h\nu = \phi + K_{\max}" />

          <p className="text-xs text-slate-300">
            Rearranging to express maximum kinetic energy explicitly yields the immortal <strong>Einstein Photoelectric Equation</strong>:
          </p>

          <BlockMath math="K_{\max} = h\nu - \phi = \frac{hc}{\lambda} - \phi" />

          <p className="text-xs text-slate-400">
            For electrons originating deeper beneath the surface, part of the absorbed energy is dissipated as heat via inelastic collisions, emerging with kinetic energy <InlineMath math="0 \le K \le K_{\max}" />. Thus, <InlineMath math="K_{\max}" /> represents the true upper bound of the energy distribution.
          </p>
        </div>
      </section>

      {/* SECTION 03: Threshold Frequency & Wavelength */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Threshold Frequency (<InlineMath math="\nu_0" />) and Threshold Wavelength (<InlineMath math="\lambda_0" />)
          </h2>
        </div>
        <p className="text-slate-300">
          At the absolute limit of emission, an electron is barely liberated with zero kinetic energy (<InlineMath math="K_{\max} = 0" />). Substituting <InlineMath math="K_{\max} = 0" /> into Einstein&apos;s equation:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="font-bold text-sky-400 text-xs uppercase tracking-wider">Threshold Frequency (<InlineMath math="\nu_0" />)</h3>
            <BlockMath math="\nu_0 = \frac{\phi}{h}" />
            <p className="text-xs text-slate-300 mt-2">
              The minimum frequency required for photoemission. If <InlineMath math="\nu < \nu_0" />, <InlineMath math="K_{\max} < 0" /> (physically impossible), so zero electrons escape.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="font-bold text-amber-400 text-xs uppercase tracking-wider">Threshold Wavelength (<InlineMath math="\lambda_0" />)</h3>
            <BlockMath math="\lambda_0 = \frac{c}{\nu_0} = \frac{hc}{\phi}" />
            <p className="text-xs text-slate-300 mt-2">
              The <strong>maximum</strong> wavelength capable of producing photoemission. For photoemission to occur, the incident wavelength must satisfy <InlineMath math="\lambda \le \lambda_0" />.
            </p>
          </div>
        </div>

        <p className="text-slate-300 text-xs pt-1">
          Substituting <InlineMath math="\phi = h\nu_0 = \frac{hc}{\lambda_0}" /> into the photoelectric equation yields the practical working forms:
        </p>
        <BlockMath math="K_{\max} = h(\nu - \nu_0) = hc \left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right) = hc \left(\frac{\lambda_0 - \lambda}{\lambda \lambda_0}\right)" />
      </section>

      {/* SECTION 04: The 1240 Shortcut */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Universal Numerical Shortcut: <InlineMath math="E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})}" />
          </h2>
        </div>
        <p className="text-slate-300">
          In competitive examinations like IISER IAT, computing <InlineMath math="hc / \lambda" /> using SI units (<InlineMath math="6.626 \times 10^{-34} \times 3 \times 10^8 / (1.6 \times 10^{-19})" />) wastes precious minutes. Multiplying the constants in advance yields:
        </p>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <Sparkles className="h-4 w-4" />
            <span>The IISER Competitive Speed Secret</span>
          </div>
          <BlockMath math="hc = (6.626 \times 10^{-34}\text{ J}\cdot\text{s}) \times (2.998 \times 10^8\text{ m/s}) = 1.986 \times 10^{-25}\text{ J}\cdot\text{m}" />
          <BlockMath math="hc = \frac{1.986 \times 10^{-25}\text{ J}\cdot\text{m}}{1.602 \times 10^{-19}\text{ J/eV}} = 1.2398 \times 10^{-6}\text{ eV}\cdot\text{m} \approx 1240\text{ eV}\cdot\text{nm} = 12400\text{ eV}\cdot\text{\AA}" />

          <div className="rounded-lg bg-slate-900/90 p-3 border border-slate-800 text-xs text-white font-mono">
            <BlockMath math="E(\text{eV}) = \frac{1240}{\lambda \text{ (in nm)}} = \frac{12400}{\lambda \text{ (in \AA)}}" />
          </div>

          <p className="text-xs text-slate-300">
            For example, a UV photon of <InlineMath math="\lambda = 310\text{ nm}" /> immediately has energy <InlineMath math="E = 1240 / 310 = 4.0\text{ eV}" />. If illuminated on a sodium cathode (<InlineMath math="\phi = 2.3\text{ eV}" />), the maximum kinetic energy is instantaneously <InlineMath math="K_{\max} = 4.0 - 2.3 = 1.7\text{ eV}" /> without writing a single line of scratch calculation!
          </p>
        </div>
      </section>

      {/* SECTION 05: Complete Resolution of Classical Failures */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            How Einstein&apos;s Theory Resolved the Three Classical Contradictions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-sky-400 font-bold text-xs uppercase tracking-wider">1. Independence of Intensity</span>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Energy is transferred in discrete one-to-one packets. Increasing intensity increases the photon flux (<InlineMath math="\dot{N}" />), ejecting more electrons, but each individual collision involves exactly one photon of energy <InlineMath math="h\nu" />. Thus <InlineMath math="K_{\max}" /> is completely independent of intensity.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">2. Threshold Frequency</span>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Unless a single photon delivers at least the work function <InlineMath math="\phi" />, no electron can escape. Since <InlineMath math="E = h\nu" />, there must exist a strict minimum frequency <InlineMath math="\nu_0 = \phi/h" /> below which emission is impossible regardless of brightness.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-wider">3. Instantaneous Emission</span>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Energy is not absorbed smoothly over large macroscopic areas. A photon deposits its entire localized quantum of energy into a single conduction electron instantaneously (<InlineMath math="\sim 10^{-15}\text{ s}" />), explaining why emission occurs with zero measurable time delay.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 06: Simulation Integration */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Simulation 25.05
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Experiment with the virtual quantum bench below. Adjust the incident wavelength <InlineMath math="\lambda" /> and choose different photocathode metals to see the live energy partitioning between work function barrier <InlineMath math="\phi" /> and kinetic energy <InlineMath math="K_{\max}" />.
        </p>

        <EinsteinEquationLab />
      </section>

      {/* SECTION 07: Graphical Transformations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Three Canonical Linear Graphs of Einstein&apos;s Equation
          </h2>
        </div>
        <p className="text-slate-300">
          Einstein&apos;s equation can be represented in three distinct linear graph configurations, heavily tested in the IISER Aptitude Test:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <div className="text-xs font-bold text-sky-400">1. <InlineMath math="K_{\max} \text{ vs } \nu" /> Graph</div>
            <p className="font-mono text-[11px] text-slate-300"><InlineMath math="K_{\max} = h\nu - \phi" /></p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Slope = <InlineMath math="h" /> (Planck&apos;s constant)</li>
              <li>X-intercept = <InlineMath math="\nu_0" /> (Threshold frequency)</li>
              <li>Y-intercept = <InlineMath math="-\phi" /> (Negative work function in Joules)</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <div className="text-xs font-bold text-amber-400">2. <InlineMath math="V_s \text{ vs } \nu" /> Graph</div>
            <p className="font-mono text-[11px] text-slate-300"><InlineMath math="V_s = \left(\frac{h}{e}\right)\nu - \frac{\phi}{e}" /></p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Slope = <InlineMath math="h/e" /> (Universal constant)</li>
              <li>X-intercept = <InlineMath math="\nu_0" /></li>
              <li>Y-intercept = <InlineMath math="-\phi/e" /> (Negative potential in Volts)</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
            <div className="text-xs font-bold text-emerald-400">3. <InlineMath math="K_{\max} \text{ vs } \frac{1}{\lambda}" /> Graph</div>
            <p className="font-mono text-[11px] text-slate-300"><InlineMath math="K_{\max} = hc\left(\frac{1}{\lambda}\right) - \phi" /></p>
            <ul className="text-xs text-slate-400 space-y-1 list-disc list-inside">
              <li>Slope = <InlineMath math="hc" /></li>
              <li>X-intercept = <InlineMath math="1/\lambda_0" /> (Cutoff wavenumber)</li>
              <li>Y-intercept = <InlineMath math="-\phi" /></li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 08: 5 Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>

        {/* Example 5.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.1 • Wavelength to Kinetic Energy and Stopping Potential
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Foundational
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Light of wavelength <InlineMath math="\lambda = 300\text{ nm}" /> illuminates a metal surface whose work function is <InlineMath math="\phi = 2.28\text{ eV}" />. Determine:
              <br />
              (a) The energy of the incident photon in eV.
              <br />
              (b) The maximum kinetic energy of the photoelectrons.
              <br />
              (c) The stopping potential <InlineMath math="V_s" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Photon Energy Evaluation:</p>
              <BlockMath math="E = \frac{hc}{\lambda} = \frac{1240\text{ eV}\cdot\text{nm}}{300\text{ nm}} = 4.133\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">2. Maximum Kinetic Energy:</p>
              <BlockMath math="K_{\max} = E - \phi = 4.133\text{ eV} - 2.280\text{ eV} = 1.853\text{ eV}" />
              <p>In Joules:</p>
              <BlockMath math="K_{\max} = 1.853 \times 1.602 \times 10^{-19}\text{ J} = 2.969 \times 10^{-19}\text{ J}" />

              <p className="text-sky-400 font-bold pt-2">3. Stopping Potential:</p>
              <BlockMath math="e V_s = K_{\max} \implies V_s = \frac{1.853\text{ eV}}{e} = 1.853\text{ V}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Photon energy: <InlineMath math="E = 4.13\text{ eV}" />.
                <br />
                (b) Maximum kinetic energy: <InlineMath math="K_{\max} = 1.85\text{ eV} = 2.97 \times 10^{-19}\text{ J}" />.
                <br />
                (c) Stopping potential: <InlineMath math="V_s = 1.85\text{ V}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.2 • Threshold Wavelength and Maximum Velocity
            </span>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
              Standard
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> The threshold wavelength for photoelectric emission in tungsten is <InlineMath math="\lambda_0 = 275\text{ nm}" />. If radiation of wavelength <InlineMath math="\lambda = 180\text{ nm}" /> is incident on tungsten, calculate:
              <br />
              (a) The work function of tungsten in eV.
              <br />
              (b) The maximum velocity of emitted electrons.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Work Function Calculation:</p>
              <BlockMath math="\phi = \frac{hc}{\lambda_0} = \frac{1240\text{ eV}\cdot\text{nm}}{275\text{ nm}} = 4.509\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">2. Incident Photon Energy:</p>
              <BlockMath math="E = \frac{1240\text{ eV}\cdot\text{nm}}{180\text{ nm}} = 6.889\text{ eV}" />

              <p className="text-sky-400 font-bold pt-2">3. Kinetic Energy and Maximum Speed:</p>
              <BlockMath math="K_{\max} = E - \phi = 6.889 - 4.509 = 2.380\text{ eV} = 3.813 \times 10^{-19}\text{ J}" />
              <BlockMath math="v_{\max} = \sqrt{\frac{2 K_{\max}}{m_e}} = \sqrt{\frac{2 \times 3.813 \times 10^{-19}\text{ J}}{9.109 \times 10^{-31}\text{ kg}}} = \sqrt{8.372 \times 10^{11}} \approx 9.15 \times 10^5\text{ m/s}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Tungsten work function: <InlineMath math="\phi = 4.51\text{ eV}" />.
                <br />
                (b) Maximum emission speed: <InlineMath math="v_{\max} = 9.15 \times 10^5\text{ m/s}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.3 • Extraction of Planck&apos;s Constant from Two Wavelengths
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              IISER Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a photoelectric experiment, when light of wavelength <InlineMath math="\lambda_1 = 400\text{ nm}" /> is used, the stopping potential is <InlineMath math="V_1 = 0.82\text{ V}" />. When light of wavelength <InlineMath math="\lambda_2 = 300\text{ nm}" /> is used on the same cathode, the stopping potential is <InlineMath math="V_2 = 1.85\text{ V}" />. From these measurements alone, determine:
              <br />
              (a) The value of Planck&apos;s constant <InlineMath math="h" />.
              <br />
              (b) The work function of the cathode in eV.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Writing the Two System Equations:</p>
              <BlockMath math="e V_1 = \frac{hc}{\lambda_1} - \phi \quad \text{--- (1)}" />
              <BlockMath math="e V_2 = \frac{hc}{\lambda_2} - \phi \quad \text{--- (2)}" />

              <p className="text-sky-400 font-bold pt-2">2. Subtracting (1) from (2):</p>
              <BlockMath math="e(V_2 - V_1) = hc \left(\frac{1}{\lambda_2} - \frac{1}{\lambda_1}\right) = hc \left(\frac{\lambda_1 - \lambda_2}{\lambda_1 \lambda_2}\right)" />
              <BlockMath math="h = \frac{e(V_2 - V_1)\lambda_1 \lambda_2}{c(\lambda_1 - \lambda_2)}" />

              <p className="text-sky-400 font-bold pt-2">3. Numerical Evaluation:</p>
              <BlockMath math="V_2 - V_1 = 1.85 - 0.82 = 1.03\text{ V}" />
              <BlockMath math="\lambda_1 - \lambda_2 = (400 - 300) \times 10^{-9}\text{ m} = 100 \times 10^{-9}\text{ m}" />
              <BlockMath math="\lambda_1 \lambda_2 = 400 \times 10^{-9} \times 300 \times 10^{-9} = 1.20 \times 10^{-13}\text{ m}^2" />
              <BlockMath math="h = \frac{(1.602 \times 10^{-19}\text{ C}) \times (1.03\text{ V}) \times (1.20 \times 10^{-13}\text{ m}^2)}{(3.0 \times 10^8\text{ m/s}) \times (1.0 \times 10^{-7}\text{ m})} = \frac{1.980 \times 10^{-32}}{3.0 \times 10^1} = 6.60 \times 10^{-34}\text{ J}\cdot\text{s}" />

              <p className="text-sky-400 font-bold pt-2">4. Work Function Extraction:</p>
              <p>Using <InlineMath math="hc/\lambda_1 = (1240 / 400) = 3.10\text{ eV}" />:</p>
              <BlockMath math="\phi = \frac{hc}{\lambda_1} - e V_1 = 3.10\text{ eV} - 0.82\text{ eV} = 2.28\text{ eV}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Planck&apos;s constant: <InlineMath math="h = 6.60 \times 10^{-34}\text{ J}\cdot\text{s}" />.
                <br />
                (b) Work function: <InlineMath math="\phi = 2.28\text{ eV}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.4 • The Wavelength Halving Theorem
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Trap Buster
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> When radiation of wavelength <InlineMath math="\lambda" /> is incident on a photosensitive surface, the maximum kinetic energy is <InlineMath math="K_1" />. If the incident wavelength is reduced to <InlineMath math="\lambda/2" />, prove algebraically that the new maximum kinetic energy <InlineMath math="K_2" /> is <strong>strictly greater than twice</strong> <InlineMath math="K_1" /> (i.e., <InlineMath math="K_2 > 2 K_1" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Writing the Equations for Both Cases:</p>
              <BlockMath math="K_1 = \frac{hc}{\lambda} - \phi \implies \frac{hc}{\lambda} = K_1 + \phi" />
              <BlockMath math="K_2 = \frac{hc}{\lambda/2} - \phi = 2 \left(\frac{hc}{\lambda}\right) - \phi" />

              <p className="text-sky-400 font-bold pt-2">2. Substituting for <InlineMath math="hc/\lambda" />:</p>
              <BlockMath math="K_2 = 2 (K_1 + \phi) - \phi = 2 K_1 + 2\phi - \phi = 2 K_1 + \phi" />

              <p className="text-sky-400 font-bold pt-2">3. Rigorous Conclusion:</p>
              <p>Since the work function of any real material is strictly positive (<InlineMath math="\phi > 0" />):</p>
              <BlockMath math="K_2 = 2 K_1 + \phi > 2 K_1 \quad \text{Q.E.D.}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="K_2 = 2 K_1 + \phi" />. Because <InlineMath math="\phi > 0" />, <InlineMath math="K_2" /> is always strictly greater than <InlineMath math="2 K_1" />.
                <br />
                Numerical example: If <InlineMath math="hc/\lambda = 4\text{ eV}" /> and <InlineMath math="\phi = 3\text{ eV}" />, then <InlineMath math="K_1 = 1\text{ eV}" />. At <InlineMath math="\lambda/2" />, <InlineMath math="hc/(\lambda/2) = 8\text{ eV}" />, giving <InlineMath math="K_2 = 8 - 3 = 5\text{ eV}" /> (which is <InlineMath math="5 \times K_1" />, vastly larger than <InlineMath math="2 \times" />!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.5 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.5 • Saturation Current at Constant Optical Power
            </span>
            <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
              Advanced IISER Synthesis
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A monochromatic laser beam of power <InlineMath math="P = 20.0\text{ mW}" /> and wavelength <InlineMath math="\lambda = 400\text{ nm}" /> illuminates a photocathode with quantum efficiency <InlineMath math="\eta = 0.5\%" /> (meaning 1 in every 200 incident photons successfully ejects an electron).
              <br />
              (a) Calculate the rate of incident photons (<InlineMath math="\dot{N}" />) striking the cathode per second.
              <br />
              (b) Calculate the saturation photocurrent <InlineMath math="I_{\text{sat}}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Energy of a Single 400 nm Photon:</p>
              <BlockMath math="E = \frac{hc}{\lambda} = \frac{(6.626 \times 10^{-34}\text{ J}\cdot\text{s}) \times (3.0 \times 10^8\text{ m/s})}{400 \times 10^{-9}\text{ m}} = 4.970 \times 10^{-19}\text{ J}" />

              <p className="text-sky-400 font-bold pt-2">2. Photon Arrival Rate (Photon Flux):</p>
              <BlockMath math="\dot{N} = \frac{P}{E} = \frac{20.0 \times 10^{-3}\text{ W}}{4.970 \times 10^{-19}\text{ J}} = 4.024 \times 10^{16}\text{ photons/second}" />

              <p className="text-sky-400 font-bold pt-2">3. Rate of Ejected Photoelectrons and Current:</p>
              <BlockMath math="\dot{n}_e = \eta \cdot \dot{N} = 0.005 \times (4.024 \times 10^{16}) = 2.012 \times 10^{14}\text{ electrons/second}" />
              <BlockMath math="I_{\text{sat}} = \dot{n}_e \cdot e = (2.012 \times 10^{14}\text{ s}^{-1}) \times (1.602 \times 10^{-19}\text{ C}) = 3.223 \times 10^{-5}\text{ A} = 32.23\text{ }\mu\text{A}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Photon arrival rate: <InlineMath math="\dot{N} = 4.02 \times 10^{16}\text{ photons/second}" />.
                <br />
                (b) Saturation photocurrent: <InlineMath math="I_{\text{sat}} = 32.2\text{ }\mu\text{A}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: Trap Doors & Common Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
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
              <span>Trap Door 1: Threshold Wavelength is a Upper Bound!</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students frequently confuse threshold frequency (<InlineMath math="\nu \ge \nu_0" /> is required) with threshold wavelength. Remember that wavelength is inversely proportional to frequency: <InlineMath math="\lambda \le \lambda_0" /> is required for photoemission! Incident light with <InlineMath math="\lambda > \lambda_0" /> has too little energy per photon to overcome <InlineMath math="\phi" />.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 2: Kinetic Energy is a Spectrum, Not Monochromatic</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Einstein&apos;s equation calculates <InlineMath math="K_{\max}" /> (the maximum kinetic energy). Not all electrons emerge with <InlineMath math="K_{\max}" />; electrons originating from deeper sub-surface layers experience inelastic scattering and emerge with energies distributed between <InlineMath math="0" /> and <InlineMath math="K_{\max}" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Module Synthesis */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-3">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 05 Synthesis: The Quantum Revolution Crowned</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Einstein&apos;s photoelectric equation bridged thermodynamics, electrodynamics, and atomic structure. For this monumental contribution—not for general relativity—Einstein was awarded the 1921 Nobel Prize in Physics. In Module 06, we study the photon itself: its relativistic four-momentum, radiation pressure, and momentum transfer mechanics.
        </p>
      </footer>
    </article>
  );
};
export default EinsteinEquationDetailedRead;
