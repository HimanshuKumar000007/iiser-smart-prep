import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { RutherfordLab } from './RutherfordLab';
import {
  Sparkles,
  Target,
  CheckCircle2,
  AlertTriangle,
  Scale,
  ShieldAlert,
  ArrowRight,
  Zap,
  Compass,
  Atom
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const RutherfordDetailedRead: React.FC<ModuleProps> = ({ onNext, onPrev }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-amber-500/20 px-3 py-1 font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
            Module 01 • The Birth of Nuclear Physics
          </span>
          <span className="text-xs text-slate-400">• Geiger-Marsden &amp; Rutherford Discovery</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Alpha-Particle Scattering &amp; Rutherford&apos;s Nuclear Model of the Atom
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          The landmark 1911 experiment that shattered the Thomson plum-pudding model and revealed that 99.99% of an atom&apos;s mass is locked inside a microscopic, positively charged nucleus. Master Coulomb trajectories, distance of closest approach derivations, impact parameter dynamics, and the classical collapse paradox.
        </p>
      </header>

      {/* SECTION 01: Historical Motivation & Thomson Model */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Historical Motivation &amp; J. J. Thomson&apos;s &quot;Plum Pudding&quot; Model
          </h2>
        </div>
        <p className="text-slate-300">
          Following J. J. Thomson&apos;s discovery of the electron in 1897, physicists faced a fundamental puzzle: since electrons are negatively charged and matter is electrically neutral, how are positive charges and electrons distributed within an atom?
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400 text-xs uppercase tracking-wider">Thomson&apos;s Model (1898)</span>
            <span className="text-[10px] font-mono text-slate-400">Diffuse Charge Hypothesis</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Thomson pictured the atom as a uniform spherical cloud of positive electricity of radius <InlineMath math="\sim 10^{-10}\text{ m}" />, inside which point-like negative electrons were embedded like raisins in a pudding (or seeds in a watermelon). Because the positive charge was diluted uniformly across the entire atomic volume:
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-slate-300 font-mono">
            <BlockMath math="E_{\text{Thomson, surface}} = \frac{1}{4\pi\varepsilon_0}\frac{Q_{\text{atom}}}{R^2} \sim \frac{(9 \times 10^9)(10^{-17}\text{ C})}{(10^{-10}\text{ m})^2} \sim 10^{13}\text{ V/m}" />
          </div>
          <p className="text-xs text-slate-400">
            Because this electric field was relatively weak and dispersed, Thomson&apos;s model predicted that an energetic alpha particle (<InlineMath math="m_\alpha \approx 7300 \, m_e" />, <InlineMath math="K \sim 5\text{ MeV}" />) bulleting through a thin gold foil would experience only microscopic electrostatic tugs, suffering deflections of <strong>less than <InlineMath math="1^\circ" /></strong>!
          </p>
        </div>
      </section>

      {/* SECTION 02: Rutherford's Alpha-Particle Scattering Experiment */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Geiger–Marsden Gold Foil Experiment (1909–1911)
          </h2>
        </div>
        <p className="text-slate-300">
          Under Ernest Rutherford&apos;s direction at the University of Manchester, Hans Geiger and Ernest Marsden constructed a precision vacuum apparatus to experimentally test Thomson&apos;s prediction:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider">1. The Alpha Source &amp; Collimator</span>
            <p className="text-slate-300 leading-relaxed">
              A radioactive sample of Bismuth-214 (<InlineMath math="^{214}\text{Bi}" />) placed inside a heavy lead block emitted high-energy alpha particles (<InlineMath math="K \approx 5.5\text{ MeV}" />, <InlineMath math="q = +2e" />, <InlineMath math="m_\alpha = 6.64 \times 10^{-27}\text{ kg}" />). Narrow lead slits collimated these particles into a needle-thin parallel beam.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider">2. The Ultra-Thin Gold Foil</span>
            <p className="text-slate-300 leading-relaxed">
              Gold was selected because its extreme malleability allowed hammering into foils of thickness <InlineMath math="t \approx 2.1 \times 10^{-7}\text{ m} = 0.21 \, \mu\text{m}" /> (only about 400 atomic layers thick!). High atomic number (<InlineMath math="Z = 79" />) maximized the electrostatic Coulomb force.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-emerald-400 font-bold uppercase tracking-wider">3. Rotatable Zinc Sulphide Screen</span>
            <p className="text-slate-300 leading-relaxed">
              Scattered alpha particles struck a fluorescent screen coated with zinc sulphide (<InlineMath math="\text{ZnS}" />), producing tiny microscopic flashes of light (scintillations) observed in total darkness through an eyepiece microscope over angles from <InlineMath math="\theta = 0^\circ" /> to <InlineMath math="180^\circ" />.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-purple-400 font-bold uppercase tracking-wider">4. Why the Foil Must Be Ultra-Thin</span>
            <p className="text-slate-300 leading-relaxed">
              The foil had to be so thin that an alpha particle undergoes <em>at most one single collision</em> while traversing the foil. In a thick foil, multiple random scatterings would blur the true single-encounter Coulomb distribution.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Major Experimental Observations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Three Major Experimental Observations
          </h2>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs shrink-0">
              1
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Most Alpha Particles Pass Through Undeviated</h3>
              <p className="text-xs text-slate-300 mt-1">
                More than <strong><InlineMath math="99.86\%" /></strong> of the incident alpha particles passed straight through the gold foil with little or no measurable deflection (<InlineMath math="\theta < 1^\circ" />).
                <br />
                <span className="text-sky-300 font-semibold">Physical Deduction:</span> Most of the interior volume of an atom is completely empty space!
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0">
              2
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">A Small Fraction Suffers Appreciable Deflections</h3>
              <p className="text-xs text-slate-300 mt-1">
                About <strong>1 in 8000</strong> particles suffered significant deflections greater than <InlineMath math="90^\circ" />.
                <br />
                <span className="text-amber-300 font-semibold">Physical Deduction:</span> A massive, concentrated positive charge exists within the atom capable of exerting enormous repulsive forces.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex items-start gap-3">
            <div className="h-6 w-6 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold text-xs shrink-0">
              3
            </div>
            <div>
              <h3 className="font-bold text-white text-sm">Occasional Complete Backward Rebound (<InlineMath math="\theta \approx 180^\circ" />)</h3>
              <p className="text-xs text-slate-300 mt-1">
                An exceedingly rare few particles reversed direction entirely, bouncing straight back toward the source! As Rutherford famously exclaimed: <em>&quot;It was as if you fired a 15-inch artillery shell at a piece of tissue paper and it came back and hit you!&quot;</em>
                <br />
                <span className="text-rose-300 font-semibold">Physical Deduction:</span> The entire positive charge and virtually 100% of the atomic mass is concentrated in a tiny central core.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: Rutherford's Nuclear Model */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Rutherford&apos;s Nuclear Model of the Atom
          </h2>
        </div>
        <p className="text-slate-300">
          Based on these observations, Rutherford published his revolutionary planetary model in 1911:
        </p>

        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-5 space-y-3">
          <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
            <li>
              <strong>The Central Nucleus:</strong> The entire positive charge (<InlineMath math="+Ze" />) and almost all the mass of the atom are concentrated in a tiny central region called the <em>nucleus</em>.
            </li>
            <li>
              <strong>Extra-Nuclear Electrons:</strong> Negatively charged electrons revolve around the nucleus in circular orbits, analogous to planets orbiting the Sun.
            </li>
            <li>
              <strong>Electrostatic Centripetal Force:</strong> The mechanical centripetal acceleration required for planetary electron orbits is provided by the inverse-square Coulomb electrostatic attraction:
              <BlockMath math="\frac{m_e v^2}{r} = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{r^2}" />
            </li>
            <li>
              <strong>Size Disparity:</strong> The radius of an atom is <InlineMath math="R_{\text{atom}} \sim 10^{-10}\text{ m}" /> (1 Å), whereas the radius of the nucleus is <InlineMath math="R_{\text{nucleus}} \sim 10^{-15} - 10^{-14}\text{ m}" /> (1–10 fm). The nucleus is <strong>10,000 to 100,000 times smaller</strong> than the atom!
            </li>
          </ul>

          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs font-mono text-amber-300">
            <BlockMath math="\text{Volume Ratio: } \frac{V_{\text{nucleus}}}{V_{\text{atom}}} = \left(\frac{10^{-15}}{10^{-10}}\right)^3 = 10^{-15} \implies 99.9999999999999\% \text{ of an atom is empty space!}" />
          </div>
        </div>
      </section>

      {/* SECTION 05: Coulomb Repulsion & Distance of Closest Approach */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Coulomb Repulsion &amp; Derivation of Distance of Closest Approach (<InlineMath math="r_{\min}" />)
          </h2>
        </div>
        <p className="text-slate-300">
          Consider an alpha particle of mass <InlineMath math="m_\alpha" /> and initial velocity <InlineMath math="v" /> fired directly head-on (impact parameter <InlineMath math="b = 0" />) toward a target nucleus of charge <InlineMath math="+Ze" />.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <h3 className="font-bold text-sky-300 text-sm">Step-by-Step Mathematical Derivation:</h3>
          <p className="text-xs text-slate-300">
            1. At infinite separation (<InlineMath math="r \to \infty" />), the electrostatic potential energy is zero. The total mechanical energy is purely kinetic:
          </p>
          <BlockMath math="E_{\text{initial}} = K = \frac{1}{2} m_\alpha v^2" />

          <p className="text-xs text-slate-300">
            2. As the alpha particle approaches the nucleus, it experiences an increasing repulsive Coulomb force:
          </p>
          <BlockMath math="F(r) = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r^2} = \frac{1}{4\pi\varepsilon_0}\frac{(+2e)(+Ze)}{r^2} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{r^2}" />

          <p className="text-xs text-slate-300">
            3. This repulsive force decelerates the alpha particle until it momentarily comes to rest at the turning point (<InlineMath math="v = 0" />, <InlineMath math="r = r_{\min}" />). At this point, the initial kinetic energy has completely converted into electrostatic potential energy:
          </p>
          <BlockMath math="E_{\text{final}} = U = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{r_{\min}}" />

          <p className="text-xs text-slate-300">
            4. By conservation of mechanical energy (<InlineMath math="E_{\text{initial}} = E_{\text{final}}" />):
          </p>
          <BlockMath math="K = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{r_{\min}} \implies r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K} = \frac{1}{4\pi\varepsilon_0}\frac{4Ze^2}{m_\alpha v^2}" />

          <p className="text-xs text-slate-400">
            Because the alpha particle turns around without physically touching the nuclear surface under purely electrostatic repulsion, the true radius of the nucleus must be strictly smaller than the distance of closest approach: <InlineMath math="R_{\text{nucleus}} < r_{\min}" />.
          </p>
        </div>
      </section>

      {/* SECTION 06: Rutherford Scattering Formula & Cross-Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Rutherford Scattering Formula &amp; Impact Parameter Dynamics
          </h2>
        </div>
        <p className="text-slate-300">
          For non-head-on encounters, the alpha particle follows a classical hyperbolic trajectory characterized by the <strong>impact parameter</strong> (<InlineMath math="b" />), defined as the perpendicular distance of the initial velocity vector from the center of the target nucleus.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-sky-400 text-xs uppercase tracking-wider">Impact Parameter Relation</h3>
            <BlockMath math="b = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{K} \cot\left(\frac{\theta}{2}\right)" />
            <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
              <li><InlineMath math="b = 0 \implies \cot(\theta/2) = 0 \implies \theta = 180^\circ" /> (Head-on rebound).</li>
              <li>Large <InlineMath math="b \implies \cot(\theta/2) \to \infty \implies \theta \approx 0^\circ" /> (Undeviated).</li>
              <li>Scattering angle <InlineMath math="\theta" /> decreases monotonically as <InlineMath math="b" /> increases.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-bold text-amber-400 text-xs uppercase tracking-wider">Rutherford Scattering Law</h3>
            <BlockMath math="N(\theta) \propto \frac{n_t \cdot Z^2}{K^2 \sin^4(\theta/2)}" />
            <p className="text-xs text-slate-300">
              The number of alpha particles <InlineMath math="N(\theta)" /> deflected into a detector at angle <InlineMath math="\theta" /> is inversely proportional to <InlineMath math="\sin^4(\theta/2)" />. Halving the scattering angle multiplies the detected count by 16!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 07: Interactive Simulation 26.01 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Simulation 26.01
          </h2>
        </div>
        <p className="text-slate-300 text-sm">
          Experiment with the virtual Coulomb scattering bench below. Vary target element <InlineMath math="Z" />, projectile kinetic energy <InlineMath math="K" />, and impact parameter <InlineMath math="b" /> to track the resulting hyperbolic trajectory and distance of closest approach in real time.
        </p>

        <RutherfordLab />
      </section>

      {/* SECTION 08: Limitations of Rutherford's Model */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Critical Limitations of Rutherford&apos;s Model
          </h2>
        </div>
        <p className="text-slate-300">
          Despite its triumph in discovering the atomic nucleus, Rutherford&apos;s classical planetary model suffered two fatal theoretical failures:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-5 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Failure 1: Classical Orbital Instability</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              According to Maxwellian electrodynamics, any accelerated charged particle continuously radiates electromagnetic energy (Larmor formula: <InlineMath math="P = \frac{e^2 a^2}{6\pi\varepsilon_0 c^3}" />). An electron in circular orbit experiences continuous centripetal acceleration <InlineMath math="a = v^2/r" />.
            </p>
            <p className="text-xs text-rose-200">
              Continuously losing energy, its orbital radius must shrink in an accelerating death spiral, crashing into the nucleus in approximately <InlineMath math="\tau \sim 10^{-11}\text{ seconds}" />! Classical atoms should not exist for more than a fraction of a nanosecond.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-5 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="h-4 w-4" />
              <span>Failure 2: Failure to Explain Discrete Line Spectra</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              As the electron spirals inward, its orbital frequency <InlineMath math="f = v/(2\pi r)" /> would increase continuously across a seamless infinity of values, predicting a <em>continuous spectrum</em> of radiation.
            </p>
            <p className="text-xs text-rose-200">
              In reality, excited hydrogen atoms emit sharp, discrete, reproducible spectral lines at specific mathematical wavelengths. Rutherford&apos;s classical model could not explain atomic quantization.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Mastery Solved Teaching Examples (IISER IAT Benchmark Calculations)
          </h2>
        </div>

        {/* Example 1.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.1 • Distance of Closest Approach for Gold
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Foundational
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a Geiger-Marsden experiment, an alpha particle with kinetic energy <InlineMath math="K = 7.7\text{ MeV}" /> is directed head-on toward a gold nucleus (<InlineMath math="Z = 79" />). Calculate the distance of closest approach <InlineMath math="r_{\min}" /> in femtometers (fm).
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Given Parameters &amp; Constants:</p>
              <p>• Kinetic energy: <InlineMath math="K = 7.7\text{ MeV} = 7.7 \times 10^6 \times 1.602 \times 10^{-19}\text{ J} = 1.234 \times 10^{-12}\text{ J}" /></p>
              <p>• Target nuclear charge: <InlineMath math="Z = 79" /></p>
              <p>• Coulomb constant: <InlineMath math="\frac{1}{4\pi\varepsilon_0} = 8.988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2" /></p>
              <p>• Elementary charge: <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" /></p>

              <p className="text-sky-400 font-bold pt-2">2. Energy Conservation at Head-on Turning Point:</p>
              <BlockMath math="K = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{r_{\min}} \implies r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K}" />

              <p className="text-sky-400 font-bold pt-2">3. Competitive Shortcut (<InlineMath math="\frac{e^2}{4\pi\varepsilon_0} = 1.44\text{ MeV}\cdot\text{fm}" />):</p>
              <BlockMath math="r_{\min} = \frac{2 \times Z \times 1.44\text{ MeV}\cdot\text{fm}}{K(\text{MeV})} = \frac{2 \times 79 \times 1.44}{7.7} = \frac{227.52}{7.7} \approx 29.55\text{ fm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Distance of closest approach: <InlineMath math="r_{\min} \approx 2.96 \times 10^{-14}\text{ m} = 29.6\text{ fm}" />.
                <br />
                Physical deduction: The gold nucleus radius must satisfy <InlineMath math="R_{\text{Au}} < 29.6\text{ fm}" /> (actual radius is <InlineMath math="\approx 7.3\text{ fm}" />).
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.2 • Impact Parameter for a Right-Angle Deflection
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              Standard
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> What impact parameter <InlineMath math="b" /> must a <InlineMath math="5.0\text{ MeV}" /> alpha particle have in order to be scattered through an angle of <InlineMath math="\theta = 90^\circ" /> by a gold nucleus (<InlineMath math="Z = 79" />)?
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Impact Parameter Formula:</p>
              <BlockMath math="b = \frac{1}{4\pi\varepsilon_0}\frac{Ze^2}{K} \cot\left(\frac{\theta}{2}\right)" />

              <p className="text-sky-400 font-bold pt-2">2. Evaluation of Trigonometric Factor:</p>
              <BlockMath math="\frac{\theta}{2} = \frac{90^\circ}{2} = 45^\circ \implies \cot(45^\circ) = 1" />

              <p className="text-sky-400 font-bold pt-2">3. Calculation using Shortcut (<InlineMath math="\frac{e^2}{4\pi\varepsilon_0} = 1.44\text{ MeV}\cdot\text{fm}" />):</p>
              <BlockMath math="b = \frac{Z \times 1.44\text{ MeV}\cdot\text{fm}}{K(\text{MeV})} \times 1 = \frac{79 \times 1.44}{5.0} = \frac{113.76}{5.0} = 22.75\text{ fm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Impact parameter for <InlineMath math="90^\circ" /> deflection: <InlineMath math="b = 22.8\text{ fm} = 2.28 \times 10^{-14}\text{ m}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.3 • Scaling of Distance of Closest Approach with Projectile Energy
            </span>
            <span className="rounded bg-purple-500/10 px-2 py-0.5 text-[11px] font-semibold text-purple-300">
              Proportionality
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In an alpha-scattering experiment on a uranium nucleus (<InlineMath math="Z = 92" />), the distance of closest approach for a head-on encounter is <InlineMath math="r_1" /> when the kinetic energy is <InlineMath math="K_1 = 4.0\text{ MeV}" />. If the alpha particle&apos;s initial speed is increased by a factor of <InlineMath math="\sqrt{3}" />, calculate the new distance of closest approach <InlineMath math="r_2" /> in terms of <InlineMath math="r_1" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Kinetic Energy Scaling:</p>
              <BlockMath math="v_2 = \sqrt{3} v_1 \implies K_2 = \frac{1}{2}m_\alpha v_2^2 = \frac{1}{2}m_\alpha (3 v_1^2) = 3 K_1" />

              <p className="text-sky-400 font-bold pt-2">2. Inverse Proportionality of Closest Approach:</p>
              <BlockMath math="r_{\min} \propto \frac{1}{K} \implies \frac{r_2}{r_1} = \frac{K_1}{K_2} = \frac{K_1}{3K_1} = \frac{1}{3}" />
              <BlockMath math="r_2 = \frac{1}{3} r_1" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                The new distance of closest approach is <InlineMath math="r_2 = r_1 / 3" /> (reduced to one-third).
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.4 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.4 • Angular Particle Counting Ratio
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Classic
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-2">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a Rutherford scattering experiment, a detector placed at an angle of <InlineMath math="\theta_1 = 60^\circ" /> records 1600 alpha particles per minute. How many particles per minute will the detector record when shifted to an angle of <InlineMath math="\theta_2 = 120^\circ" />?
            </p>

            <div className="rounded-lg bg-slate-950 p-3 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Rutherford Angular Distribution Law:</p>
              <BlockMath math="N(\theta) \propto \frac{1}{\sin^4(\theta/2)}" />

              <p className="text-sky-400 font-bold pt-2">2. Evaluation of Half-Angle Sines:</p>
              <BlockMath math="\sin\left(\frac{60^\circ}{2}\right) = \sin(30^\circ) = \frac{1}{2} \implies \sin^4(30^\circ) = \left(\frac{1}{2}\right)^4 = \frac{1}{16}" />
              <BlockMath math="\sin\left(\frac{120^\circ}{2}\right) = \sin(60^\circ) = \frac{\sqrt{3}}{2} \implies \sin^4(60^\circ) = \left(\frac{\sqrt{3}}{2}\right)^4 = \frac{9}{16}" />

              <p className="text-sky-400 font-bold pt-2">3. Ratio Calculation:</p>
              <BlockMath math="\frac{N(120^\circ)}{N(60^\circ)} = \frac{\sin^4(30^\circ)}{\sin^4(60^\circ)} = \frac{1/16}{9/16} = \frac{1}{9}" />
              <BlockMath math="N(120^\circ) = \frac{1600}{9} \approx 177.78\text{ particles/min}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Particles recorded at <InlineMath math="120^\circ" />: <InlineMath math="N(120^\circ) \approx 178\text{ particles/minute}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Common Conceptual Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            10
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Common Conceptual Pitfalls &amp; IISER Trap Doors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 1: Confusing <InlineMath math="r_{\min}" /> with Nuclear Radius</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students frequently equate the distance of closest approach <InlineMath math="r_{\min}" /> directly to the nuclear radius <InlineMath math="R" />. In reality, <InlineMath math="r_{\min}" /> is only an <em>upper bound</em> (<InlineMath math="R < r_{\min}" />). The alpha particle reverses under purely electrostatic repulsion before ever touching the nuclear strong force boundary.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap Door 2: The Half-Angle <InlineMath math="\theta/2" /> Exponent Trap</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              In the Rutherford scattering law <InlineMath math="N(\theta) \propto \frac{1}{\sin^4(\theta/2)}" />, students mistakenly calculate <InlineMath math="\sin^4(\theta)" /> instead of the half-angle <InlineMath math="\sin^4(\theta/2)" />. For <InlineMath math="\theta = 60^\circ" />, the term is <InlineMath math="\sin^4(30^\circ) = 1/16" />, not <InlineMath math="\sin^4(60^\circ) = 9/16" />!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 11: Module Summary */}
      <footer className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 01 Synthesis: The Gateway to the Quantum Atom</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Rutherford successfully established that atoms possess an extraordinarily compact, dense, positive nucleus (<InlineMath math="\sim 10^{-14}\text{ m}" />) surrounded by orbiting electrons. However, classical electrodynamics doomed this planetary model to collapse in <InlineMath math="10^{-11}\text{ s}" />. In Module 02, we examine the experimental evidence from atomic emission and absorption spectra that compelled Niels Bohr to quantize atomic orbits.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Atomic Spectra &mdash; Emission &amp; Absorption</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default RutherfordDetailedRead;
