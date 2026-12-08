import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { NuclearStabilityLab } from './NuclearStabilityLab';
import {
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Compass,
  Activity,
  Layers
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const NuclearStabilityDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 04 • Nuclear Forces &amp; Equilibrium
          </span>
          <span className="text-xs text-slate-400">• The Strong Interaction &amp; The Segrè Valley</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Nuclear Force and Nuclear Stability
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          How can dozens of positively charged protons stay confined inside a sphere only a few femtometres wide without violently blowing apart? Discover the nuclear strong interaction—the strongest fundamental force in nature. Master its non-Coulombic characteristics, potential energy profile, charge independence, saturation, and the <InlineMath math="N-Z" /> Valley of Stability.
        </p>
      </header>

      {/* SECTION 01: The Nuclear Paradox: Colossal Coulomb Repulsion */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Fundamental Dilemma: Colossal Coulomb Repulsion
          </h2>
        </div>
        <p className="text-slate-300">
          Consider two protons separated by a typical nuclear distance of <InlineMath math="r = 1.0\text{ fm} = 1.0 \times 10^{-15}\text{ m}" />. The electrostatic Coulomb repulsive force acting between them is:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <BlockMath math="F_e = \frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2} = \frac{(8.988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2)(1.602 \times 10^{-19}\text{ C})^2}{(1.0 \times 10^{-15}\text{ m})^2} \approx 231\text{ N}" />
          <p className="text-slate-300 font-sans text-xs leading-relaxed">
            A force of <strong>231 Newtons</strong> acting on a particle with mass of only <InlineMath math="1.67 \times 10^{-27}\text{ kg}" /> produces an acceleration of:
          </p>
          <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-rose-400 text-center text-sm font-bold">
            <BlockMath math="a = \frac{F_e}{m_p} \approx \frac{231\text{ N}}{1.67 \times 10^{-27}\text{ kg}} \approx 1.4 \times 10^{29}\text{ m/s}^2!" />
          </div>
          <p className="text-slate-400 font-sans text-xs">
            Gravitational attraction between the protons (<InlineMath math="F_g \approx 1.9 \times 10^{-34}\text{ N}" />) is weaker by a factor of <InlineMath math="10^{36}" />, completely negligible. For the nucleus to remain stable, there must exist a fundamentally new, supremely powerful attractive force: the <strong>nuclear strong interaction</strong>.
          </p>
        </div>
      </section>

      {/* SECTION 02: Essential Characteristics of the Nuclear Strong Force */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Five Hallmark Characteristics of the Nuclear Strong Force
          </h2>
        </div>
        <p className="text-slate-300">
          The strong nuclear force possesses unique physical properties unlike any classical macroscopic force:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider">1. Short-Range Character (~1 to 2 fm)</span>
            <p className="text-slate-300 leading-relaxed">
              Unlike the infinite range of gravitation (<InlineMath math="\propto 1/r^2" />) and electromagnetism (<InlineMath math="\propto 1/r^2" />), the nuclear force operates exclusively over distances on the order of femtometres. At <InlineMath math="r > 2.5\text{ fm}" />, it drops exponentially to zero.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-rose-400 font-bold uppercase tracking-wider">2. Repulsive Hard Core (r &lt; 0.5–0.7 fm)</span>
            <p className="text-slate-300 leading-relaxed">
              While strongly attractive at <InlineMath math="r \approx 0.8–1.5\text{ fm}" />, the force becomes fiercely <strong>repulsive</strong> when two nucleons approach closer than <InlineMath math="\approx 0.5\text{ fm}" />. This repulsive core prevents nucleons from collapsing into an infinitely dense singularity, preserving finite nuclear volume.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-emerald-400 font-bold uppercase tracking-wider">3. Charge Independence</span>
            <p className="text-slate-300 leading-relaxed">
              In identical quantum states (same spatial and spin wavefunctions), the strong force treats protons and neutrons identically:
              <BlockMath math="F_{pp} = F_{pn} = F_{nn}" />
              The strong force is completely blind to electric charge.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider">4. Saturation Property</span>
            <p className="text-slate-300 leading-relaxed">
              Because of its short range, each nucleon can interact only with its nearest neighboring nucleons within its immediate femtometre sphere. It does not interact with all <InlineMath math="A" /> nucleons. This explains why <InlineMath math="B/A \approx 8.5\text{ MeV}" /> is nearly constant and does not grow linearly with <InlineMath math="A" />.
            </p>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-slate-900/60 p-4 space-y-2 md:col-span-2">
            <span className="text-purple-400 font-bold uppercase tracking-wider">5. Non-Central / Tensor &amp; Spin Dependence</span>
            <p className="text-slate-300 leading-relaxed">
              The nuclear force is not a purely central force directed solely along the line connecting the centers of the two nucleons. It depends crucially on the relative orientation of the nucleon spins. For instance, a proton and a neutron bind to form a stable Deuteron only when their spins are <strong>parallel (triplet state, S = 1)</strong>; the antiparallel singlet state (<InlineMath math="S = 0" />) is unbound!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Yukawa's Meson Hypothesis & Modern Perspective */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Hideki Yukawa&apos;s Meson Exchange Hypothesis (1935)
          </h2>
        </div>
        <p className="text-slate-300">
          In 1935, Japanese physicist Hideki Yukawa proposed that just as electromagnetic interactions are mediated by the exchange of massless photons, the short-range nuclear force is mediated by the exchange of a massive virtual particle: the <strong>pi-meson (pion, <InlineMath math="\pi" />)</strong>.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <p className="text-slate-300 font-sans">
            By applying Heisenberg&apos;s energy-time uncertainty principle (<InlineMath math="\Delta E \cdot \Delta t \sim \hbar" />), where the virtual particle has rest energy <InlineMath math="\Delta E = m_\pi c^2" /> and travels at maximum speed <InlineMath math="c" /> across range <InlineMath math="R \approx c \cdot \Delta t" />:
          </p>
          <div className="text-center font-bold text-sky-300">
            <BlockMath math="R \approx \frac{\hbar}{m_\pi c} \implies m_\pi \approx \frac{\hbar}{R \cdot c} \approx \frac{1.054 \times 10^{-34}\text{ J}\cdot\text{s}}{(1.4 \times 10^{-15}\text{ m})(3.0 \times 10^8\text{ m/s})} \approx 2.5 \times 10^{-28}\text{ kg}" />
            <BlockMath math="m_\pi \approx 270 \, m_e \approx 140\text{ MeV}/c^2" />
          </div>
          <p className="text-slate-400 font-sans text-xs">
            Yukawa predicted the existence of a meson with mass approximately 270 times that of the electron before it was experimentally discovered in cosmic rays in 1947 by Cecil Powell. In modern Quantum Chromodynamics (QCD), the fundamental strong interaction acts between quarks via gluons inside individual nucleons; the nuclear force between protons and neutrons is the <em>residual strong force</em> (analogous to Van der Waals forces between neutral molecules).
          </p>
        </div>
      </section>

      {/* SECTION 04: The N-Z Stability Curve (Segrè Chart) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The <InlineMath math="N-Z" /> Stability Curve &amp; The Valley of Stability
          </h2>
        </div>
        <p className="text-slate-300">
          When we plot the neutron number <InlineMath math="N" /> versus the atomic number <InlineMath math="Z" /> for all stable, non-radioactive nuclides found in nature, they define a narrow corridor known as the <strong>Valley of Stability</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-emerald-400 font-bold uppercase tracking-wider">1. Light Nuclei (Z &le; 20): N/Z &approx; 1</span>
            <p className="text-slate-300 leading-relaxed">
              For light elements, the stability line lies along <InlineMath math="N = Z" /> (<InlineMath math="{}^4_2\text{He}, {}^{12}_6\text{C}, {}^{16}_8\text{O}, {}^{40}_{20}\text{Ca}" />). This equal proportion arises because quantum states for protons and neutrons are filled in parallel; the Pauli exclusion principle penalizes placing excess nucleons into higher unfilled energy levels.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider">2. Heavy Nuclei (Z &gt; 20): N/Z &gt; 1 (Curving Upward)</span>
            <p className="text-slate-300 leading-relaxed">
              As <InlineMath math="Z" /> increases, every proton repels every other proton via long-range Coulomb force (<InlineMath math="\sim Z(Z-1)/2" /> pairs), whereas each nucleon only attracts its nearest neighbors. To overcome this growing Coulomb repulsion, the nucleus requires excess neutrons to provide extra binding energy without adding electric charge. By Lead (<InlineMath math="{}^{208}_{82}\text{Pb}" />), <InlineMath math="N/Z \approx 1.54" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05: Nuclear Magic Numbers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Magic Numbers &amp; Shell Closure
          </h2>
        </div>
        <p className="text-slate-300">
          Just as noble gases (<InlineMath math="Z = 2, 10, 18, 36, 54, 86" />) exhibit exceptional chemical inertness due to filled atomic electron shells, nuclei with specific numbers of protons or neutrons exhibit exceptional nuclear stability, known as <strong>magic numbers</strong>:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-3 font-mono text-xs">
          <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/30 text-sky-300 text-center font-bold text-sm">
            Magic Numbers: 2, 8, 20, 28, 50, 82, 126
          </div>
          <p className="text-slate-300 font-sans text-xs">
            Nuclei that possess magic numbers of <em>both</em> protons and neutrons are called <strong>doubly magic nuclei</strong> and possess extraordinary stability and high binding energy:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
            <div className="p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
              {'{}^4_2\\text{He}'} <br /><span className="text-[10px] text-slate-400 font-normal">Z=2, N=2</span>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
              {'{}^{16}_8\\text{O}'} <br /><span className="text-[10px] text-slate-400 font-normal">Z=8, N=8</span>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
              {'{}^{40}_{20}\\text{Ca}'} <br /><span className="text-[10px] text-slate-400 font-normal">Z=20, N=20</span>
            </div>
            <div className="p-2 rounded bg-slate-900 border border-slate-800 text-amber-300 font-bold">
              {'{}^{208}_{82}\\text{Pb}'} <br /><span className="text-[10px] text-slate-400 font-normal">Z=82, N=126</span>
            </div>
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
            Interactive Laboratory: Nuclear Stability &amp; Potential Well
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Toggle between the <InlineMath math="N-Z" /> Segrè Chart and the two-nucleon Potential Well <InlineMath math="V(r)" /> to visualize nuclear force ranges and decay zones.
        </p>

        {/* Mount Simulation 27.04 */}
        <NuclearStabilityLab />
      </section>

      {/* SECTION 07: Fully Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Fully Solved Instructional Teaching Examples (IISER Standards)
          </h2>
        </div>

        {/* Example 4.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 4.1 • Electrostatic vs Gravitational Force Ratio
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Fundamental Scales
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Calculate the ratio of the electrostatic repulsive force (<InlineMath math="F_e" />) to the gravitational attractive force (<InlineMath math="F_g" />) between two protons inside a nucleus, independent of their separation distance. Given: <InlineMath math="e = 1.602 \times 10^{-19}\text{ C}" />, <InlineMath math="m_p = 1.673 \times 10^{-27}\text{ kg}" />, <InlineMath math="G = 6.674 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2" />, and <InlineMath math="k_e = \frac{1}{4\pi\varepsilon_0} = 8.988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Express Force Ratio (Separation r Cancels):</p>
              <BlockMath math="\frac{F_e}{F_g} = \frac{k_e \frac{e^2}{r^2}}{G \frac{m_p^2}{r^2}} = \frac{k_e e^2}{G m_p^2}" />

              <p className="text-sky-400 font-bold pt-2">2. Substitute Numerical Constants:</p>
              <BlockMath math="\frac{F_e}{F_g} = \frac{(8.988 \times 10^9)(1.602 \times 10^{-19})^2}{(6.674 \times 10^{-11})(1.673 \times 10^{-27})^2}" />
              <BlockMath math="\frac{F_e}{F_g} = \frac{2.3068 \times 10^{-28}}{1.8680 \times 10^{-64}} \approx 1.235 \times 10^{36}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Force ratio: <InlineMath math="F_e / F_g \approx 1.24 \times 10^{36}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Physical Insight:</strong> Electrostatic repulsion is 36 orders of magnitude stronger than gravity. Without the attractive nuclear strong force, all nuclei would instantly disintegrate.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 4.2 • Decay Mode Prediction for Unstable Carbon Isotopes
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Valley Navigation
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Natural stable carbon is Carbon-12 (<InlineMath math="{}^{12}_6\text{C}" />). Predict the spontaneous decay mode and write the complete nuclear reaction equation for: (a) Carbon-14 (<InlineMath math="{}^{14}_6\text{C}" />), and (b) Carbon-10 (<InlineMath math="{}^{10}_6\text{C}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Evaluate N/Z Ratios Relative to Stable Valley (Z=6, N=6, N/Z=1):</p>
              <p className="text-slate-300">
                (a) For <InlineMath math="{}^{14}_6\text{C}" />: <InlineMath math="Z = 6, N = 8 \implies N/Z = 8/6 \approx 1.33" />. This is <strong>neutron-rich</strong> (above the valley).
                <br />To reduce <InlineMath math="N" /> and increase <InlineMath math="Z" />, it decays via <strong>Beta-Minus (<InlineMath math="\beta^-" />) emission</strong>:
              </p>
              <BlockMath math="{}^{14}_6\text{C} \longrightarrow {}^{14}_7\text{N} + e^- + \bar{\nu}_e" />

              <p className="text-slate-300 pt-2">
                (b) For <InlineMath math="{}^{10}_6\text{C}" />: <InlineMath math="Z = 6, N = 4 \implies N/Z = 4/6 \approx 0.67" />. This is <strong>proton-rich</strong> (below the valley).
                <br />To reduce <InlineMath math="Z" /> and increase <InlineMath math="N" />, it decays via <strong>Positron (<InlineMath math="\beta^+" />) emission</strong>:
              </p>
              <BlockMath math="{}^{10}_6\text{C} \longrightarrow {}^{10}_5\text{B} + e^+ + \nu_e" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="{}^{14}\text{C}" /> decays via <InlineMath math="\beta^-" /> to stable <InlineMath math="{}^{14}\text{N}" /> | <InlineMath math="{}^{10}\text{C}" /> decays via <InlineMath math="\beta^+" /> to stable <InlineMath math="{}^{10}\text{B}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 4.3 • Magic Shell Closure and Neutron Separation Energy
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Shell Model
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> The neutron separation energy <InlineMath math="S_n" /> is the energy required to remove the least tightly bound neutron from a nucleus. The neutral atomic masses are: <InlineMath math="M({}^{207}_{82}\text{Pb}) = 206.975897\text{ u}" />, <InlineMath math="M({}^{208}_{82}\text{Pb}) = 207.976652\text{ u}" />, <InlineMath math="M({}^{209}_{82}\text{Pb}) = 208.981090\text{ u}" />, and <InlineMath math="m_n = 1.008665\text{ u}" />. Calculate <InlineMath math="S_n" /> for (a) <InlineMath math="{}^{208}_{82}\text{Pb}" />, and (b) <InlineMath math="{}^{209}_{82}\text{Pb}" />. Explain the physical significance of the difference in terms of nuclear magic numbers.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Separation Energy Formula:</p>
              <BlockMath math="S_n = \left[M({}^{A-1}_Z X) + m_n - M({}^A_Z X)\right] \times 931.5\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">2. For Lead-208 (Closing the N = 126 Magic Shell):</p>
              <BlockMath math="\Delta m = 206.975897\text{ u} + 1.008665\text{ u} - 207.976652\text{ u} = 0.007910\text{ u}" />
              <BlockMath math="S_n({}^{208}\text{Pb}) = 0.007910 \times 931.5\text{ MeV} \approx 7.37\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">3. For Lead-209 (One Neutron Beyond the N = 126 Closed Shell):</p>
              <BlockMath math="\Delta m = 207.976652\text{ u} + 1.008665\text{ u} - 208.981090\text{ u} = 0.004227\text{ u}" />
              <BlockMath math="S_n({}^{209}\text{Pb}) = 0.004227 \times 931.5\text{ MeV} \approx 3.94\text{ MeV}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="S_n({}^{208}\text{Pb}) = 7.37\text{ MeV}" /> vs <InlineMath math="S_n({}^{209}\text{Pb}) = 3.94\text{ MeV}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Physical Interpretation:</strong> The 126th neutron in <InlineMath math="{}^{208}\text{Pb}" /> completes a closed nuclear shell and requires <InlineMath math="7.37\text{ MeV}" /> to remove. The 127th neutron in <InlineMath math="{}^{209}\text{Pb}" /> must occupy the next higher shell and is held with barely half the binding energy (<InlineMath math="3.94\text{ MeV}" />), precisely mirroring the ionization energy drop seen after noble gas shells in atomic physics!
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
              <span>Trap 1: Believing the Nuclear Force Follows Inverse-Square Law</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students mistakenly write <InlineMath math="F \propto 1/r^2" /> for the nuclear force. The nuclear force is <strong>NOT an inverse-square force</strong>. It falls off as a Yukawa exponential potential: <InlineMath math="V(r) \sim \frac{e^{-r/r_0}}{r}" />. Beyond <InlineMath math="2\text{ fm}" />, it drops to zero far more rapidly than any power law.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: Overlooking the Repulsive Core</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              If the nuclear force were attractive at all distances, the nucleons would pull each other into an infinitely compact point. The strong interaction has an essential <strong>repulsive hard core</strong> at <InlineMath math="r < 0.5–0.7\text{ fm}" /> that prevents nuclear collapse.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Module Summary */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 04 Synthesis: The Strong Force Balance</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The nuclear force is the ultimate mediator of atomic existence—charge-independent, saturated, short-ranged, and armed with a repulsive core. When an unstable nuclide finds itself outside the Segrè stability valley, it spontaneously disintegrates to shed energy. How does this spontaneous transmutation happen, what particles are emitted, and what mathematical law governs radioactive decay? In Module 05, we master Radioactivity, Half-Life, and Nuclear Decay Kinematics.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Radioactivity &amp; Nuclear Decay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default NuclearStabilityDetailedRead;
