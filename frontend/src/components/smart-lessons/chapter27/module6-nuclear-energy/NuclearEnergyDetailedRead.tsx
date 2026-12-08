import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { FissionFusionLab } from './FissionFusionLab';
import {
  Sparkles,
  Flame,
  Split,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ShieldAlert,
  Layers,
  Award
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const NuclearEnergyDetailedRead: React.FC<ModuleProps> = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 06 • Nuclear Power &amp; Stellar Energy
          </span>
          <span className="text-xs text-slate-400">• Fission Reactors, Fusion &amp; Stellar Nucleosynthesis</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Nuclear Energy: Fission, Fusion and Applications
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          How do atomic nuclei power commercial electrical grids and fuel the core of the Sun? Master the Bohr–Wheeler liquid-drop model of fission, nuclear chain reactions and multiplication factor <InlineMath math="k" />, nuclear reactor engineering components (fuel, moderator, control rods, coolant), and the cosmic thermodynamics of hydrogen fusion.
        </p>
      </header>

      {/* SECTION 01: The Vast Scale of Nuclear Energy */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Cosmic Scale of Nuclear Energy: Chemistry vs. Nuclear Physics
          </h2>
        </div>
        <p className="text-slate-300">
          In chemical combustion (e.g., burning coal or oil), valence electrons are rearranged between molecular orbitals, releasing approximately <InlineMath math="3–4\text{ eV}" /> per carbon atom. In nuclear fission, rearrangements of nucleons within the nucleus release approximately <InlineMath math="200\text{ MeV} = 200,000,000\text{ eV}" /> per event—a factor of <strong>over 50 million times more energetic</strong> per reaction!
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center text-[11px]">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px] font-sans">1 kg Coal Combustion</span>
              <span className="text-white font-bold text-xs">~3.3 × 10⁷ J</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">Chemical Bond Rearrangement</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-sky-400 block text-[10px] font-sans">1 kg ²³⁵U Fission</span>
              <span className="text-sky-300 font-bold text-xs">~8.2 × 10¹³ J</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">2.5 Million × Coal</span>
            </div>
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-amber-400 block text-[10px] font-sans">1 kg D–T Fusion</span>
              <span className="text-amber-300 font-bold text-xs">~3.4 × 10¹⁴ J</span>
              <span className="text-slate-500 block text-[10px] mt-1 font-sans">10 Million × Coal</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Nuclear Fission & Liquid Drop Model */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Fission and the Bohr–Wheeler Liquid Drop Mechanism
          </h2>
        </div>
        <p className="text-slate-300">
          In 1938, German radiochemists Otto Hahn and Fritz Strassmann discovered that bombarding Uranium with thermal neutrons produced Barium (<InlineMath math="Z = 56" />), an element in the middle of the Periodic Table. Lise Meitner and Otto Frisch provided the theoretical physical explanation, coining the term <strong>nuclear fission</strong>:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-3 font-mono text-xs">
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-center text-sky-300 text-sm">
            <BlockMath math="{}^{235}_{92}\text{U} + {}^1_0\text{n}_{\text{thermal}} \longrightarrow \left[{}^{236}_{92}\text{U}\right]^* \longrightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3 \, {}^1_0\text{n} + 200\text{ MeV}" />
          </div>
          <p className="text-slate-300 font-sans leading-relaxed text-xs">
            <strong>The Bohr–Wheeler Liquid Drop Analogy:</strong> A spherical heavy nucleus is balanced between the attractive nuclear surface tension (which favors spherical geometry) and repulsive Coulomb forces between its 92 protons. When a thermal neutron is absorbed, its excitation energy sets the liquid drop into violent oscillation, deforming it into an elongated dumbbell shape. If the elongation exceeds a critical saddle point, Coulomb repulsion overcomes surface tension, and the nucleus snaps into two highly energetic recoiling fragments!
          </p>
        </div>
      </section>

      {/* SECTION 03: Energy Breakdown in Fission */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Detailed Energy Partitioning in a Single <InlineMath math="{}^{235}\text{U}" /> Fission Event
          </h2>
        </div>
        <p className="text-slate-300">
          Where does the <InlineMath math="\sim 200\text{ MeV}" /> of released fission energy actually go?
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-sky-300 font-bold block font-sans">Prompt Kinetic Energy of Fission Fragments:</span>
            <span className="text-lg font-black text-white">~167 MeV (83.5%)</span>
            <p className="text-slate-400 font-sans text-[11px]">
              Massive Coulomb repulsion accelerates the two daughter fragments to high velocities, directly heating the surrounding reactor fuel rods.
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-amber-300 font-bold block font-sans">Prompt Neutrons &amp; Gamma Rays:</span>
            <span className="text-lg font-black text-white">~12 MeV (6.0%)</span>
            <p className="text-slate-400 font-sans text-[11px]">
              Kinetic energy of 2–3 ejected fast neutrons (~5 MeV) plus prompt gamma radiation (~7 MeV).
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-300 font-bold block font-sans">Delayed Beta &amp; Gamma Decay:</span>
            <span className="text-lg font-black text-white">~13 MeV (6.5%)</span>
            <p className="text-slate-400 font-sans text-[11px]">
              Fission fragments are neutron-rich and undergo radioactive beta-minus cascades, releasing decay heat.
            </p>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <span className="text-rose-300 font-bold block font-sans">Antineutrinos (Escaping Energy):</span>
            <span className="text-lg font-black text-white">~12 MeV (6.0%)</span>
            <p className="text-slate-400 font-sans text-[11px]">
              Carried away by antineutrinos (<InlineMath math="\bar{\nu}_e" />), which escape into space without depositing heat.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: Chain Reaction & Multiplication Factor k */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Chain Reactions &amp; Neutron Multiplication Factor (<InlineMath math="k" />)
          </h2>
        </div>
        <p className="text-slate-300">
          Because each fission event consumes 1 neutron but liberates an average of <InlineMath math="\approx 2.47" /> fast neutrons, these secondary neutrons can induce further fissions, creating a self-sustaining <strong>nuclear chain reaction</strong>.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-3 font-mono text-xs">
          <div className="text-center font-bold text-sky-300 text-sm">
            <BlockMath math="k = \frac{\text{Number of fissions in present generation}}{\text{Number of fissions in preceding generation}}" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[11px]">
            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-sky-400 font-bold block font-sans">k &lt; 1 (Subcritical)</span>
              <p className="text-slate-300 font-sans mt-1">
                More neutrons escape or are absorbed than induce fission. The chain reaction steadily dies out.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
              <span className="text-emerald-400 font-bold block font-sans">k = 1 (Critical)</span>
              <p className="text-emerald-200 font-sans mt-1">
                The fission rate and reactor power output remain perfectly constant. Standard commercial nuclear operating state.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/30">
              <span className="text-rose-400 font-bold block font-sans">k &gt; 1 (Supercritical)</span>
              <p className="text-rose-200 font-sans mt-1">
                Fission population grows exponentially (<InlineMath math="N_g \propto k^g" />), leading to power escalation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: Nuclear Reactor Engineering Components */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Anatomy of a Nuclear Fission Reactor Core (Five Essential Systems)
          </h2>
        </div>
        <p className="text-slate-300">
          A controlled nuclear power reactor coordinates five distinct physical systems:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider font-sans">1. Nuclear Fuel</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              Enriched Uranium pellets (<InlineMath math="3–5\% \, {}^{235}\text{U}" />, with the remainder non-fissile <InlineMath math="{}^{238}\text{U}" />) sealed in zirconium-alloy fuel pins.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-emerald-400 font-bold uppercase tracking-wider font-sans">2. Moderator (Thermalization)</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              Fission neutrons are born fast (<InlineMath math="E \approx 2\text{ MeV}" />). However, the fission cross-section <InlineMath math="\sigma_f" /> of <InlineMath math="{}^{235}\text{U}" /> is hundreds of times higher for <strong>thermal neutrons</strong> (<InlineMath math="E \approx 0.025\text{ eV}" />). Light water (<InlineMath math="\text{H}_2\text{O}" />), heavy water (<InlineMath math="\text{D}_2\text{O}" />), or graphite slow neutrons down via elastic head-on collisions with light nuclei.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider font-sans">3. Control Rods</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              Rods fabricated from Cadmium (<InlineMath math="\text{Cd}" />) or Boron (<InlineMath math="\text{B}" />), which have massive neutron capture cross-sections. Inserting rods absorbs neutrons (<InlineMath math="k < 1" />), while withdrawing them raises <InlineMath math="k" />.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-indigo-400 font-bold uppercase tracking-wider font-sans">4. Coolant &amp; Heat Exchanger</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              Pressurized water or liquid sodium circulating through the core extracts the thermal heat, boiling secondary water into high-pressure steam that drives electric turbine generators.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2 md:col-span-2">
            <span className="text-rose-400 font-bold uppercase tracking-wider font-sans">5. Radiation Shielding &amp; Delayed Neutrons</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              Thick lead and high-density concrete walls absorb intense gamma radiation and escaping neutrons. Furthermore, about <InlineMath math="0.65\%" /> of fission neutrons are emitted with a delay of several seconds to minutes (delayed neutrons from precursor beta decays), which slows reactor response time and allows mechanical control rods to safely regulate the core!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 06: Thermonuclear Fusion */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Thermonuclear Fusion &amp; Stellar Energy
          </h2>
        </div>
        <p className="text-slate-300">
          When two light nuclei coalesce, their combined mass is less than the initial masses, releasing energy. However, for two positively charged nuclei to fuse, they must overcome enormous electrostatic Coulomb repulsion:
        </p>

        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-5 space-y-4 text-xs font-mono">
          <div className="space-y-2 text-slate-300 font-sans">
            <p>
              To bring two deuterons within the range of strong attraction (<InlineMath math="r \sim 2\text{ fm}" />), their initial kinetic energy must overcome a Coulomb barrier of <InlineMath math="\approx 400\text{ keV}" />:
            </p>
            <BlockMath math="\frac{3}{2} k_B T \sim K_{\text{Coulomb}} \implies T \sim 10^8 - 10^9\text{ K}" />
            <p>
              Due to quantum mechanical tunneling, fusion can proceed at lower temperatures (<InlineMath math="T \sim 1.5 \times 10^7\text{ K}" /> in the Sun&apos;s core).
            </p>
          </div>

          {/* Stellar p-p chain */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
            <span className="text-amber-400 font-bold block font-sans text-xs">The Solar Proton–Proton (p–p) Fusion Cycle:</span>
            <BlockMath math="{}^1_1\text{H} + {}^1_1\text{H} \longrightarrow {}^2_1\text{H} + e^+ + \nu_e + 0.42\text{ MeV}" />
            <BlockMath math="{}^2_1\text{H} + {}^1_1\text{H} \longrightarrow {}^3_2\text{He} + \gamma + 5.49\text{ MeV}" />
            <BlockMath math="{}^3_2\text{He} + {}^3_2\text{He} \longrightarrow {}^4_2\text{He} + 2 \, {}^1_1\text{H} + 12.86\text{ MeV}" />
            <div className="p-2 rounded bg-amber-950/30 border border-amber-500/20 text-amber-200 font-bold text-center">
              Net Result: <InlineMath math="4 \, {}^1_1\text{H} \longrightarrow {}^4_2\text{He} + 2e^+ + 2\nu_e + 2\gamma + 26.7\text{ MeV}" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Fission Chain Reaction &amp; Fusion Benchmark
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Adjust the control rod insertion to maintain reactor criticality, or inspect the direct energetic comparison between fission and fusion fuel cycles.
        </p>

        {/* Mount Simulation 27.06 */}
        <FissionFusionLab />
      </section>

      {/* SECTION 08: Fully Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Fully Solved Instructional Teaching Examples (IISER Rigor)
          </h2>
        </div>

        {/* Example 6.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 6.1 • Fuel Consumption Rate of a 1000 MWe Nuclear Power Plant
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Reactor Engineering
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A commercial nuclear fission power station operates at a thermal efficiency of <InlineMath math="\eta = 33\%" /> and delivers a net electrical output of <InlineMath math="P_{\text{elec}} = 1000\text{ MW}" />. Assuming that each fission of a <InlineMath math="{}^{235}_{92}\text{U}" /> nucleus releases <InlineMath math="200\text{ MeV}" /> of thermal energy: (a) calculate the number of fissions required per second, and (b) calculate the mass of Uranium-235 consumed per day of continuous operation.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Calculate Required Thermal Power:</p>
              <BlockMath math="P_{\text{thermal}} = \frac{P_{\text{elec}}}{\eta} = \frac{1000\text{ MW}}{0.33} \approx 3030.3\text{ MW} = 3.0303 \times 10^9\text{ J/s}" />

              <p className="text-sky-400 font-bold pt-2">2. Energy Released per Fission Event in Joules:</p>
              <BlockMath math="E_{\text{fission}} = 200\text{ MeV} = 200 \times 10^6 \times (1.6022 \times 10^{-19}\text{ J}) = 3.2044 \times 10^{-11}\text{ J}" />

              <p className="text-sky-400 font-bold pt-2">3. Fissions per Second:</p>
              <BlockMath math="R_{\text{fission}} = \frac{P_{\text{thermal}}}{E_{\text{fission}}} = \frac{3.0303 \times 10^9\text{ J/s}}{3.2044 \times 10^{-11}\text{ J}} \approx 9.457 \times 10^{19}\text{ fissions/s}" />

              <p className="text-sky-400 font-bold pt-2">4. Mass Consumed per Day (86,400 seconds):</p>
              <BlockMath math="N_{\text{day}} = R_{\text{fission}} \times 86400\text{ s} \approx 8.171 \times 10^{24}\text{ nuclei/day}" />
              <BlockMath math="m_{\text{day}} = \frac{N_{\text{day}}}{N_A} \times M = \frac{8.171 \times 10^{24}}{6.022 \times 10^{23}\text{ mol}^{-1}} \times (235\text{ g/mol}) \approx 3188\text{ g} \approx 3.19\text{ kg/day}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Fission Rate = <InlineMath math="9.46 \times 10^{19}\text{ fissions/sec}" /> | Fuel Consumption = <InlineMath math="3.19\text{ kg of U-235 per day}" /> (to power a massive city that would otherwise burn over 8,000 tonnes of coal daily!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 6.2 • Energy Yield per Gram: Fission vs. D–T Fusion
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Comparative Energetics
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Calculate and compare the energy released per gram of consumed fuel for: (a) complete fission of <InlineMath math="1.0\text{ g}" /> of Uranium-235 (<InlineMath math="200\text{ MeV}" /> per event), and (b) complete fusion of <InlineMath math="1.0\text{ g}" /> of an equimolar Deuterium–Tritium mixture (<InlineMath math="17.6\text{ MeV}" /> per event).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Fission of 1 g of U-235:</p>
              <BlockMath math="N_{\text{U}} = \frac{1.0\text{ g}}{235\text{ g/mol}} \times 6.022 \times 10^{23} \approx 2.563 \times 10^{21}\text{ nuclei}" />
              <BlockMath math="E_{\text{fission}} = 2.563 \times 10^{21} \times 200\text{ MeV} \times (1.6022 \times 10^{-13}\text{ J/MeV}) \approx 8.21 \times 10^{10}\text{ J/g}" />

              <p className="text-sky-400 font-bold pt-2">2. Fusion of 1 g of D–T Mixture (Molar Mass = 2 + 3 = 5 g/mol of pairs):</p>
              <BlockMath math="N_{\text{pairs}} = \frac{1.0\text{ g}}{5.0\text{ g/mol}} \times 6.022 \times 10^{23} \approx 1.204 \times 10^{23}\text{ reaction pairs}" />
              <BlockMath math="E_{\text{fusion}} = 1.204 \times 10^{23} \times 17.6\text{ MeV} \times (1.6022 \times 10^{-13}\text{ J/MeV}) \approx 3.39 \times 10^{11}\text{ J/g}" />

              <p className="text-sky-400 font-bold pt-2">3. Ratio of Specific Energies:</p>
              <BlockMath math="\frac{E_{\text{fusion}}}{E_{\text{fission}}} = \frac{3.39 \times 10^{11}\text{ J/g}}{8.21 \times 10^{10}\text{ J/g}} \approx 4.13" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Fission Yield = <InlineMath math="8.21 \times 10^{10}\text{ J/g}" /> | Fusion Yield = <InlineMath math="3.39 \times 10^{11}\text{ J/g}" /> (<InlineMath math="4.13\times" /> greater energy density than fission!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 6.3 • Coulomb Barrier Height and Thermal Ignition Temperature
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Thermonuclear Barrier
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Two Deuterons (<InlineMath math="{}^2_1\text{H}" />) collide head-on. Assuming each deuteron has an effective nuclear radius of <InlineMath math="R = 1.5\text{ fm}" />, calculate: (a) the electrostatic potential barrier height when their surfaces touch at distance <InlineMath math="d = 2R = 3.0\text{ fm}" />, and (b) the classical thermal temperature <InlineMath math="T" /> required for a deuteron gas so that the average kinetic energy (<InlineMath math="3/2 k_B T" />) equals this barrier height. (<InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Coulomb Potential Energy at Contact Distance:</p>
              <BlockMath math="U_{\text{Coulomb}} = \frac{1}{4\pi\varepsilon_0}\frac{e^2}{d} = \frac{(8.988 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2)(1.602 \times 10^{-19}\text{ C})^2}{3.0 \times 10^{-15}\text{ m}}" />
              <BlockMath math="U_{\text{Coulomb}} = 7.69 \times 10^{-14}\text{ J} = \frac{7.69 \times 10^{-14}}{1.602 \times 10^{-16}\text{ J/keV}} \approx 480\text{ keV}" />

              <p className="text-sky-400 font-bold pt-2">2. Classical Thermal Ignition Temperature:</p>
              <BlockMath math="\frac{3}{2} k_B T = U_{\text{Coulomb}} \implies T = \frac{2 U_{\text{Coulomb}}}{3 k_B}" />
              <BlockMath math="T = \frac{2 \times (7.69 \times 10^{-14}\text{ J})}{3 \times (1.381 \times 10^{-23}\text{ J/K})} \approx 3.71 \times 10^9\text{ K}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Coulomb Barrier = <InlineMath math="480\text{ keV}" /> | Classical Temperature = <InlineMath math="3.7 \times 10^9\text{ K}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Quantum Tunneling Realism:</strong> Because wave mechanics allows quantum tunneling through the Coulomb barrier, practical D–T fusion can occur at <InlineMath math="\sim 10^8\text{ K}" /> (~10 keV), which is achieved in Tokamak magnetic confinement fusion reactors like ITER.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: Common Conceptual Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Common Conceptual Pitfalls &amp; Exam Traps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 1: Believing Commercial Reactors Can Explode Like Atomic Bombs</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Nuclear weapons require highly enriched uranium (<InlineMath math="> 90\% \, {}^{235}\text{U}" />) in a fast, prompt-critical supercritical assembly. Commercial power reactors use low-enriched fuel (<InlineMath math="3–5\%" />) and are physically incapable of undergoing a nuclear explosion.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: The Fast Neutron Capture Trap</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students often assume faster neutrons cause more fission. In fact, the cross-section for <InlineMath math="{}^{235}\text{U}" /> fission is highest for <strong>slow thermal neutrons</strong> (<InlineMath math="\sim 0.025\text{ eV}" />). Fast neutrons (<InlineMath math="2\text{ MeV}" />) are either captured non-fissile by <InlineMath math="{}^{238}\text{U}" /> or escape the core, which is why a moderator is indispensable!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Complete Chapter 27 Mastery Synthesis */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Award className="h-5 w-5 text-amber-400" />
          <span>Chapter 27 Mastery Synthesis: The Complete Physics of Nuclei</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          You have mastered the complete NCERT Class 12 &bull; Chapter 13 (Physics Chapter 27: Nuclei) syllabus for the IISER Aptitude Test. You understand how nucleons pack with universal density (<InlineMath math="2.3 \times 10^{17}\text{ kg/m}^3" />), how mass defect converts to binding energy (<InlineMath math="931.5\text{ MeV/u}" />), why the <InlineMath math="B/A" /> curve drives light fusion and heavy fission, how the strong force governs the Segrè stability valley, and how exponential radioactivity dictates nuclear kinetics. Use the Revision Notes, Formulas, and Practice tabs above to solidify your competitive mastery!
        </p>
      </footer>
    </article>
  );
};
export default NuclearEnergyDetailedRead;
