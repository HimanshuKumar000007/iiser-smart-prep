import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { NuclearCompositionLab } from './NuclearCompositionLab';
import {
  Sparkles,
  Atom,
  CheckCircle2,
  AlertTriangle,
  Scale,
  ArrowRight,
  Zap,
  Info,
  Layers,
  HelpCircle
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const NuclearCompositionDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 01 • The Architecture of the Nucleus
          </span>
          <span className="text-xs text-slate-400">• Discovery, Constituents &amp; Nuclidic Taxonomy</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Atomic Masses and Composition of the Nucleus
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          From James Chadwick&apos;s 1932 breakthrough discovery of the neutral neutron to the unified atomic mass standard (<InlineMath math="1\text{ u} \approx 931.5\text{ MeV}" />). Master isotopic abundances, mass spectrometry principles, nuclidic notation, and the precise physical accounting separating bare nuclear masses from neutral atomic tables.
        </p>
      </header>

      {/* SECTION 01: Nuclear Constitution & Discovery of the Neutron */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Constitution &amp; James Chadwick&apos;s Discovery of the Neutron (1932)
          </h2>
        </div>
        <p className="text-slate-300">
          Following Rutherford&apos;s 1911 discovery of the atomic nucleus and his 1919 identification of the proton as the hydrogen nucleus (<InlineMath math="q = +e, m_p \approx 1836 \, m_e" />), a glaring physical contradiction emerged in the structure of heavier elements:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400 text-xs uppercase tracking-wider">The Mass–Charge Discrepancy Puzzle</span>
            <span className="text-[10px] font-mono text-slate-400">Historical Crisis (1920–1932)</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            A Helium nucleus has an electric charge of exactly <InlineMath math="+2e" /> (requiring 2 protons), yet its mass is approximately <strong>4 times</strong> that of a proton. If the nucleus contained 4 protons and 2 &quot;nuclear electrons&quot; to cancel charge, Heisenberg&apos;s uncertainty principle would require these trapped electrons to have kinetic energies exceeding <InlineMath math="\sim 20\text{ MeV}" />—completely incompatible with observed nuclear beta energies!
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 text-xs text-slate-300 font-mono">
            <BlockMath math="{}^4_2\alpha + {}^9_4\text{Be} \longrightarrow {}^{12}_6\text{C} + {}^1_0\text{n}" />
          </div>
          <p className="text-xs text-slate-400">
            In 1932, James Chadwick bombarded a thin Beryllium target with energetic alpha particles emitted by Polonium. A highly penetrating neutral radiation was knocked out, which upon colliding with paraffin wax (rich in protons) ejected protons with energies up to <InlineMath math="5.7\text{ MeV}" />. By applying conservation of energy and linear momentum to these two-body elastic collisions, Chadwick proved this radiation consisted of neutral particles with mass almost identical to the proton: the <strong>neutron</strong> (<InlineMath math="m_n = 1.008665\text{ u}" /> vs <InlineMath math="m_p = 1.007276\text{ u}" />).
          </p>
        </div>
      </section>

      {/* SECTION 02: Nuclear Notation, Z, N, and Mass Number A */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclidic Notation &amp; The Fundamental Quantities (<InlineMath math="Z, N, A" />)
          </h2>
        </div>
        <p className="text-slate-300">
          A specific nuclear species or <em>nuclide</em> is completely characterized by two integer counts: its proton number and its neutron number.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span>Atomic Number (<InlineMath math="Z" />)</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              The number of protons in the nucleus. It determines the total positive nuclear charge <InlineMath math="Q = +Ze" />, the number of orbital electrons in the neutral atom, and the chemical identity of the element.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
              <span>Neutron Number (<InlineMath math="N" />)</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              The number of electrically neutral neutrons in the nucleus. Neutrons provide attractive strong nuclear interactions without adding repulsive Coulomb force, stabilizing the nucleus.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span>Mass Number (<InlineMath math="A" />)</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              The total count of nucleons (protons + neutrons):
              <BlockMath math="A = Z + N" />
              <InlineMath math="A" /> is strictly an integer and represents the dominant contributor to atomic mass.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 font-mono text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-around gap-4">
          <div className="text-center sm:text-left">
            <span className="text-slate-400 block text-[10px] uppercase">Standard International Notation</span>
            <span className="text-2xl font-black text-white">{'{}^A_Z X'}</span>
          </div>
          <div className="space-y-1 text-slate-400 text-[11px]">
            <div>&bull; <strong className="text-white">X</strong>: Chemical symbol of element</div>
            <div>&bull; <strong className="text-amber-400">A</strong>: Superscript mass number (nucleons)</div>
            <div>&bull; <strong className="text-rose-400">Z</strong>: Subscript atomic number (protons)</div>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-sky-300 text-[11px]">
            Example: <InlineMath math="{}^{238}_{92}\text{U} \implies Z = 92, A = 238, N = 146" />
          </div>
        </div>
      </section>

      {/* SECTION 03: Nuclear Species Taxonomy */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclidic Taxonomy: Isotopes, Isobars, Isotones &amp; Mirror Nuclei
          </h2>
        </div>
        <p className="text-slate-300">
          Nuclei are systematically categorized based on which quantities (<InlineMath math="Z, N," /> or <InlineMath math="A" />) remain identical:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-sky-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sky-400 uppercase tracking-wider">1. Isotopes (Same Z, Different N and A)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-300">Chemical Twins</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Nuclides of the <em>same element</em> having identical atomic number <InlineMath math="Z" /> but differing neutron number <InlineMath math="N" /> and mass number <InlineMath math="A" />. They occupy the identical location in the Periodic Table and exhibit nearly identical chemical properties, but distinct nuclear stability and masses.
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-sky-300 border border-slate-800">
              Examples: Hydrogen (<InlineMath math="{}^1_1\text{H}, {}^2_1\text{H}, {}^3_1\text{H}" />), Carbon (<InlineMath math="{}^{12}_6\text{C}, {}^{13}_6\text{C}, {}^{14}_6\text{C}" />), Chlorine (<InlineMath math="{}^{35}_{17}\text{Cl}, {}^{37}_{17}\text{Cl}" />).
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 uppercase tracking-wider">2. Isobars (Same A, Different Z and N)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">Equal Mass Number</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Nuclides having the <em>same mass number <InlineMath math="A" /></em> but differing atomic number <InlineMath math="Z" />. Because their electron counts and nuclear charges differ, they represent entirely different elements with completely dissimilar chemical reactivity.
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-amber-300 border border-slate-800">
              Examples: <InlineMath math="{}^{14}_6\text{C}" /> and <InlineMath math="{}^{14}_7\text{N}" /> (<InlineMath math="A = 14" />); <InlineMath math="{}^{40}_{18}\text{Ar}, {}^{40}_{19}\text{K}, {}^{40}_{20}\text{Ca}" /> (<InlineMath math="A = 40" />).
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 uppercase tracking-wider">3. Isotones (Same N, Different Z and A)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300">Equal Neutrons</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Nuclides having the <em>same neutron number <InlineMath math="N = A - Z" /></em>. They belong to different chemical elements and have different mass numbers.
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-emerald-300 border border-slate-800">
              Examples: <InlineMath math="{}^{14}_6\text{C}" /> (<InlineMath math="N = 8" />) and <InlineMath math="{}^{16}_8\text{O}" /> (<InlineMath math="N = 8" />); <InlineMath math="{}^{3}_{1}\text{H}" /> (<InlineMath math="N = 2" />) and <InlineMath math="{}^{4}_{2}\text{He}" /> (<InlineMath math="N = 2" />).
            </div>
          </div>

          <div className="rounded-xl border border-purple-500/30 bg-slate-900/60 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-400 uppercase tracking-wider">4. Mirror Nuclei (Z and N Interchanged)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300">Charge Symmetry Probe</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Isobaric pairs with <InlineMath math="Z_1 = N_2" /> and <InlineMath math="N_1 = Z_2" />. They share identical strong nuclear binding; any energy difference originates almost solely from the difference in proton-proton Coulomb repulsion!
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-purple-300 border border-slate-800">
              Examples: <InlineMath math="{}^7_3\text{Li}" /> (<InlineMath math="3p, 4n" />) and <InlineMath math="{}^7_4\text{Be}" /> (<InlineMath math="4p, 3n" />); <InlineMath math="{}^{13}_6\text{C}" /> and <InlineMath math="{}^{13}_7\text{N}" />.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: The Unified Atomic Mass Unit and Energy Equivalent */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Unified Atomic Mass Unit (<InlineMath math="\text{u}" />) &amp; Relativistic Energy Conversion
          </h2>
        </div>
        <p className="text-slate-300">
          Because individual nuclear masses are on the order of <InlineMath math="10^{-27}\text{ kg}" />, SI kilograms are inconvenient for nuclear calculations. Physicists use the <strong>unified atomic mass unit</strong> (<InlineMath math="\text{u}" />, or Dalton <InlineMath math="\text{Da}" />), defined relative to the ground state of Carbon-12:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-4 text-xs">
          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 font-mono text-center space-y-2">
            <BlockMath math="1\text{ u} = \frac{1}{12} \times m\left({}^{12}_6\text{C}\right) = \frac{12 \times 10^{-3}\text{ kg/mol}}{12 \times 6.02214 \times 10^{23}\text{ mol}^{-1}} \approx 1.660539 \times 10^{-27}\text{ kg}" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px]">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Proton Rest Mass (<InlineMath math="m_p" />)</span>
              <span className="text-rose-400 font-bold text-xs">1.007276 u</span>
              <span className="text-slate-500 block text-[10px] mt-1">1.67262 × 10⁻²⁷ kg (938.27 MeV)</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Neutron Rest Mass (<InlineMath math="m_n" />)</span>
              <span className="text-sky-400 font-bold text-xs">1.008665 u</span>
              <span className="text-slate-500 block text-[10px] mt-1">1.67493 × 10⁻²⁷ kg (939.57 MeV)</span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Electron Rest Mass (<InlineMath math="m_e" />)</span>
              <span className="text-amber-400 font-bold text-xs">0.0005486 u</span>
              <span className="text-slate-500 block text-[10px] mt-1">9.10938 × 10⁻³¹ kg (0.511 MeV)</span>
            </div>
          </div>

          {/* Derivation of 931.5 MeV */}
          <div className="rounded-lg bg-sky-950/20 border border-sky-500/30 p-3.5 space-y-1.5">
            <span className="text-sky-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Relativistic Energy Equivalent Derivation (<InlineMath math="E = mc^2" />)
            </span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              Converting the rest mass of <InlineMath math="1\text{ u}" /> into Joules and then into mega-electronvolts (<InlineMath math="1\text{ eV} = 1.60218 \times 10^{-19}\text{ J}" />):
            </p>
            <div className="font-mono text-slate-200">
              <BlockMath math="E = (1.660539 \times 10^{-27}\text{ kg}) \times (2.99792 \times 10^8\text{ m/s})^2 \approx 1.49242 \times 10^{-10}\text{ J}" />
              <BlockMath math="E = \frac{1.49242 \times 10^{-10}\text{ J}}{1.60218 \times 10^{-13}\text{ J/MeV}} \approx 931.494\text{ MeV} \approx 931.5\text{ MeV}" />
            </div>
            <p className="text-[11px] text-emerald-400 font-bold">
              Golden Conversion: <InlineMath math="1\text{ u} \cdot c^2 = 931.5\text{ MeV}" />. Always apply this directly in IISER numerical calculations!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 05: Neutral Atom vs Bare Nuclear Mass Accounting */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Atomic Mass vs. Bare Nuclear Mass: The Electron Accounting Rule
          </h2>
        </div>
        <p className="text-slate-300">
          In experimental nuclear tables and mass spectrometry datasets (such as IUPAC or CRC tables), reported masses <InlineMath math="M({}^A_Z X)" /> are almost universally <strong>neutral atomic masses</strong>, not bare nuclear masses. Why? Because mass spectrometers measure ionized atoms, and adding back the missing atomic electrons yields exact, unambiguous atomic standards.
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-sky-400 font-bold uppercase tracking-wider">
            <Scale className="w-4 h-4" />
            <span>Exact Mass Accounting Relationship</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            The neutral atom consists of the bare nucleus plus <InlineMath math="Z" /> atomic electrons, bound with electronic binding energy <InlineMath math="B_e" />:
          </p>
          <div className="rounded-lg bg-slate-950 p-3 border border-slate-800 font-mono text-slate-200">
            <BlockMath math="M_{\text{atom}}\left({}^A_Z X\right) = M_{\text{nucleus}}\left({}^A_Z X\right) + Z \cdot m_e - \frac{B_e}{c^2}" />
          </div>
          <p className="text-slate-400 leading-relaxed">
            Because total electronic binding energy <InlineMath math="B_e" /> is on the order of electron-volts to kilo-electronvolts (e.g., <InlineMath math="B_e \approx 13.6\text{ eV}" /> for Hydrogen, <InlineMath math="\sim 500\text{ keV}" /> for Uranium), while nuclear mass defects and binding energies are on the order of <strong>hundreds of MeV</strong> (<InlineMath math="> 10^3\times" /> larger), <InlineMath math="B_e / c^2" /> is safely negligible in non-precision atomic calculations.
          </p>
        </div>
      </section>

      {/* SECTION 06: Interactive Virtual Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            06
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Interactive Laboratory: Nuclear Composition &amp; Nuclide Explorer
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Manipulate atomic number <InlineMath math="Z" /> and neutron number <InlineMath math="N" /> below to inspect nucleon packing, nuclear charge, <InlineMath math="N/Z" /> stability ratios, and benchmark nuclidic species.
        </p>

        {/* Mount Simulation 27.01 */}
        <NuclearCompositionLab />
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

        {/* Example 1.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 1.1 • Relative Atomic Mass from Isotopic Abundances
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              NCERT / IISER Core
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Naturally occurring chlorine is a mixture of two stable isotopes: <InlineMath math="{}^{35}_{17}\text{Cl}" /> of atomic mass <InlineMath math="34.96885\text{ u}" /> with natural abundance <InlineMath math="75.77\%" />, and <InlineMath math="{}^{37}_{17}\text{Cl}" /> of atomic mass <InlineMath math="36.96590\text{ u}" /> with natural abundance <InlineMath math="24.23\%" />. Calculate the relative atomic mass of natural chlorine.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Physical Principle (Weighted Isotopic Average):</p>
              <BlockMath math="\bar{M} = \sum_{i} f_i M_i = \left(\frac{\%_1}{100}\right) M_1 + \left(\frac{\%_2}{100}\right) M_2" />

              <p className="text-sky-400 font-bold pt-2">2. Substitution of Experimental Values:</p>
              <BlockMath math="\bar{M} = (0.7577)(34.96885\text{ u}) + (0.2423)(36.96590\text{ u})" />
              <BlockMath math="\bar{M} = 26.49589\text{ u} + 8.95684\text{ u} = 35.45273\text{ u} \approx 35.45\text{ u}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Average atomic mass of Chlorine = <InlineMath math="35.453\text{ u}" /> (explaining why chemical atomic weights are non-integers).
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Examiner Insight:</strong> Notice individual nuclei always have masses very close to integers (<InlineMath math="35" /> and <InlineMath math="37" />), but macroscopic samples yield fractional masses strictly due to natural isotopic mixtures.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 1.2 • Bare Nuclear Mass vs Neutral Atomic Mass
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Precision Accounting
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> The neutral atomic mass of Gold-197 (<InlineMath math="{}^{197}_{79}\text{Au}" />) is measured to be <InlineMath math="196.966569\text{ u}" />. Given the rest mass of an electron is <InlineMath math="m_e = 0.00054858\text{ u}" />, determine the exact bare nuclear mass of the Gold nucleus in unified atomic mass units (<InlineMath math="\text{u}" />) and SI kilograms (<InlineMath math="\text{kg}" />), neglecting electron binding energy.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Electron Mass Subtraction:</p>
              <BlockMath math="M_{\text{nucleus}}\left({}^{197}_{79}\text{Au}\right) = M_{\text{atom}}\left({}^{197}_{79}\text{Au}\right) - Z \cdot m_e" />
              <BlockMath math="Z = 79 \implies 79 \times m_e = 79 \times 0.00054858\text{ u} = 0.043338\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">2. Bare Nuclear Mass in Atomic Mass Units:</p>
              <BlockMath math="M_{\text{nucleus}} = 196.966569\text{ u} - 0.043338\text{ u} = 196.923231\text{ u}" />

              <p className="text-sky-400 font-bold pt-2">3. Conversion to Kilograms:</p>
              <BlockMath math="M_{\text{nucleus}} = 196.923231 \times (1.660539 \times 10^{-27}\text{ kg}) = 3.26999 \times 10^{-25}\text{ kg}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Bare Nuclear Mass: <InlineMath math="M_{\text{nucleus}} = 196.92323\text{ u} = 3.270 \times 10^{-25}\text{ kg}" />.
              </p>
              <p className="mt-1 text-[11px] text-emerald-400/80">
                <strong>Physical Interpretation:</strong> The 79 electrons contribute <InlineMath math="\sim 0.043\text{ u}" /> (over <InlineMath math="40\text{ MeV}" /> equivalent), proving why precision nuclear calculations must strictly distinguish atomic mass from bare nuclear mass.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 1.3 • Isobaric, Isotonic &amp; Mirror Pair Identification
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Classification
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Given the set of nuclides: <InlineMath math="\{{}^{14}_6\text{C}, {}^{14}_7\text{N}, {}^{15}_7\text{N}, {}^{16}_8\text{O}, {}^{3}_1\text{H}, {}^{3}_2\text{He}\}" />. Identify and justify: (a) all isobaric pairs, (b) all isotonic pairs, and (c) all mirror nuclear pairs.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Tabulate Nucleon Counts for Each Nuclide:</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] text-slate-400 py-1">
                <div>&bull; <InlineMath math="{}^{14}_6\text{C}" />: <InlineMath math="Z=6, N=8, A=14" /></div>
                <div>&bull; <InlineMath math="{}^{14}_7\text{N}" />: <InlineMath math="Z=7, N=7, A=14" /></div>
                <div>&bull; <InlineMath math="{}^{15}_7\text{N}" />: <InlineMath math="Z=7, N=8, A=15" /></div>
                <div>&bull; <InlineMath math="{}^{16}_8\text{O}" />: <InlineMath math="Z=8, N=8, A=16" /></div>
                <div>&bull; <InlineMath math="{}^{3}_1\text{H}" />: <InlineMath math="Z=1, N=2, A=3" /></div>
                <div>&bull; <InlineMath math="{}^{3}_2\text{He}" />: <InlineMath math="Z=2, N=1, A=3" /></div>
              </div>

              <p className="text-sky-400 font-bold pt-2">2. Systematic Classification:</p>
              <p className="text-slate-300">
                (a) <strong className="text-amber-300">Isobars (Same A):</strong>
                <br />- Pair 1: <InlineMath math="{}^{14}_6\text{C}" /> and <InlineMath math="{}^{14}_7\text{N}" /> (<InlineMath math="A = 14" />).
                <br />- Pair 2: <InlineMath math="{}^{3}_1\text{H}" /> and <InlineMath math="{}^{3}_2\text{He}" /> (<InlineMath math="A = 3" />).
              </p>
              <p className="text-slate-300 pt-1">
                (b) <strong className="text-emerald-300">Isotones (Same N):</strong>
                <br />- <InlineMath math="{}^{14}_6\text{C}, {}^{15}_7\text{N}," /> and <InlineMath math="{}^{16}_8\text{O}" /> all share <InlineMath math="N = 8" /> neutrons!
              </p>
              <p className="text-slate-300 pt-1">
                (c) <strong className="text-purple-300">Mirror Nuclei (<InlineMath math="Z_1 = N_2" /> and <InlineMath math="N_1 = Z_2" />):</strong>
                <br />- <InlineMath math="{}^3_1\text{H}" /> (<InlineMath math="1p, 2n" />) and <InlineMath math="{}^3_2\text{He}" /> (<InlineMath math="2p, 1n" />) with <InlineMath math="A = 3" />.
              </p>
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Isobaric: <InlineMath math="({}^{14}\text{C}, {}^{14}\text{N})" />, <InlineMath math="({}^3\text{H}, {}^3\text{He})" /> | Isotones: <InlineMath math="({}^{14}\text{C}, {}^{15}\text{N}, {}^{16}\text{O})" /> with <InlineMath math="N = 8" /> | Mirror: <InlineMath math="({}^3\text{H}, {}^3\text{He})" />.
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
              <span>Trap 1: Confusing Mass Number with Exact Nuclidic Mass</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Mass number <InlineMath math="A" /> is strictly an integer count of nucleons. Exact isotopic mass <InlineMath math="M" /> is a non-integer physical measurement (e.g. for <InlineMath math="{}^{35}\text{Cl}" />, <InlineMath math="A = 35" />, but mass <InlineMath math="M = 34.96885\text{ u}" />). Never substitute the integer <InlineMath math="A" /> in mass defect calculations, as that would yield zero mass defect by definition!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: Assuming Free Neutrons Are Stable</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              While a neutron inside a stable bound nucleus has an effectively infinite lifetime, a <strong>free neutron is unstable</strong>! An isolated neutron undergoes beta decay via the weak interaction into a proton, an electron, and an antineutrino (<InlineMath math="n \to p + e^- + \bar{\nu}_e" />) with a mean lifetime of approximately <InlineMath math="\tau \approx 880\text{ seconds}" /> (~14.7 minutes).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Module Summary */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 01 Synthesis: The Nucleon Foundation</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The atomic nucleus is an ultradense quantum cluster of protons (<InlineMath math="Z" />) and neutrons (<InlineMath math="N" />), where atomic mass tables reflect neutral atoms. Now that we understand nuclear composition, how large is this microscopic cluster in physical space, and does nuclear density change from light Hydrogen to heavy Uranium? In Module 02, we discover the universal nuclear radius scaling law and prove why all nuclei share the exact same mind-boggling density of <InlineMath math="2.3 \times 10^{17}\text{ kg/m}^3" />.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Size of the Nucleus &amp; Universal Density</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default NuclearCompositionDetailedRead;
