import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { EnergyBandLab } from './EnergyBandLab';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Info,
  Scale
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const EnergyBandDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-amber-500/20 px-3 py-1 font-mono text-xs font-bold text-amber-400 uppercase tracking-widest">
            Module 01 • Solid State Foundations
          </span>
          <span className="text-xs text-slate-400">• Energy Bands, Band Gaps &amp; Electrical Classification</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Classification of Conductors, Insulators and Semiconductors
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Why does a copper wire conduct electric current effortlessly while a diamond crystal blocks current completely? Discover how the Pauli exclusion principle splits atomic energy levels into continuous energy bands in crystalline solids, master the concept of the forbidden energy gap (<InlineMath math="E_g" />), and understand the opposite temperature dependencies of metals and semiconductors.
        </p>
      </header>

      {/* SECTION 01: Physical Intuition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Physical Intuition: The Spectrum of Electrical Conductivity
          </h2>
        </div>
        <p className="text-slate-300">
          In daily life, we rely on materials with wildly different abilities to transport electric charge. A copper wire transports charge with minimal dissipation; a plastic or rubber coating prevents deadly electric shocks; and a silicon microchip inside a smartphone switches billions of times per second.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <span className="font-bold text-amber-400 font-sans uppercase tracking-wider block">
            The Enormous Span of Resistivity in Nature:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-[11px] pt-1">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-orange-400 font-bold block font-sans">Conductors (Metals)</span>
              <span className="text-white font-extrabold text-sm block mt-1">10⁻⁸ to 10⁻⁶ Ω·m</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">Copper, Silver, Aluminium</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-sky-400 font-bold block font-sans">Semiconductors</span>
              <span className="text-white font-extrabold text-sm block mt-1">10⁻⁵ to 10⁴ Ω·m</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">Silicon, Germanium, GaAs</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-rose-400 font-bold block font-sans">Insulators</span>
              <span className="text-white font-extrabold text-sm block mt-1">10¹¹ to 10¹⁹ Ω·m</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">Glass, Diamond, Rubber</span>
            </div>
          </div>
          <p className="text-slate-400 font-sans text-xs pt-1">
            The resistivity of solid materials spans an extraordinary range of over <strong>24 orders of magnitude</strong>—the widest range for any physical property in the physical sciences!
          </p>
        </div>
      </section>

      {/* SECTION 02: Energy-Band Theory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Energy-Band Theory in Crystalline Solids
          </h2>
        </div>
        <p className="text-slate-300">
          In an isolated atom (such as a solitary gaseous silicon atom), electrons occupy discrete, sharply defined quantum energy levels governed by quantum numbers (<InlineMath math="1s, 2s, 2p, 3s, 3p" />). However, when <InlineMath math="N" /> atoms assemble to form a solid crystal:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider font-sans">
            <Layers className="w-4 h-4" />
            <span>Pauli Splitting and Formation of Continuous Allowed Bands</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            As atoms approach to lattice spacing (<InlineMath math="\sim 2–3\text{ \AA}" />), their outer valence electron wavefunctions overlap strongly. By the <strong>Pauli Exclusion Principle</strong>, no two electrons in the entire macroscopic crystal can occupy the exact same quantum state. Consequently, each discrete atomic energy level splits into <InlineMath math="N" /> closely spaced sub-levels.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Because a cubic centimetre of crystal contains <InlineMath math="N \sim 10^{22}" /> atoms, these <InlineMath math="10^{22}" /> split levels are spaced barely <InlineMath math="\sim 10^{-22}\text{ eV}" /> apart—forming an effectively <strong>continuous band of allowed electron energies</strong>!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-[11px]">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-indigo-400 font-bold block font-sans">1. The Valence Band (VB):</span>
              <p className="text-slate-300 font-sans text-xs">
                The highest occupied energy band formed by valence electrons involved in covalent chemical bonds. At <InlineMath math="T = 0\text{ K}" />, it is completely filled.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-sky-400 font-bold block font-sans">2. The Conduction Band (CB):</span>
              <p className="text-slate-300 font-sans text-xs">
                The lowest unoccupied or partially filled energy band lying above the valence band. Electrons excited into this band are free to drift under an electric field.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: The Forbidden Energy Gap */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Forbidden Energy Gap (<InlineMath math="E_g" />)
          </h2>
        </div>
        <p className="text-slate-300">
          The energy separation between the top of the valence band (<InlineMath math="E_V" />) and the bottom of the conduction band (<InlineMath math="E_C" />) contains no allowed quantum energy states:
        </p>

        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-5 space-y-3 font-mono text-xs">
          <div className="text-center font-bold text-amber-300 text-base">
            <BlockMath math="E_g = E_C - E_V" />
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">
            No electron in the crystal can possess an energy lying strictly within this forbidden gap. For an electron in the valence band to participate in electric conduction, it must absorb external energy (thermal, optical, or electrical) at least equal to <InlineMath math="E_g" /> to jump across into the conduction band.
          </p>
        </div>
      </section>

      {/* SECTION 04: Band Structures of Metals, Insulators, and Semiconductors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Band Structure Comparisons Across Material Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Metals */}
          <div className="rounded-xl border border-orange-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-orange-400 font-bold uppercase tracking-wider font-sans">
              1. Conductors (Metals)
            </span>
            <div className="rounded bg-slate-950 p-2 font-mono text-[11px] text-orange-300 border border-slate-800 text-center">
              <InlineMath math="E_g = 0\text{ eV}" /> (Overlapping Bands)
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              The conduction band and valence band either overlap, or the valence band is only partially filled. There is no forbidden gap. Even at absolute zero (<InlineMath math="0\text{ K}" />), an infinitesimal electric field accelerates millions of electrons into adjacent empty states, yielding high conductivity.
            </p>
          </div>

          {/* Insulators */}
          <div className="rounded-xl border border-rose-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-rose-400 font-bold uppercase tracking-wider font-sans">
              2. Insulators
            </span>
            <div className="rounded bg-slate-950 p-2 font-mono text-[11px] text-rose-300 border border-slate-800 text-center">
              <InlineMath math="E_g > 3\text{ eV}" /> (e.g. Diamond = 5.4 eV)
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              The valence band is completely full and the conduction band is completely empty, separated by a huge forbidden gap. Because thermal energy at room temperature (<InlineMath math="k_B T \approx 0.026\text{ eV}" />) is negligible compared to <InlineMath math="5.4\text{ eV}" />, virtually zero electrons can jump into the conduction band.
            </p>
          </div>

          {/* Semiconductors */}
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider font-sans">
              3. Semiconductors
            </span>
            <div className="rounded bg-slate-950 p-2 font-mono text-[11px] text-sky-300 border border-slate-800 text-center">
              <InlineMath math="E_g \lesssim 3\text{ eV}" /> (Si = 1.12 eV, Ge = 0.66 eV)
            </div>
            <p className="text-slate-300 leading-relaxed font-sans">
              The forbidden gap is small enough (<InlineMath math="\sim 1\text{ eV}" />) that at room temperature (<InlineMath math="300\text{ K}" />), thermal vibrations can excite a moderate number of valence electrons across the gap into the conduction band, leaving behind mobile vacancies called <strong>holes</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05: Temperature Dependence */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Temperature Dependence: Opposite Sign Coefficients
          </h2>
        </div>
        <p className="text-slate-300">
          One of the clearest experimental signatures distinguishing a metal from an intrinsic semiconductor is how their electrical resistivity changes as temperature increases:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-orange-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-orange-400 font-bold uppercase tracking-wider font-sans">
              Metals: Positive Temperature Coefficient (α &gt; 0)
            </span>
            <p className="text-slate-300 font-sans leading-relaxed">
              In metals, the carrier concentration <InlineMath math="n" /> is already fixed and huge (<InlineMath math="\sim 10^{28}\text{ m}^{-3}" />) and cannot increase. As temperature rises, thermal amplitude of lattice ion vibrations increases, causing more frequent collisions that reduce relaxation time <InlineMath math="\tau" /> and mobility <InlineMath math="\mu" />:
            </p>
            <BlockMath math="\rho(T) = \rho_0 [1 + \alpha(T - T_0)], \quad \alpha > 0" />
            <p className="text-slate-400 font-sans text-[11px]">
              Heating a metal increases its resistance.
            </p>
          </div>

          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider font-sans">
              Semiconductors: Negative Temperature Coefficient (α &lt; 0)
            </span>
            <p className="text-slate-300 font-sans leading-relaxed">
              In semiconductors, carrier density <InlineMath math="n_i" /> rises <strong>exponentially</strong> with temperature:
            </p>
            <BlockMath math="n_i(T) \propto T^{3/2} \exp\left(-\frac{E_g}{2 k_B T}\right)" />
            <p className="text-slate-300 font-sans leading-relaxed">
              This exponential multiplication of free charge carriers overwhelmingly outstrips the minor decrease in mobility, causing total conductivity <InlineMath math="\sigma = q n_i(\mu_n + \mu_p)" /> to skyrocket and resistivity to plummet!
            </p>
            <p className="text-emerald-400 font-sans text-[11px] font-bold">
              At T = 0 K, an intrinsic semiconductor has zero free electrons and acts as a perfect insulator.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Energy Band &amp; Conductivity Explorer
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Select metals, semiconductors, or insulators and adjust lattice temperature to visualize electron promotion across the forbidden energy gap.
        </p>

        {/* Mount Simulation 28.01 */}
        <EnergyBandLab />
      </section>

      {/* SECTION 07: Fully Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Fully Solved Instructional Teaching Examples (IISER Standards)
          </h2>
        </div>

        {/* Example 1.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.1 • Converting Semiconductor Band Gaps into Joules
            </span>
            <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              Unit Standards
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> The energy band gaps of Silicon and Germanium at room temperature (300 K) are <InlineMath math="1.12\text{ eV}" /> and <InlineMath math="0.66\text{ eV}" />, respectively. Express both band gap energies in SI Joules, and determine the thermal excitation energy ratio <InlineMath math="E_g / (k_B T)" /> for both materials at 300 K. Take Boltzmann constant <InlineMath math="k_B = 1.3806 \times 10^{-23}\text{ J/K} = 8.6173 \times 10^{-5}\text{ eV/K}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-amber-400 font-bold">1. Conversion to SI Joules (<InlineMath math="1\text{ eV} = 1.6022 \times 10^{-19}\text{ J}" />):</p>
              <BlockMath math="E_g(\text{Si}) = 1.12 \times (1.6022 \times 10^{-19}\text{ J}) \approx 1.794 \times 10^{-19}\text{ J}" />
              <BlockMath math="E_g(\text{Ge}) = 0.66 \times (1.6022 \times 10^{-19}\text{ J}) \approx 1.057 \times 10^{-19}\text{ J}" />

              <p className="text-amber-400 font-bold pt-2">2. Thermal Energy at T = 300 K:</p>
              <BlockMath math="k_B T = (8.6173 \times 10^{-5}\text{ eV/K}) \times (300\text{ K}) \approx 0.02585\text{ eV} \approx 25.85\text{ meV}" />

              <p className="text-amber-400 font-bold pt-2">3. Energy Ratio <InlineMath math="E_g / (k_B T)" />:</p>
              <BlockMath math="\frac{E_g(\text{Si})}{k_B T} = \frac{1.12\text{ eV}}{0.02585\text{ eV}} \approx 43.3" />
              <BlockMath math="\frac{E_g(\text{Ge})}{k_B T} = \frac{0.66\text{ eV}}{0.02585\text{ eV}} \approx 25.5" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="E_g(\text{Si}) = 1.79 \times 10^{-19}\text{ J}" /> (<InlineMath math="43.3 \, k_B T" />) | <InlineMath math="E_g(\text{Ge}) = 1.06 \times 10^{-19}\text{ J}" /> (<InlineMath math="25.5 \, k_B T" />).
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Physical Interpretation:</strong> Because <InlineMath math="E_g(\text{Ge})" /> is significantly closer to thermal energy than <InlineMath math="E_g(\text{Si})" />, pure Germanium generates orders of magnitude more intrinsic electron-hole pairs at room temperature, making its intrinsic conductivity higher but its thermal leakage current larger in diodes.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.2 • Optical Absorption Threshold Wavelength
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Photodiode Physics
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> What is the maximum wavelength of electromagnetic radiation capable of creating electron-hole pairs in: (a) a Silicon photodiode (<InlineMath math="E_g = 1.12\text{ eV}" />), and (b) a Gallium Arsenide (GaAs) photodiode (<InlineMath math="E_g = 1.42\text{ eV}" />)? In which regions of the electromagnetic spectrum do these threshold wavelengths lie?
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-amber-400 font-bold">1. Photon Threshold Condition:</p>
              <BlockMath math="E_{\text{photon}} = \frac{hc}{\lambda} \ge E_g \implies \lambda \le \lambda_{\max} = \frac{hc}{E_g}" />
              <BlockMath math="hc \approx 1239.84\text{ eV}\cdot\text{nm}" />

              <p className="text-amber-400 font-bold pt-2">2. Calculation for Silicon:</p>
              <BlockMath math="\lambda_{\max}(\text{Si}) = \frac{1239.84\text{ eV}\cdot\text{nm}}{1.12\text{ eV}} \approx 1107\text{ nm} = 1.107 \, \mu\text{m} \quad (\text{Near-Infrared Region})" />

              <p className="text-amber-400 font-bold pt-2">3. Calculation for Gallium Arsenide:</p>
              <BlockMath math="\lambda_{\max}(\text{GaAs}) = \frac{1239.84\text{ eV}\cdot\text{nm}}{1.42\text{ eV}} \approx 873\text{ nm} = 0.873 \, \mu\text{m} \quad (\text{Near-Infrared Region})" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="\lambda_{\max}(\text{Si}) = 1107\text{ nm}" /> | <InlineMath math="\lambda_{\max}(\text{GaAs}) = 873\text{ nm}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Optoelectronic Insight:</strong> Both materials absorb visible light (<InlineMath math="400–700\text{ nm}" />) completely because visible photons have energies (<InlineMath math="1.77–3.1\text{ eV}" />) well above <InlineMath math="E_g" />, making them ideal solar cell and light-sensor materials.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-wider">
              Teaching Example 1.3 • Intrinsic Carrier Ratio from Band Gap Difference
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Exponential Scaling
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Using the Boltzmann approximation <InlineMath math="n_i \propto \exp\left(-\frac{E_g}{2 k_B T}\right)" />, estimate the theoretical ratio of the intrinsic carrier concentration of Germanium (<InlineMath math="E_g = 0.66\text{ eV}" />) to that of Silicon (<InlineMath math="E_g = 1.12\text{ eV}" />) at <InlineMath math="T = 300\text{ K}" /> (assuming equal density of states prefactors).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-amber-400 font-bold">1. Formulate Ratio of Exponential Factors:</p>
              <BlockMath math="\frac{n_i(\text{Ge})}{n_i(\text{Si})} \approx \exp\left(-\frac{E_g(\text{Ge}) - E_g(\text{Si})}{2 k_B T}\right) = \exp\left(\frac{E_g(\text{Si}) - E_g(\text{Ge})}{2 k_B T}\right)" />

              <p className="text-amber-400 font-bold pt-2">2. Substitute Energy Values (<InlineMath math="k_B T = 0.02585\text{ eV}" />):</p>
              <BlockMath math="\Delta E_g = 1.12\text{ eV} - 0.66\text{ eV} = 0.46\text{ eV}" />
              <BlockMath math="\frac{\Delta E_g}{2 k_B T} = \frac{0.46\text{ eV}}{2 \times 0.02585\text{ eV}} = \frac{0.46}{0.0517} \approx 8.897" />

              <p className="text-amber-400 font-bold pt-2">3. Evaluate Exponential:</p>
              <BlockMath math="\exp(8.897) \approx 7310" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                <InlineMath math="n_i(\text{Ge}) / n_i(\text{Si}) \sim 10^3–10^4" /> (agrees with experimental values: <InlineMath math="2.4 \times 10^{13}\text{ cm}^{-3}" /> vs <InlineMath math="1.5 \times 10^{10}\text{ cm}^{-3}" />, a factor of ~1600).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: Common Conceptual Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-xs font-bold font-mono text-amber-400">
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
              <span>Trap 1: The Absolute Zero Fallacy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students often think semiconductors conduct at any temperature. At <InlineMath math="T = 0\text{ K}" /> (absolute zero), thermal excitation is zero; the valence band is completely full and the conduction band is completely empty. Therefore, <strong>at 0 K, an intrinsic semiconductor is a perfect electrical insulator</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: Assuming Negative Temperature Coefficient is Universal</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              While intrinsic semiconductors have a negative temperature coefficient of resistance (<InlineMath math="\alpha < 0" />), heavily doped (degenerate) semiconductors can exhibit metallic behavior with a positive temperature coefficient at high temperatures because all dopants are already ionized and lattice phonon scattering begins to dominate.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Module Summary */}
      <footer className="rounded-2xl border border-amber-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 01 Synthesis: The Band Gap Foundation</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The existence and magnitude of the forbidden energy gap <InlineMath math="E_g" /> fundamentally partitions all solids into conductors (<InlineMath math="E_g = 0" />), insulators (<InlineMath math="E_g > 3\text{ eV}" />), and semiconductors (<InlineMath math="E_g \sim 1\text{ eV}" />). Now, what exactly happens inside a completely pure semiconductor crystal as thermal vibrations break covalent bonds? In Module 02, we investigate Intrinsic Semiconductors, the dual mechanism of electrons and positive holes, and the universal mass-action law.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Intrinsic Semiconductors &amp; Electron–Hole Pairs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default EnergyBandDetailedRead;
