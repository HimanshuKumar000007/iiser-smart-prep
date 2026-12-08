import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { RadioactivityLab } from './RadioactivityLab';
import {
  Sparkles,
  Activity,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Flame,
  Radio,
  Timer
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const RadioactivityDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 05 • Spontaneous Transmutation &amp; Kinetics
          </span>
          <span className="text-xs text-slate-400">• Alpha, Beta, Gamma &amp; The Exponential Decay Law</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Radioactivity and Nuclear Decay
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          From Henri Becquerel&apos;s serendipitous 1896 discovery and Marie Curie&apos;s pioneering isolations of Radium and Polonium to modern radioactive dating. Master alpha-decay two-body kinematics, the continuous beta spectrum and Pauli&apos;s neutrino hypothesis, the differential radioactive decay law, half-life (<InlineMath math="T_{1/2}" />), and mean lifetime (<InlineMath math="\tau" />).
        </p>
      </header>

      {/* SECTION 01: The Discovery and Nature of Radioactivity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Nature of Radioactivity: A Purely Nuclear, Spontaneous Phenomenon
          </h2>
        </div>
        <p className="text-slate-300">
          In 1896, Henri Becquerel discovered that uranium salts spontaneously emit invisible, highly penetrating rays that fog wrapped photographic plates and ionize surrounding gases. Marie and Pierre Curie discovered two intensely radioactive elements: Polonium (<InlineMath math="{}^{210}\text{Po}" />) and Radium (<InlineMath math="{}^{226}\text{Ra}" />).
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <span className="font-bold text-sky-400 font-sans uppercase tracking-wider block">
            Three Inviolable Characteristics of Radioactive Decay:
          </span>
          <div className="space-y-2 text-slate-300 font-sans">
            <p>
              1. <strong>Strictly Nuclear Origin:</strong> Radioactivity originates exclusively within the atomic nucleus. Outer electronic structure, chemical bonding, temperature, pressure, electric and magnetic fields have virtually zero influence on the decay rate.
            </p>
            <p>
              2. <strong>Spontaneous &amp; Irreversible:</strong> It occurs spontaneously without requiring external energy excitation, liberating energy as the system transitions toward a more stable configuration.
            </p>
            <p>
              3. <strong>Purely Statistical (Probabilistic):</strong> It is impossible to predict when any individual unstable nucleus will disintegrate. For an ensemble of billions of nuclei, however, decay follows an exact exponential probability law.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Types of Radioactive Decay */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Three Canonical Decay Modes: Alpha, Beta, and Gamma
          </h2>
        </div>

        <div className="space-y-4 text-xs">
          {/* Alpha Decay */}
          <div className="rounded-xl border border-amber-500/30 bg-slate-900/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 uppercase tracking-wider font-sans">
                1. Alpha (<InlineMath math="\alpha" />) Decay &amp; Two-Body Kinematics
              </span>
              <span className="font-mono text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">
                Ejection of Helium-4 Nucleus
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              Heavy nuclei (<InlineMath math="Z > 82" />) reduce Coulomb strain by ejecting an ultra-tightly bound alpha particle (<InlineMath math="{}^4_2\text{He}" />):
            </p>
            <div className="rounded-lg bg-slate-950 p-2.5 font-mono text-center text-amber-300 border border-slate-800">
              <BlockMath math="{}^A_Z X \longrightarrow {}^{A-4}_{Z-2} Y + {}^4_2\text{He} + Q_\alpha" />
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              Applying non-relativistic conservation of momentum in the rest frame of the parent nucleus (<InlineMath math="p_Y = p_\alpha" />):
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-slate-200 border border-slate-800 space-y-1">
              <BlockMath math="K = \frac{p^2}{2m} \implies \frac{K_\alpha}{K_Y} = \frac{m_Y}{m_\alpha} \approx \frac{A - 4}{4}" />
              <BlockMath math="K_\alpha = \left(\frac{A - 4}{A}\right) Q_\alpha \quad \text{and} \quad K_Y = \left(\frac{4}{A}\right) Q_\alpha" />
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              Because <InlineMath math="A \gg 4" />, the alpha particle carries away the overwhelming majority of the disintegration energy (e.g., <InlineMath math="98\%" /> for Uranium-238). Alpha particles possess <strong>discrete line energy spectra</strong>.
            </p>
          </div>

          {/* Beta Decay */}
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sky-400 uppercase tracking-wider font-sans">
                2. Beta (<InlineMath math="\beta" />) Decay &amp; Pauli&apos;s Neutrino Hypothesis
              </span>
              <span className="font-mono text-[10px] text-sky-300 bg-sky-500/10 px-2 py-0.5 rounded">
                Weak Interaction Transmutation
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              Beta decay occurs via three distinct weak-interaction processes:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-[11px]">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-sky-300 font-bold block mb-1 font-sans">Beta-Minus (β⁻) Decay (Neutron-Rich):</span>
                <BlockMath math="n \longrightarrow p + e^- + \bar{\nu}_e" />
                <BlockMath math="{}^A_Z X \longrightarrow {}^A_{Z+1} Y + e^- + \bar{\nu}_e" />
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                <span className="text-rose-300 font-bold block mb-1 font-sans">Beta-Plus (β⁺) Emission (Proton-Rich):</span>
                <BlockMath math="p \longrightarrow n + e^+ + \nu_e" />
                <BlockMath math="{}^A_Z X \longrightarrow {}^A_{Z-1} Y + e^+ + \nu_e" />
              </div>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              <strong>The Continuous Beta Spectrum Mystery:</strong> Unlike alpha decay, emitted beta particles emerge with a <em>continuous spectrum</em> of kinetic energies from zero up to an endpoint energy <InlineMath math="K_{\max} = Q_\beta" />. In 1930, Wolfgang Pauli resolved this apparent violation of energy and angular momentum conservation by postulating an invisible, electrically neutral, spin-1/2 particle with nearly zero mass: the <strong>neutrino (<InlineMath math="\nu" />)</strong> / <strong>antineutrino (<InlineMath math="\bar{\nu}" />)</strong>, which shares the decay energy: <InlineMath math="K_e + E_\nu = Q_\beta" />.
            </p>
          </div>

          {/* Gamma Decay */}
          <div className="rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 uppercase tracking-wider font-sans">
                3. Gamma (<InlineMath math="\gamma" />) Decay &amp; Nuclear Isomers
              </span>
              <span className="font-mono text-[10px] text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                Electromagnetic De-excitation
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              Following an alpha or beta emission, the daughter nucleus is frequently left in an excited quantum state (<InlineMath math="{}^A_Z X^*" />). It de-excites to its ground state by emitting one or more high-energy photons called <strong>gamma rays</strong>:
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-center text-emerald-300 border border-slate-800">
              <BlockMath math="{}^A_Z X^* \longrightarrow {}^A_Z X + \gamma \quad (h\nu = E_i - E_f \sim \text{keV to MeV})" />
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              During gamma decay, there is <strong>zero change in atomic number <InlineMath math="Z" /> or mass number <InlineMath math="A" /></strong>.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: The Law of Radioactive Decay */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Exponential Law of Radioactive Decay (Rutherford–Soddy Law)
          </h2>
        </div>
        <p className="text-slate-300">
          The rate of disintegration (<InlineMath math="-dN/dt" />) of a radioactive sample at any instant is directly proportional to the number of radioactive nuclei <InlineMath math="N(t)" /> present at that instant:
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-3 font-mono text-xs">
          <BlockMath math="-\frac{dN}{dt} = \lambda N(t) \implies \frac{dN}{N} = -\lambda \, dt" />
          <p className="text-slate-300 font-sans text-xs">
            Integrating from initial time <InlineMath math="t = 0" /> (where <InlineMath math="N = N_0" />) to time <InlineMath math="t" />:
          </p>
          <BlockMath math="\int_{N_0}^{N(t)} \frac{dN}{N} = -\lambda \int_0^t dt \implies \ln\left(\frac{N(t)}{N_0}\right) = -\lambda t" />
          <div className="p-3 rounded-lg bg-sky-950/40 border border-sky-500/30 text-sky-300 text-center font-bold text-sm">
            <BlockMath math="N(t) = N_0 e^{-\lambda t}" />
          </div>
          <p className="text-slate-400 font-sans text-xs">
            Where <InlineMath math="\lambda" /> is the <strong>decay constant</strong> (or disintegration constant), with SI units of <InlineMath math="\text{s}^{-1}" />.
          </p>
        </div>
      </section>

      {/* SECTION 04: Activity and Its Units */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Activity (<InlineMath math="\mathcal{A}" />) and Radiation Units
          </h2>
        </div>
        <p className="text-slate-300">
          The activity <InlineMath math="\mathcal{A}(t)" /> represents the instantaneous number of nuclear disintegrations occurring per second in a radioactive sample:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <BlockMath math="\mathcal{A}(t) = \left|\frac{dN}{dt}\right| = \lambda N(t) = \lambda N_0 e^{-\lambda t} = \mathcal{A}_0 e^{-\lambda t}" />
          <p className="text-slate-300 font-sans text-xs">
            Activity follows the exact same exponential decay law as population number!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-[11px] font-mono">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-emerald-400 font-bold block mb-1 font-sans">SI Unit: Becquerel (Bq)</span>
              <BlockMath math="1\text{ Bq} = 1\text{ disintegration per second (dps)}" />
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold block mb-1 font-sans">Historical Standard: Curie (Ci)</span>
              <BlockMath math="1\text{ Ci} = 3.7 \times 10^{10}\text{ Bq} \quad (\text{Activity of 1 g of }{}^{226}\text{Ra})" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: Half-Life and Mean Lifetime */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Half-Life (<InlineMath math="T_{1/2}" />) and Mean Lifetime (<InlineMath math="\tau" />)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider font-sans">
              <Timer className="w-4 h-4" />
              <span>Half-Life (<InlineMath math="T_{1/2}" />)</span>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              The time required for half the original radioactive nuclei to decay (<InlineMath math="N(T_{1/2}) = N_0/2" />):
            </p>
            <BlockMath math="\frac{N_0}{2} = N_0 e^{-\lambda T_{1/2}} \implies e^{\lambda T_{1/2}} = 2" />
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-amber-300 font-bold text-center">
              <BlockMath math="T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0.69315}{\lambda}" />
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              After <InlineMath math="n = t/T_{1/2}" /> half-lives: <InlineMath math="N(t) = N_0 (1/2)^n" />.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-sky-400 font-bold uppercase tracking-wider font-sans">
              <Activity className="w-4 h-4" />
              <span>Mean Lifetime (<InlineMath math="\tau" />)</span>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              The average life expectancy of an individual radioactive nucleus:
            </p>
            <BlockMath math="\tau = \frac{\int_0^\infty t \lambda N_0 e^{-\lambda t} dt}{N_0} = \frac{1}{\lambda}" />
            <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-sky-300 font-bold text-center">
              <BlockMath math="\tau = \frac{1}{\lambda} = \frac{T_{1/2}}{\ln 2} \approx 1.4427 \, T_{1/2}" />
            </div>
            <p className="text-slate-400 font-sans text-[11px]">
              At <InlineMath math="t = \tau" />, the remaining population is <InlineMath math="N(\tau) = N_0/e \approx 36.8\%" /> (i.e. <InlineMath math="63.2\%" /> has disintegrated).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Radioactive Decay &amp; Half-Life Simulator
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Simulate nuclear decay kinetics across benchmark isotopes. Track active parent nuclei vs daughter disintegrations in real time.
        </p>

        {/* Mount Simulation 27.05 */}
        <RadioactivityLab />
      </section>

      {/* SECTION 07: Fully Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Fully Solved Instructional Teaching Examples (IISER Rigor)
          </h2>
        </div>

        {/* Example 5.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.1 • Alpha Decay Kinematics of Radium-226
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Two-Body Kinematics
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A stationary Radium-226 nucleus (<InlineMath math="{}^{226}_{88}\text{Ra}" />) decays by emitting an alpha particle into a Radon-222 daughter (<InlineMath math="{}^{222}_{86}\text{Rn}" />). Given atomic masses: <InlineMath math="M({}^{226}\text{Ra}) = 226.025403\text{ u}" />, <InlineMath math="M({}^{222}\text{Rn}) = 222.017571\text{ u}" />, and <InlineMath math="M({}^4\text{He}) = 4.002603\text{ u}" />. Calculate: (a) the total <InlineMath math="Q" />-value of the decay, (b) the kinetic energy of the emitted alpha particle, and (c) the recoil kinetic energy of the Radon daughter.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Calculate Q-Value:</p>
              <BlockMath math="\Delta m = M({}^{226}\text{Ra}) - \left[M({}^{222}\text{Rn}) + M({}^4\text{He})\right]" />
              <BlockMath math="\Delta m = 226.025403\text{ u} - (222.017571\text{ u} + 4.002603\text{ u}) = 0.005229\text{ u}" />
              <BlockMath math="Q_\alpha = 0.005229 \times 931.5\text{ MeV} \approx 4.8708\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">2. Kinetic Energy of Alpha Particle:</p>
              <BlockMath math="K_\alpha = \left(\frac{A - 4}{A}\right) Q_\alpha = \left(\frac{222}{226}\right) \times 4.8708\text{ MeV} \approx 4.7846\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">3. Recoil Kinetic Energy of Radon-222:</p>
              <BlockMath math="K_{\text{Rn}} = \left(\frac{4}{A}\right) Q_\alpha = \left(\frac{4}{226}\right) \times 4.8708\text{ MeV} \approx 0.0862\text{ MeV} = 86.2\text{ keV}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="Q_\alpha = 4.87\text{ MeV}" /> | <InlineMath math="K_\alpha = 4.78\text{ MeV}" /> (98.2% of total energy) | <InlineMath math="K_{\text{Rn}} = 86.2\text{ keV}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.2 • Exponential Decay &amp; Activity of Iodine-131
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Nuclear Medicine
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A freshly prepared therapeutic sample of Iodine-131 (<InlineMath math="T_{1/2} = 8.0\text{ days}" />) has an initial activity of <InlineMath math="\mathcal{A}_0 = 320\text{ MBq}" />. Calculate: (a) the decay constant <InlineMath math="\lambda" /> in <InlineMath math="\text{s}^{-1}" />, (b) the activity of the sample after 24 days, and (c) the time required for the activity to drop to <InlineMath math="10\text{ MBq}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Decay Constant Calculation:</p>
              <BlockMath math="T_{1/2} = 8.0\text{ days} = 8.0 \times 86400\text{ s} = 6.912 \times 10^5\text{ s}" />
              <BlockMath math="\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0.69315}{6.912 \times 10^5\text{ s}} \approx 1.003 \times 10^{-6}\text{ s}^{-1}" />

              <p className="text-sky-400 font-bold pt-2">2. Activity after t = 24 days (n = 24 / 8 = 3 half-lives):</p>
              <BlockMath math="\mathcal{A}(24\text{ d}) = \mathcal{A}_0 \left(\frac{1}{2}\right)^3 = \frac{320\text{ MBq}}{8} = 40.0\text{ MBq}" />

              <p className="text-sky-400 font-bold pt-2">3. Time for Activity to Drop to 10 MBq:</p>
              <BlockMath math="\frac{\mathcal{A}(t)}{\mathcal{A}_0} = \frac{10}{320} = \frac{1}{32} = \left(\frac{1}{2}\right)^5 \implies n = 5\text{ half-lives}" />
              <BlockMath math="t = 5 \times T_{1/2} = 5 \times 8.0\text{ days} = 40\text{ days}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="\lambda = 1.00 \times 10^{-6}\text{ s}^{-1}" /> | Activity at 24 d = <InlineMath math="40.0\text{ MBq}" /> | Time to reach 10 MBq = <InlineMath math="40.0\text{ days}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.3 • Mass and Disintegration Rate of Radon Gas
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Avogadro &amp; Decay
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> What is the initial activity in Curies (<InlineMath math="\text{Ci}" />) of a <InlineMath math="1.00 \, \mu\text{g}" /> sample of pure Radon-222 (<InlineMath math="{}^{222}_{86}\text{Rn}" />) whose half-life is <InlineMath math="3.82\text{ days}" />? (Molar mass = <InlineMath math="222\text{ g/mol}" />, Avogadro&apos;s number <InlineMath math="N_A = 6.022 \times 10^{23}\text{ mol}^{-1}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Calculate Initial Number of Nuclei (N₀):</p>
              <BlockMath math="N_0 = \frac{m}{M} \times N_A = \frac{1.00 \times 10^{-6}\text{ g}}{222\text{ g/mol}} \times 6.022 \times 10^{23}\text{ mol}^{-1} \approx 2.7126 \times 10^{15}\text{ nuclei}" />

              <p className="text-sky-400 font-bold pt-2">2. Decay Constant in s⁻¹:</p>
              <BlockMath math="T_{1/2} = 3.82 \times 86400\text{ s} = 3.3005 \times 10^5\text{ s}" />
              <BlockMath math="\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0.69315}{3.3005 \times 10^5\text{ s}} \approx 2.100 \times 10^{-6}\text{ s}^{-1}" />

              <p className="text-sky-400 font-bold pt-2">3. Activity Calculation:</p>
              <BlockMath math="\mathcal{A}_0 = \lambda N_0 = (2.100 \times 10^{-6}\text{ s}^{-1}) \times (2.7126 \times 10^{15}) \approx 5.696 \times 10^9\text{ Bq}" />
              <BlockMath math="\mathcal{A}_{0,\text{Ci}} = \frac{5.696 \times 10^9\text{ Bq}}{3.7 \times 10^{10}\text{ Bq/Ci}} \approx 0.154\text{ Ci} = 154\text{ mCi}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Initial Activity = <InlineMath math="5.70 \times 10^9\text{ Bq} \approx 0.154\text{ Ci}" /> (154 millicuries from barely 1 microgram of material!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 5.4 • Radiocarbon Dating of an Ancient Wooden Artifact
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              Carbon Dating Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A living tree has a Carbon-14 activity of <InlineMath math="15.3\text{ disintegrations per minute per gram of carbon}" />. An archaeological piece of charcoal excavated from an ancient campsite shows a Carbon-14 activity of only <InlineMath math="3.825\text{ disintegrations/min/g}" />. Given the half-life of Carbon-14 is <InlineMath math="T_{1/2} = 5730\text{ years}" />, determine the age of the archaeological sample.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Activity Ratio:</p>
              <BlockMath math="\frac{\mathcal{A}(t)}{\mathcal{A}_0} = \frac{3.825}{15.3} = 0.25 = \frac{1}{4} = \left(\frac{1}{2}\right)^2" />

              <p className="text-sky-400 font-bold pt-2">2. Half-Lives Elapsed:</p>
              <BlockMath math="\left(\frac{1}{2}\right)^n = \left(\frac{1}{2}\right)^2 \implies n = 2\text{ half-lives}" />

              <p className="text-sky-400 font-bold pt-2">3. Age of the Artifact:</p>
              <BlockMath math="t = n \times T_{1/2} = 2 \times 5730\text{ years} = 11460\text{ years}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Age of the charcoal artifact = <InlineMath math="11,460\text{ years}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: Common Conceptual Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Common Conceptual Pitfalls &amp; Exam Traps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 1: Confusing Remaining vs. Decayed Fractions</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              When a problem asks: &quot;What fraction has <em>decayed</em> after 3 half-lives?&quot;, students frequently answer <InlineMath math="(1/2)^3 = 1/8" />. That is the fraction <strong>remaining</strong>! The fraction that has <em>decayed</em> is <InlineMath math="1 - 1/8 = 7/8" /> (87.5%). Always read the question wording with extreme care.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: The Beta Spectrum Line Fallacy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Alpha particles and gamma photons emerge with discrete, sharp kinetic energy lines because the final state is a two-body system (<InlineMath math="Y + \alpha" />). In beta decay, however, three bodies share the energy (<InlineMath math="Y + e + \nu" />), resulting in a <strong>continuous spectrum</strong> for the emitted beta particle.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Module Summary */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 05 Synthesis: The Exponential Decay Standard</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Radioactive decay is nature&apos;s spontaneous path to nuclear stability, obeying the exact exponential law <InlineMath math="N(t) = N_0 e^{-\lambda t}" />. Now, can we induce nuclear reactions artificially on a macroscopic scale to generate electricity for human civilization or power the stars? In Module 06, we explore Induced Nuclear Fission, Chain Reactions, Nuclear Reactors, and Thermonuclear Fusion.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Nuclear Energy — Fission, Fusion &amp; Reactors</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default RadioactivityDetailedRead;
