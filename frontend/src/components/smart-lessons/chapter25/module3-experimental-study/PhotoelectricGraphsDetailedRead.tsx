import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { PhotoelectricGraphsLab } from './PhotoelectricGraphsLab';
import {
  BookOpen,
  LineChart,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Layers,
  HelpCircle,
  Activity,
  Sliders,
  Scale
} from 'lucide-react';

export const PhotoelectricGraphsDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/40 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 03 • IISER IAT Core Curriculum
          </span>
          <span className="text-xs text-slate-400">• Empirical Physics Mastery</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Experimental Study of the Photoelectric Effect
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          The systematic empirical investigations conducted by Philipp Lenard and Robert Millikan. Learn how precision isolation of collector potential, light intensity, and radiation frequency established the four empirical laws that shattered classical physics.
        </p>
      </header>

      {/* SECTION 01: Three Cardinal Experimental Variables */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Three Cardinal Experimental Variables
          </h2>
        </div>
        <p className="text-slate-300">
          In physics, solving a multivariable problem requires holding all independent variables constant while systematically modulating one parameter at a time. In the Lenard-Millikan evacuated quartz-tube apparatus, three distinct variables dictate the behaviour of photoelectrons:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
              <Sliders className="h-4 w-4" />
              <span>1. Potential Difference (V)</span>
            </div>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              The potential of the collector anode <InlineMath math="A" /> with respect to the emitter cathode <InlineMath math="C" />. Can be positive (accelerating) or negative (retarding).
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Zap className="h-4 w-4" />
              <span>2. Light Intensity (I)</span>
            </div>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              The radiant energy incident per unit surface area per second (<InlineMath math="\text{W}/\text{m}^2" />). In quantum terms, it is directly proportional to the photon flux density.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
              <Activity className="h-4 w-4" />
              <span>3. Radiation Frequency (ν)</span>
            </div>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">
              The optical frequency of the monochromatic incident beam (<InlineMath math="\nu = c/\lambda" />). In quantum physics, it dictates the individual energy packet <InlineMath math="E = h\nu" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Systematic Parametric Analysis */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Collector Potential Dependence (<InlineMath math="I-V" /> Characteristic Curves)
          </h2>
        </div>
        <p className="text-slate-300">
          When monochromatic light of constant frequency <InlineMath math="\nu > \nu_0" /> and fixed intensity <InlineMath math="I_1" /> illuminates the emitter plate, we vary the collector potential <InlineMath math="V" /> from positive values down into negative values. The resulting curve exhibits three profoundly revealing regimes:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-sky-300 text-sm">1. Accelerating Regime (<InlineMath math="V > 0" />) and Saturation Current</h3>
            <p className="text-xs text-slate-300">
              As the collector anode is made increasingly positive relative to the cathode, it exerts an electrostatic pulling force on the emitted photoelectrons. The current increases gradually until it reaches a flat maximum known as the <strong>saturation current</strong> (<InlineMath math="I_{\text{sat}}" />). At this point, <em>every single photoelectron emitted by the cathode per second is successfully collected by the anode</em>. Increasing <InlineMath math="V" /> further cannot extract more electrons because the emission rate is physically bounded by the incident photon flux.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-amber-300 text-sm">2. Non-Zero Current at Zero Potential (<InlineMath math="V = 0" />)</h3>
            <p className="text-xs text-slate-300">
              Crucially, even when the external battery potential is exactly zero (<InlineMath math="V = 0" />), the microammeter registers a positive current! This proves conclusively that photoelectrons are ejected with intrinsic kinetic energy <InlineMath math="K > 0" />; their own momentum enables them to cross the evacuated gap against zero opposing field.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-rose-300 text-sm">3. Retarding Regime (<InlineMath math="V < 0" />) and Stopping Potential (<InlineMath math="V_s" />)</h3>
            <p className="text-xs text-slate-300">
              When the commutator reverses polarity, the collector becomes negative and repels approaching electrons. The electric field does negative work <InlineMath math="W = -e|V|" /> on each electron. As <InlineMath math="|V|" /> increases, slower electrons are turned back. Finally, at a critical retarding potential <InlineMath math="V = -V_s" />, even the most energetic photoelectron possessing maximum kinetic energy <InlineMath math="K_{\max}" /> is brought to rest just before touching the plate:
            </p>
            <BlockMath math="e V_s = K_{\max} = \frac{1}{2} m_e v_{\max}^2" />
          </div>
        </div>
      </section>

      {/* SECTION 03: Intensity Independence of Stopping Potential */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Intensity Independence of Stopping Potential
          </h2>
        </div>
        <p className="text-slate-300">
          Now consider repeating the <InlineMath math="I-V" /> measurement for three different intensities: <InlineMath math="I_1 < I_2 < I_3" />, keeping the frequency <InlineMath math="\nu" /> strictly constant.
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
            <Scale className="h-5 w-5" />
            <span>The Universal Lenard Convergence</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            The three characteristic curves diverge in the saturation region: higher intensity produces a proportionally higher saturation plateau (<InlineMath math="I_{\text{sat}, 3} > I_{\text{sat}, 2} > I_{\text{sat}, 1}" />). However, on the negative retarding axis, <strong>all three curves converge to the exact same stopping potential <InlineMath math="-V_s" /></strong>!
          </p>
          <div className="rounded-lg bg-slate-900/90 p-3 border border-slate-800 text-xs text-emerald-400 font-mono">
            Key Rule: Stopping potential V_s is STRICTLY INDEPENDENT of light intensity:
            <BlockMath math="\frac{\partial V_s}{\partial I}\bigg|_{\nu = \text{const}} = 0" />
          </div>
          <p className="text-xs text-slate-400">
            This experimental observation delivered a fatal blow to Maxwellian classical electrodynamics, which asserted that higher wave intensity (higher <InlineMath math="E_0" /> electric field amplitude) must impart greater kinetic energy to oscillating electrons.
          </p>
        </div>
      </section>

      {/* SECTION 04: Saturation Current Proportionality with Light Intensity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Linear Scaling of Saturation Current with Intensity
          </h2>
        </div>
        <p className="text-slate-300">
          When the collector potential is held at a sufficiently high accelerating value (<InlineMath math="V \gg 0" />) and frequency is held constant above threshold, the saturation current <InlineMath math="I_{\text{sat}}" /> is measured as a function of light intensity <InlineMath math="I" />:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <BlockMath math="I_{\text{sat}} \propto I \quad \Longleftrightarrow \quad \frac{I_{\text{sat}}}{I} = \text{constant}" />
          <p className="text-xs text-slate-300 mt-2">
            The graph of <InlineMath math="I_{\text{sat}}" /> versus Intensity is a <strong>flawless straight line passing through the origin <InlineMath math="(0,0)" /></strong>. If the light intensity is doubled, the number of photons hitting the cathode per second doubles, so the number of electrons ejected per second doubles, exactly doubling the current:
          </p>
          <BlockMath math="I_{\text{sat}} = \eta \cdot e \cdot \left(\frac{P}{h\nu}\right) = \eta \cdot e \cdot \left(\frac{I \cdot A}{h\nu}\right)" />
          <p className="text-xs text-slate-400 text-center">
            where <InlineMath math="\eta" /> is the photoelectric quantum efficiency (<InlineMath math="\sim 10^{-4} - 10^{-2}" />) and <InlineMath math="A" /> is cathode area.
          </p>
        </div>
      </section>

      {/* SECTION 05: Frequency Dependence and Linear Stopping Potential Law */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Frequency Dependence and the Linear Stopping Potential Law
          </h2>
        </div>
        <p className="text-slate-300">
          When the light intensity is held strictly constant while the optical frequency is varied (<InlineMath math="\nu_1 < \nu_2 < \nu_3" />), an entirely different pattern emerges:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <p className="text-xs text-slate-300">
            1. All curves attain the <em>exact same saturation current</em> (since intensity and total power are identical).
            <br />
            2. The stopping potential shifts progressively more negative: <InlineMath math="|V_{s3}| > |V_{s2}| > |V_{s1}|" />. Higher frequency ejects faster electrons.
          </p>

          <p className="text-xs text-slate-300">
            Plotting stopping potential <InlineMath math="V_s" /> as a function of incident frequency <InlineMath math="\nu" /> yields a straight line described by:
          </p>

          <BlockMath math="V_s = \left(\frac{h}{e}\right)\nu - \frac{\phi}{e}" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <span className="text-sky-400 font-bold">1. Universal Slope:</span>
              <p className="text-slate-300 mt-1">
                <InlineMath math="\text{Slope} = \frac{h}{e} \approx 4.14 \times 10^{-15} \text{ V}\cdot\text{s}" />
                <br />
                Identical for <em>every single metal in the universe</em>.
              </p>
            </div>
            <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <span className="text-amber-400 font-bold">2. X-Intercept:</span>
              <p className="text-slate-300 mt-1">
                At <InlineMath math="V_s = 0" />, the frequency equals the threshold frequency:
                <br />
                <InlineMath math="\nu = \nu_0 = \frac{\phi}{h}" />
              </p>
            </div>
            <div className="rounded-lg bg-slate-950 p-3 border border-slate-800">
              <span className="text-rose-400 font-bold">3. Y-Intercept:</span>
              <p className="text-slate-300 mt-1">
                Extrapolating backwards to <InlineMath math="\nu = 0" />:
                <br />
                <InlineMath math="y\text{-intercept} = -\frac{\phi}{e}" /> (negative work function in eV).
              </p>
            </div>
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
            Interactive Laboratory: Simulation 25.03
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Use the interactive simulation below to explore the three canonical photoelectric graphs. Toggle between <strong>Graph A</strong> (varying intensity), <strong>Graph B</strong> (varying frequency), and <strong>Graph C</strong> (universal linear law). Test different metals to verify that while threshold frequency shifts, the slope <InlineMath math="h/e" /> remains strictly invariant.
        </p>

        <PhotoelectricGraphsLab />
      </section>

      {/* SECTION 07: The 4 Empirical Laws */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The 4 Cardinal Empirical Laws of Photoelectric Emission
          </h2>
        </div>
        <p className="text-slate-300">
          The cumulative outcome of Lenard, Hallwachs, and Millikan&apos;s experiments is summarized in four universally tested empirical laws:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900 text-sky-300 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3 w-16">Law #</th>
                <th className="p-3 w-48">Physical Law</th>
                <th className="p-3">Empirical Statement</th>
                <th className="p-3 w-40">Mathematical Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 text-sky-400 font-bold">Law 1</td>
                <td className="p-3 font-sans font-semibold text-white">Rate of Emission</td>
                <td className="p-3 font-sans text-slate-300">
                  For a given photosensitive material and frequency (<InlineMath math="\nu > \nu_0" />), the photocurrent is directly proportional to incident light intensity.
                </td>
                <td className="p-3 text-emerald-400"><InlineMath math="I_{\text{sat}} \propto \text{Intensity}" /></td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 text-sky-400 font-bold">Law 2</td>
                <td className="p-3 font-sans font-semibold text-white">Kinetic Energy &amp; Frequency</td>
                <td className="p-3 font-sans text-slate-300">
                  Maximum kinetic energy of photoelectrons increases linearly with radiation frequency and is completely independent of light intensity.
                </td>
                <td className="p-3 text-emerald-400"><InlineMath math="K_{\max} = h\nu - \phi" /></td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 text-sky-400 font-bold">Law 3</td>
                <td className="p-3 font-sans font-semibold text-white">Threshold Frequency</td>
                <td className="p-3 font-sans text-slate-300">
                  For every photosensitive surface, there exists a strict minimum frequency <InlineMath math="\nu_0" /> below which zero electron emission occurs, regardless of how intense the radiation is.
                </td>
                <td className="p-3 text-emerald-400"><InlineMath math="\nu < \nu_0 \implies I = 0" /></td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 text-sky-400 font-bold">Law 4</td>
                <td className="p-3 font-sans font-semibold text-white">Instantaneous Emission</td>
                <td className="p-3 font-sans text-slate-300">
                  Photoelectric emission is an instantaneous process. The time lag between illumination and emission of the first electron is under <InlineMath math="10^{-9}\text{ s}" /> (1 nanosecond).
                </td>
                <td className="p-3 text-emerald-400"><InlineMath math="\Delta t < 10^{-9} \text{ s}" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 08: 4 Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Four pedagogical worked examples demonstrating quantitative analysis of photoelectric graphs and experimental data.
        </p>

        {/* Example 3.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.1 • Graphical Extraction of Kinetic Energy &amp; Speed
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Foundational
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In an experimental study of the photoelectric effect with a sodium photocathode (<InlineMath math="\phi = 2.30\text{ eV}" />), the stopping potential is determined from the <InlineMath math="I-V" /> curve to be <InlineMath math="V_s = 1.85\text{ V}" />. Determine:
              <br />
              (a) The maximum kinetic energy of the photoelectrons in electron-volts (eV) and joules (J).
              <br />
              (b) The maximum emission speed <InlineMath math="v_{\max}" /> of the ejected photoelectrons.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Known Parameters:</p>
              <p>• Stopping potential: <InlineMath math="V_s = 1.85\text{ V}" /></p>
              <p>• Electron rest mass: <InlineMath math="m_e = 9.109 \times 10^{-31}\text{ kg}" /></p>
              <p>• Elementary charge: <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /></p>

              <p className="text-sky-400 font-bold pt-2">2. Conceptual Framework:</p>
              <p>The stopping potential is related to maximum kinetic energy by the work-energy relation:</p>
              <BlockMath math="K_{\max} = e V_s" />

              <p className="text-sky-400 font-bold pt-2">3. Step-by-Step Calculation:</p>
              <p>(a) In electron-volts: When a particle of charge <InlineMath math="e" /> falls through a potential <InlineMath math="V_s" />, the energy is numerically equal to the voltage in volts:</p>
              <p className="text-amber-300"><InlineMath math="K_{\max} = 1.85\text{ eV}" /></p>
              <p>In joules:</p>
              <BlockMath math="K_{\max} = 1.85 \times 1.602 \times 10^{-19}\text{ J} = 2.964 \times 10^{-19}\text{ J}" />

              <p>(b) Maximum velocity:</p>
              <BlockMath math="K_{\max} = \frac{1}{2} m_e v_{\max}^2 \implies v_{\max} = \sqrt{\frac{2 K_{\max}}{m_e}}" />
              <BlockMath math="v_{\max} = \sqrt{\frac{2 \times 2.964 \times 10^{-19}\text{ J}}{9.109 \times 10^{-31}\text{ kg}}} = \sqrt{6.508 \times 10^{11}} \approx 8.07 \times 10^5\text{ m/s}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Maximum kinetic energy: <InlineMath math="K_{\max} = 1.85\text{ eV} = 2.96 \times 10^{-19}\text{ J}" />
                <br />
                (b) Maximum emission speed: <InlineMath math="v_{\max} = 8.07 \times 10^5\text{ m/s}" /> (<InlineMath math="\approx 0.27\%" /> speed of light, strictly non-relativistic).
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.2 • Stopping Potential vs Frequency Intercept Analysis
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              IISER Standard
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a precision photoemission experiment, the stopping potential <InlineMath math="V_s" /> is plotted against incident frequency <InlineMath math="\nu" /> for a given cathode metal. The straight line intercepts the frequency axis at <InlineMath math="\nu_0 = 5.50 \times 10^{14}\text{ Hz}" />. If light of frequency <InlineMath math="\nu = 8.20 \times 10^{14}\text{ Hz}" /> illuminates this surface, calculate the required stopping potential <InlineMath math="V_s" />. (Take <InlineMath math="h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Conceptual Identification:</p>
              <p>The frequency axis intercept is the threshold frequency <InlineMath math="\nu_0 = 5.50 \times 10^{14}\text{ Hz}" />.</p>
              <p>The linear stopping potential relation is:</p>
              <BlockMath math="V_s = \frac{h}{e}(\nu - \nu_0)" />

              <p className="text-sky-400 font-bold pt-2">2. Slope Value:</p>
              <BlockMath math="\frac{h}{e} = \frac{6.626 \times 10^{-34}\text{ J}\cdot\text{s}}{1.602 \times 10^{-19}\text{ C}} = 4.136 \times 10^{-15}\text{ V}\cdot\text{s}" />

              <p className="text-sky-400 font-bold pt-2">3. Evaluation:</p>
              <BlockMath math="\Delta \nu = \nu - \nu_0 = (8.20 - 5.50) \times 10^{14}\text{ Hz} = 2.70 \times 10^{14}\text{ Hz}" />
              <BlockMath math="V_s = (4.136 \times 10^{-15}\text{ V}\cdot\text{s}) \times (2.70 \times 10^{14}\text{ s}^{-1}) = 1.117\text{ V}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Stopping potential required: <InlineMath math="V_s = 1.12\text{ V}" />.
                <br />
                Retarding potential applied to collector: <InlineMath math="V_{\text{collector}} = -1.12\text{ V}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.3 • The Millikan Extraction of Planck&apos;s Constant
            </span>
            <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
              Advanced Experimental
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A student records two data points on a <InlineMath math="V_s \text{ vs } \nu" /> graph for an unknown photosensitive metal:
              <br />
              Point 1: At <InlineMath math="\nu_1 = 6.0 \times 10^{14}\text{ Hz}" />, <InlineMath math="V_{s1} = 0.52\text{ V}" />.
              <br />
              Point 2: At <InlineMath math="\nu_2 = 10.0 \times 10^{14}\text{ Hz}" />, <InlineMath math="V_{s2} = 2.18\text{ V}" />.
              <br />
              Given <InlineMath math="e = 1.60 \times 10^{-19}\text{ C}" />, compute:
              <br />
              (a) The experimental value of Planck&apos;s constant <InlineMath math="h" />.
              <br />
              (b) The work function <InlineMath math="\phi" /> of the metal in eV.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Slope Calculation:</p>
              <BlockMath math="\text{Slope} = \frac{V_{s2} - V_{s1}}{\nu_2 - \nu_1} = \frac{2.18 - 0.52}{(10.0 - 6.0) \times 10^{14}} = \frac{1.66\text{ V}}{4.0 \times 10^{14}\text{ Hz}} = 4.15 \times 10^{-15}\text{ V}\cdot\text{s}" />

              <p className="text-sky-400 font-bold pt-2">2. Planck&apos;s Constant Extraction:</p>
              <p>Since <InlineMath math="\text{Slope} = h/e" />:</p>
              <BlockMath math="h = e \times \text{Slope} = (1.60 \times 10^{-19}\text{ C}) \times (4.15 \times 10^{-15}\text{ V}\cdot\text{s}) = 6.64 \times 10^{-34}\text{ J}\cdot\text{s}" />

              <p className="text-sky-400 font-bold pt-2">3. Work Function Extraction:</p>
              <p>From the equation <InlineMath math="V_{s1} = \frac{h}{e}\nu_1 - \frac{\phi}{e}" />:</p>
              <BlockMath math="\frac{\phi}{e} = \frac{h}{e}\nu_1 - V_{s1} = (4.15 \times 10^{-15} \times 6.0 \times 10^{14}) - 0.52 = 2.49 - 0.52 = 1.97\text{ V}" />
              <BlockMath math="\phi = 1.97\text{ eV} = 1.97 \times 1.60 \times 10^{-19}\text{ J} = 3.15 \times 10^{-19}\text{ J}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                (a) Planck&apos;s constant: <InlineMath math="h = 6.64 \times 10^{-34}\text{ J}\cdot\text{s}" /> (Within <InlineMath math="0.2\%" /> of accepted value).
                <br />
                (b) Work function: <InlineMath math="\phi = 1.97\text{ eV}" /> (Typical of Cesium-coated phototubes).
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.4 • The Double Parameter Modulation Paradox
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Trap Buster
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A photoelectric cell has work function <InlineMath math="\phi = 2.0\text{ eV}" />. Monochromatic light of frequency <InlineMath math="\nu = 1.0 \times 10^{15}\text{ Hz}" /> illuminates the cell, yielding a saturation current of <InlineMath math="I_{\text{sat}} = 4.0\text{ }\mu\text{A}" /> and stopping potential <InlineMath math="V_s" />.
              <br />
              (a) If the light intensity is tripled while keeping frequency constant, what are the new saturation current and stopping potential?
              <br />
              (b) If the original intensity is kept constant but the frequency is increased by <InlineMath math="50\%" />, what are the new saturation current and stopping potential? (Use <InlineMath math="h = 4.14 \times 10^{-15}\text{ eV}\cdot\text{s}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Initial State Calculations:</p>
              <BlockMath math="E = h\nu = (4.14 \times 10^{-15}\text{ eV}\cdot\text{s}) \times (1.0 \times 10^{15}\text{ s}^{-1}) = 4.14\text{ eV}" />
              <BlockMath math="V_s = \frac{E - \phi}{e} = 4.14 - 2.00 = 2.14\text{ V}" />

              <p className="text-sky-400 font-bold pt-2">2. Case (a): Intensity Tripled (<InlineMath math="3 \times I" />), Frequency Constant (<InlineMath math="\nu" />):</p>
              <p>• Saturation current is directly proportional to intensity: <InlineMath math="I_{\text{sat}}' = 3 \times 4.0\text{ }\mu\text{A} = 12.0\text{ }\mu\text{A}" /></p>
              <p>• Stopping potential depends ONLY on frequency: <InlineMath math="V_s' = V_s = 2.14\text{ V}" /> (UNCHANGED).</p>

              <p className="text-sky-400 font-bold pt-2">3. Case (b): Constant Optical Power/Intensity, Frequency Increased by 50% (<InlineMath math="\nu' = 1.5 \times 10^{15}\text{ Hz}" />):</p>
              <p>• New photon energy: <InlineMath math="E' = 1.5 \times 4.14\text{ eV} = 6.21\text{ eV}" /></p>
              <p>• New stopping potential: <InlineMath math="V_s'' = 6.21 - 2.00 = 4.21\text{ V}" /></p>
              <p>• Saturation current: At CONSTANT INTENSITY (constant energy per second <InlineMath math="P" />), photon flux <InlineMath math="\dot{N} = P / (h\nu)" /> is inversely proportional to frequency! Therefore:</p>
              <BlockMath math="I_{\text{sat}}'' = I_{\text{sat}} \times \left(\frac{\nu}{\nu'}\right) = 4.0\text{ }\mu\text{A} \times \frac{1.0}{1.5} = 2.67\text{ }\mu\text{A}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Case (a): <InlineMath math="I_{\text{sat}}' = 12.0\text{ }\mu\text{A}" /> and <InlineMath math="V_s' = 2.14\text{ V}" />.
                <br />
                Case (b): <InlineMath math="I_{\text{sat}}'' = 2.67\text{ }\mu\text{A}" /> and <InlineMath math="V_s'' = 4.21\text{ V}" />.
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
              <span>Trap Door 1: &quot;Intensity&quot; vs &quot;Photon Flux&quot; Confusion</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              If an exam question states that <em>optical power or intensity is kept constant while frequency is doubled</em>, IISER students often mistakenly think the saturation current remains unchanged. In reality, each photon now carries twice as much energy (<InlineMath math="2hf" />), meaning there are <strong>half as many photons per second</strong>. Consequently, the saturation current drops by <InlineMath math="50\%" />!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 2: The Sign of Stopping Potential</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The stopping potential <InlineMath math="V_s" /> is a scalar positive quantity (<InlineMath math="V_s = 1.5\text{ V}" />). The collector plate is held at a <em>negative potential</em> (<InlineMath math="V_{\text{collector}} = -1.5\text{ V}" />). Always check whether a question asks for the &quot;stopping potential <InlineMath math="V_s" />&quot; (which is positive) or the &quot;anode potential at cutoff&quot; (which is negative).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Module Synthesis */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-3">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 03 Synthesis: The Foundations of the Quantum Revolution</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The four empirical laws established by Lenard, Hallwachs, and Millikan created an unbridgeable rift with 19th-century classical wave physics. Classical electrodynamics predicted continuous energy absorption, an intensity-dependent stopping potential, and massive time lags. In Module 04, we dissect why classical Maxwellian physics failed so completely, setting the stage for Einstein&apos;s Nobel prize-winning photon hypothesis.
        </p>
      </footer>
    </article>
  );
};
export default PhotoelectricGraphsDetailedRead;
