import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { BindingEnergyLab } from './BindingEnergyLab';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Flame,
  Split,
  Scale
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const BindingEnergyDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 03 • Energetics &amp; Mass-Energy
          </span>
          <span className="text-xs text-slate-400">• Mass Defect &amp; The Curve of Binding Energy</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Mass–Energy Equivalence and Nuclear Binding Energy
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          Why is a bound nucleus always lighter than the sum of its separate free protons and neutrons? Explore Einstein&apos;s <InlineMath math="E = mc^2" />, master atomic mass defect computations, decode the landmark Binding Energy per Nucleon (<InlineMath math="B/A" />) curve, and understand the deep energetic origins of both thermonuclear fusion and nuclear fission.
        </p>
      </header>

      {/* SECTION 01: Einstein's Mass-Energy Equivalence */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Einstein&apos;s Mass–Energy Equivalence Principle (<InlineMath math="E = mc^2" />)
          </h2>
        </div>
        <p className="text-slate-300">
          In his 1905 Special Theory of Relativity, Albert Einstein established that mass and energy are not independent conserved quantities, but rather two interchangeable manifestations of the same physical entity:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <div className="text-center font-bold text-sky-400 text-base">
            <BlockMath math="E_0 = m \cdot c^2 \quad \text{and} \quad \Delta E = \Delta m \cdot c^2" />
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">
            In everyday macroscopic physics and chemical reactions, the energy changes involved are so small (a few electronvolts per molecule, <InlineMath math="\sim 10^{-19}\text{ J}" />) that the corresponding mass changes (<InlineMath math="\Delta m = \Delta E / c^2 \sim 10^{-36}\text{ kg}" />) are completely unmeasurable. In nuclear physics, however, interactions involve millions of electronvolts (<InlineMath math="\text{MeV}" />), making the change in rest mass <InlineMath math="\Delta m" /> directly detectable and central to all calculations.
          </p>
        </div>
      </section>

      {/* SECTION 02: Nuclear Mass Defect */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Nuclear Mass Defect (<InlineMath math="\Delta m" />)
          </h2>
        </div>
        <p className="text-slate-300">
          Precision mass spectrometry reveals an astounding experimental fact: <strong>the rest mass of any stable bound nucleus <InlineMath math="M_{\text{nucleus}}" /> is strictly less than the combined mass of its individual constituent protons and neutrons</strong>.
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-4 text-xs font-mono">
          <div>
            <span className="text-sky-400 font-bold block mb-1">Theoretical Free Constituent Mass:</span>
            <BlockMath math="M_{\text{free}} = Z \cdot m_p + N \cdot m_n = Z \cdot m_p + (A - Z) \cdot m_n" />
          </div>

          <div>
            <span className="text-amber-400 font-bold block mb-1">Definition of Mass Defect (<InlineMath math="\Delta m" />):</span>
            <BlockMath math="\Delta m = \left[Z \cdot m_p + (A - Z) \cdot m_n\right] - M_{\text{nucleus}}\left({}^A_Z X\right)" />
            <p className="text-slate-400 font-sans text-[11px] mt-1">
              For any stable bound nucleus, <InlineMath math="\Delta m > 0" /> strictly.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Practical Calculation with Neutral Atomic Masses */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Computing Mass Defect Using Tabulated Neutral Atomic Masses
          </h2>
        </div>
        <p className="text-slate-300">
          In exam problems and standard tables, masses are given for neutral atoms rather than bare nuclei. If we add <InlineMath math="Z" /> electron masses to both the constituent protons and the bare nucleus:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5 space-y-3 text-xs font-mono">
          <div className="text-slate-300">
            <BlockMath math="\Delta m = \left[Z \cdot (m_p + m_e) + (A - Z) \cdot m_n\right] - \left[M_{\text{nucleus}} + Z \cdot m_e\right]" />
            <p className="text-slate-400 font-sans text-xs">
              Notice that <InlineMath math="m_p + m_e = m\left({}^1_1\text{H}\right)" /> (mass of neutral hydrogen atom), and <InlineMath math="M_{\text{nucleus}} + Z \cdot m_e \approx M_{\text{atom}}\left({}^A_Z X\right)" />.
            </p>
            <div className="p-3 bg-emerald-950/30 rounded-lg border border-emerald-500/30 text-emerald-300 font-bold text-center mt-2">
              <BlockMath math="\Delta m = \left[Z \cdot m\left({}^1_1\text{H}\right) + (A - Z) \cdot m_n\right] - M_{\text{atom}}\left({}^A_Z X\right)" />
            </div>
          </div>
          <p className="text-slate-400 font-sans text-[11px]">
            The <InlineMath math="Z" /> electron masses cancel out completely! Therefore, you can substitute neutral atomic masses directly into mass defect problems without manually subtracting electron masses.
          </p>
        </div>
      </section>

      {/* SECTION 04: Total Binding Energy and 931.5 MeV Factor */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Total Nuclear Binding Energy (<InlineMath math="E_b" />)
          </h2>
        </div>
        <p className="text-slate-300">
          When <InlineMath math="Z" /> free protons and <InlineMath math="N" /> free neutrons coalesce to form a nucleus, an amount of energy equal to <InlineMath math="\Delta m \cdot c^2" /> is liberated (usually as high-energy gamma photons). Conversely, to disassemble the nucleus completely into its separate non-interacting nucleons, this exact amount of external energy must be supplied:
        </p>

        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-5 space-y-3 font-mono text-xs">
          <div className="text-center font-bold text-amber-300 text-base">
            <BlockMath math="E_b = \Delta m \cdot c^2 = \Delta m(\text{in u}) \times 931.5\text{ MeV}" />
          </div>
          <p className="text-slate-300 font-sans text-xs">
            Total binding energy measures the aggregate cohesion of the entire nucleus, growing from <InlineMath math="2.22\text{ MeV}" /> for Deuterium up to <InlineMath math="\approx 1800\text{ MeV}" /> for Uranium-238.
          </p>
        </div>
      </section>

      {/* SECTION 05: Binding Energy per Nucleon (B/A) and Stability */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Binding Energy per Nucleon (<InlineMath math="B/A" />): The True Measure of Stability
          </h2>
        </div>
        <p className="text-slate-300">
          Does a Uranium nucleus (<InlineMath math="E_b \approx 1800\text{ MeV}" />) possess higher intrinsic nuclear stability than an Iron nucleus (<InlineMath math="E_b \approx 492\text{ MeV}" />)? <strong>No!</strong> Total binding energy scales simply because Uranium has more nucleons. The true measure of intrinsic stability is the average energy required to remove a single nucleon:
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-3 font-mono text-xs text-center">
          <BlockMath math="E_{bn} = \frac{E_b}{A} = \frac{\Delta m \cdot c^2}{A}" />
          <p className="text-slate-300 font-sans text-xs">
            A higher value of <InlineMath math="B/A" /> indicates a deeper potential well and greater intrinsic nuclear stability against spontaneous transmutation.
          </p>
        </div>
      </section>

      {/* SECTION 06: Anatomy of the B/A Curve */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Detailed Anatomy of the <InlineMath math="B/A" /> Curve (Five Key Features)
          </h2>
        </div>
        <p className="text-slate-300">
          The curve of <InlineMath math="B/A" /> plotted against mass number <InlineMath math="A" /> is one of the most celebrated graphs in modern physics:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider">1. The Steep Light-Nuclide Rise &amp; Spikes</span>
            <p className="text-slate-300 leading-relaxed">
              For <InlineMath math="A < 30" />, <InlineMath math="B/A" /> rises rapidly from <InlineMath math="1.11\text{ MeV}" /> (<InlineMath math="{}^2\text{H}" />). Superimposed on this rise are sharp local maxima for &quot;alpha-particle&quot; nuclei (<InlineMath math="A = 4k" />, <InlineMath math="N=Z" />): <InlineMath math="{}^4_2\text{He}" /> (<InlineMath math="7.07\text{ MeV}" />), <InlineMath math="{}^{12}_6\text{C}" /> (<InlineMath math="7.68\text{ MeV}" />), and <InlineMath math="{}^{16}_8\text{O}" /> (<InlineMath math="7.98\text{ MeV}" />), reflecting closed nuclear shell configurations.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-emerald-400 font-bold uppercase tracking-wider">2. The Broad Central Plateau (~8.5 MeV)</span>
            <p className="text-slate-300 leading-relaxed">
              Between <InlineMath math="A = 30" /> and <InlineMath math="A = 170" />, <InlineMath math="B/A" /> is remarkably flat, hovering around <InlineMath math="\sim 8.5\text{ MeV/nucleon}" />. This constancy proves the <strong>saturation property</strong> of nuclear forces: each nucleon only interacts with its immediate nearest neighbors.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider">3. The Iron–Nickel Peak (~8.79 MeV)</span>
            <p className="text-slate-300 leading-relaxed">
              The curve reaches its absolute cosmic peak at <InlineMath math="A \approx 56–62" />: Iron-56 (<InlineMath math="8.790\text{ MeV/nucleon}" />) and Nickel-62 (<InlineMath math="8.795\text{ MeV/nucleon}" />). These represent the most tightly bound, stable nuclei in existence—the ultimate ash of stellar nucleosynthesis.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-slate-900/60 p-4 space-y-2">
            <span className="text-rose-400 font-bold uppercase tracking-wider">4. The Heavy-Nuclide Decline (~7.6 MeV)</span>
            <p className="text-slate-300 leading-relaxed">
              Beyond <InlineMath math="A = 170" />, <InlineMath math="B/A" /> gradually declines, falling to <InlineMath math="\approx 7.6\text{ MeV}" /> for Uranium-238. This decline occurs because Coulomb repulsion between protons is long-range (<InlineMath math="\propto 1/r" />), growing quadratically as <InlineMath math="\sim Z^2" />, gradually overpowering the saturated short-range strong attraction.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 07: Energetics of Fusion vs Fission */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            07
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Energetics of Nuclear Fusion and Fission
          </h2>
        </div>
        <p className="text-slate-300">
          The shape of the <InlineMath math="B/A" /> curve explains the two primary mechanisms of releasing nuclear energy:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold uppercase tracking-wider font-sans">
              <Flame className="w-4 h-4" />
              <span>Nuclear Fusion (Left of Peak)</span>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              When two very light nuclei (<InlineMath math="A \le 10" />, e.g. <InlineMath math="{}^2\text{H} + {}^3\text{H}" />) fuse to form a heavier nucleus (<InlineMath math="{}^4\text{He}" />), <InlineMath math="B/A" /> jumps from <InlineMath math="\sim 1.1–2.8\text{ MeV}" /> to <InlineMath math="7.07\text{ MeV}" />. The nucleons become far more tightly bound, releasing enormous energy per nucleon (<InlineMath math="\sim 3.5\text{ MeV/nucleon}" />).
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold uppercase tracking-wider font-sans">
              <Split className="w-4 h-4" />
              <span>Nuclear Fission (Right of Peak)</span>
            </div>
            <p className="text-slate-300 font-sans leading-relaxed">
              When a heavy nucleus (<InlineMath math="A \sim 240" />, <InlineMath math="B/A \sim 7.6\text{ MeV}" />) splits into two intermediate fragments (<InlineMath math="A \sim 120" />, <InlineMath math="B/A \sim 8.5\text{ MeV}" />), each nucleon gains <InlineMath math="\Delta(B/A) \approx 0.9\text{ MeV}" />. Total energy released:
            </p>
            <BlockMath math="Q = 235 \times (8.5 - 7.6)\text{ MeV} \approx 200\text{ MeV}" />
          </div>
        </div>
      </section>

      {/* SECTION 08: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            08
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Mass Defect &amp; Binding Energy Explorer
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Click along the <InlineMath math="B/A" /> curve below to inspect exact mass defects, total binding energies, and compare the energetics of fusion and fission zones.
        </p>

        {/* Mount Simulation 27.03 */}
        <BindingEnergyLab />
      </section>

      {/* SECTION 09: Fully Solved Instructional Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            09
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Fully Solved Instructional Teaching Examples (IISER Rigor)
          </h2>
        </div>

        {/* Example 3.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.1 • Mass Defect and B/A of an Alpha Particle
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Helium Stability
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Calculate the mass defect, total binding energy (<InlineMath math="E_b" /> in <InlineMath math="\text{MeV}" />), and binding energy per nucleon (<InlineMath math="B/A" />) for a Helium nucleus (<InlineMath math="{}^4_2\text{He}" />). Given: atomic mass of <InlineMath math="{}^4_2\text{He} = 4.002603\text{ u}" />, atomic mass of <InlineMath math="{}^1_1\text{H} = 1.007825\text{ u}" />, and mass of neutron <InlineMath math="m_n = 1.008665\text{ u}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Calculate Sum of Constituent Particles:</p>
              <BlockMath math="Z = 2, \quad N = A - Z = 4 - 2 = 2" />
              <BlockMath math="2 \cdot m\left({}^1_1\text{H}\right) = 2 \times 1.007825\text{ u} = 2.015650\text{ u}" />
              <BlockMath math="2 \cdot m_n = 2 \times 1.008665\text{ u} = 2.017330\text{ u}" />
              <BlockMath math="M_{\text{free}} = 2.015650\text{ u} + 2.017330\text{ u} = 4.032980\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">2. Mass Defect:</p>
              <BlockMath math="\Delta m = M_{\text{free}} - M\left({}^4_2\text{He}\right) = 4.032980\text{ u} - 4.002603\text{ u} = 0.030377\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">3. Total Binding Energy and B/A:</p>
              <BlockMath math="E_b = \Delta m \times 931.5\text{ MeV} = 0.030377 \times 931.5\text{ MeV} \approx 28.296\text{ MeV}" />
              <BlockMath math="E_{bn} = \frac{E_b}{A} = \frac{28.296\text{ MeV}}{4} \approx 7.074\text{ MeV/nucleon}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Mass Defect: <InlineMath math="\Delta m = 0.03038\text{ u}" /> | Total <InlineMath math="E_b = 28.30\text{ MeV}" /> | <InlineMath math="B/A = 7.07\text{ MeV/nucleon}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Physical Significance:</strong> <InlineMath math="7.07\text{ MeV/nucleon}" /> is extraordinarily high for such a light nucleus, explaining why the alpha particle is emitted as a single tightly bound entity in alpha radioactive decay.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.2 • Fission Energy Yield from B/A Jump
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Thermodynamic Shift
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> A heavy nucleus with mass number <InlineMath math="A = 240" /> and binding energy per nucleon of <InlineMath math="7.6\text{ MeV}" /> undergoes symmetric fission into two equal fragments of <InlineMath math="A = 120" /> each. If the binding energy per nucleon of each daughter fragment is <InlineMath math="8.5\text{ MeV}" />, calculate the total kinetic energy liberated in this fission reaction in <InlineMath math="\text{MeV}" /> and in Joules.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Binding Energy of Parent Reactant:</p>
              <BlockMath math="E_{b,\text{initial}} = A_{\text{parent}} \times (B/A)_{\text{parent}} = 240 \times 7.6\text{ MeV} = 1824\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">2. Binding Energy of Daughter Products:</p>
              <BlockMath math="E_{b,\text{final}} = 2 \times \left[120 \times 8.5\text{ MeV}\right] = 240 \times 8.5\text{ MeV} = 2040\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">3. Energy Liberated (Q-Value):</p>
              <BlockMath math="Q = E_{b,\text{final}} - E_{b,\text{initial}} = 2040\text{ MeV} - 1824\text{ MeV} = 216\text{ MeV}" />
              <BlockMath math="Q = 216 \times 10^6 \times (1.602 \times 10^{-19}\text{ J}) = 3.46 \times 10^{-11}\text{ J}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Energy liberated <InlineMath math="Q = 216\text{ MeV} \approx 3.46 \times 10^{-11}\text{ J}" /> per fission event.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 3.3 • Q-Value of the Deuterium–Tritium (D-T) Fusion Reaction
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Tokamak Fusion
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> In a controlled thermonuclear fusion reactor, the D-T reaction proceeds as:
              <BlockMath math="{}^2_1\text{H} + {}^3_1\text{H} \longrightarrow {}^4_2\text{He} + {}^1_0\text{n} + Q" />
              Given atomic masses: <InlineMath math="m({}^2_1\text{H}) = 2.014102\text{ u}" />, <InlineMath math="m({}^3_1\text{H}) = 3.016049\text{ u}" />, <InlineMath math="m({}^4_2\text{He}) = 4.002603\text{ u}" />, and <InlineMath math="m_n = 1.008665\text{ u}" />. Determine the <InlineMath math="Q" />-value of this reaction in <InlineMath math="\text{MeV}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Sum of Reactant Masses:</p>
              <BlockMath math="M_{\text{initial}} = 2.014102\text{ u} + 3.016049\text{ u} = 5.030151\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">2. Sum of Product Masses:</p>
              <BlockMath math="M_{\text{final}} = 4.002603\text{ u} + 1.008665\text{ u} = 5.011268\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">3. Rest Mass Decrease and Q-Value:</p>
              <BlockMath math="\Delta m = M_{\text{initial}} - M_{\text{final}} = 5.030151\text{ u} - 5.011268\text{ u} = 0.018883\text{ u}" />
              <BlockMath math="Q = 0.018883 \times 931.5\text{ MeV} \approx 17.5895\text{ MeV} \approx 17.59\text{ MeV}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Fusion energy release: <InlineMath math="Q \approx 17.59\text{ MeV}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Energy Partitioning:</strong> By two-body momentum conservation, the neutron (<InlineMath math="m \approx 1" />) carries away <InlineMath math="4/5 \times 17.6 \approx 14.1\text{ MeV}" /> as kinetic energy, while the alpha particle (<InlineMath math="m \approx 4" />) carries <InlineMath math="1/5 \times 17.6 \approx 3.5\text{ MeV}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Common Conceptual Pitfalls */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            10
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Common Conceptual Pitfalls &amp; Exam Traps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 1: Confusing Total Binding Energy with Stability</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students see <InlineMath math="E_b({}^{238}\text{U}) \approx 1800\text{ MeV}" /> and <InlineMath math="E_b({}^{56}\text{Fe}) \approx 492\text{ MeV}" /> and assume Uranium is more stable. That is wrong! Nuclear stability is determined solely by <strong>binding energy per nucleon</strong> (<InlineMath math="B/A" />). Iron has <InlineMath math="B/A \approx 8.79\text{ MeV}" /> while Uranium has only <InlineMath math="7.57\text{ MeV}" />, so Iron is far more stable.
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: Believing Mass is Destroyed</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mass defect does NOT mean matter ceased to exist. When nucleons bind, their negative electrostatic and nuclear potential energy lowers the total relativistic rest energy of the system. The &quot;missing mass&quot; was simply radiated away as kinetic energy or photons.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 11: Module Summary */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 03 Synthesis: The Nuclear Binding Ledger</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Mass defect <InlineMath math="\Delta m" /> is the exact physical measure of nuclear binding energy through <InlineMath math="E_b = \Delta m \cdot c^2" />. The <InlineMath math="B/A" /> curve demonstrates that light nuclei can fuse and heavy nuclei can fission to release millions of electronvolts. But what mysterious force holds these positively charged protons together in the first place against catastrophic Coulomb repulsion? In Module 04, we dissect the Nuclear Strong Force and chart the Valley of Stability.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Nuclear Force &amp; The Valley of Stability</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default BindingEnergyDetailedRead;
