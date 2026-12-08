import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DopingLab } from './DopingLab';
import { 
  Zap, 
  Atom, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp, 
  Cpu, 
  Scale, 
  Info,
  Sparkles
} from 'lucide-react';

export const DopingDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Header Badge */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Module 03 • Core Syllabus
          </span>
          <span className="text-xs text-slate-400 font-mono">
            NCERT Class 12 Physics • Chapter 14.4
          </span>
          <span className="text-xs text-amber-300 font-mono">
            Estimated Study Time: 50 Minutes
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Extrinsic Semiconductors: Doping, n-type & p-type Crystals, and Carrier Statistics
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-4xl">
          Discover how adding trace impurity atoms into an intrinsic semiconductor enhances electrical conductivity by orders of magnitude. Master the physics of pentavalent donors, trivalent acceptors, donor/acceptor energy levels, mass action suppression of minority carriers, and bulk electrical neutrality.
        </p>
      </div>

      {/* Section 1: The Necessity and Rules of Doping */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            01
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            The Physics of Doping: Overcoming Intrinsic Limitations
          </h2>
        </div>

        <p>
          In pure intrinsic silicon at room temperature (<InlineMath math="300\text{ K}" />), the intrinsic carrier concentration is merely <InlineMath math="n_i \approx 1.5 \times 10^{16}\text{ m}^{-3} = 1.5 \times 10^{10}\text{ cm}^{-3}" />. Considering that crystalline silicon has an atomic density of <InlineMath math="5.0 \times 10^{22}\text{ atoms/cm}^3" />, this corresponds to approximately <strong>one thermally generated free electron for every <InlineMath math="3.3 \times 10^{12}" /> silicon atoms</strong>!
        </p>

        <p>
          Consequently, intrinsic silicon has an extremely high resistivity (<InlineMath math="\rho \approx 2300\text{ \Omega}\cdot\text{m}" />) and cannot support the controllable current densities required for electronic devices (diodes, transistors, solar cells).
        </p>

        <div className="bg-[#0B1120] border-l-4 border-amber-400 p-5 rounded-r-xl">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Definition of Doping
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            <strong>Doping</strong> is the deliberate, controlled introduction of a small concentration of selected impurity atoms (called <strong>dopants</strong>) into an extremely pure intrinsic semiconductor crystal. A semiconductor doped with impurity atoms is called an <strong>extrinsic semiconductor</strong> (or impurity semiconductor).
          </p>
          <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-300 space-y-1">
            <p><strong>Two Fundamental Rules for Substitutional Doping:</strong></p>
            <p>1. The covalent radius and atomic size of the dopant must be very close to the host atom (Si or Ge) so that it substitutes into the lattice without introducing structural strain, dislocations, or disrupting the crystal geometry.</p>
            <p>2. The dopant concentration is minute — typically 1 dopant atom per <InlineMath math="10^6" /> to <InlineMath math="10^9" /> host atoms (1 ppm to 1 ppb).</p>
          </div>
        </div>
      </section>

      {/* Section 2: n-type Semiconductors */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            02
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            n-type Semiconductors: Pentavalent Impurities and Donor Levels
          </h2>
        </div>

        <p>
          When a pure tetravalent semiconductor (such as Silicon or Germanium) is doped with a <strong>pentavalent element</strong> from Group 15 of the periodic table, an <strong>n-type semiconductor</strong> is produced.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3">
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-amber-400 font-bold font-mono block text-sm">Phosphorus (P)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 15</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-amber-400 font-bold font-mono block text-sm">Arsenic (As)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 33</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-amber-400 font-bold font-mono block text-sm">Antimony (Sb)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 51</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Microscopic Mechanism of Pentavalent Doping:
        </h3>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            The pentavalent atom takes the place of a host silicon atom in the crystal lattice.
          </li>
          <li>
            Four of its five valence electrons form covalent bonds with the four neighboring silicon atoms.
          </li>
          <li>
            The <strong>fifth valence electron</strong> cannot find a covalent bond partner and remains weakly bound to the positively charged donor core by a weak Coulomb attraction screened by the high dielectric constant of the semiconductor (<InlineMath math="\varepsilon_r \approx 11.9" /> for Si).
          </li>
          <li>
            The binding energy of this fifth electron is extremely small:
            <BlockMath math="\Delta E_d \approx 0.05\text{ eV in Si} \quad (\approx 0.01\text{ eV in Ge})" />
          </li>
          <li>
            At room temperature (<InlineMath math="T = 300\text{ K}" />, <InlineMath math="k_B T \approx 0.026\text{ eV}" />), thermal energy easily ionizes virtually all donor atoms, launching their fifth electron directly into the conduction band!
          </li>
        </ul>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-amber-500/30 my-4">
          <h4 className="text-sm font-semibold text-amber-300 mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" /> Carrier Concentrations in n-type Material:
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            In n-type material, free conduction electrons originate from two sources: donor ionization (<InlineMath math="N_D" />) and thermal band-to-band pair generation (<InlineMath math="n_i" />). Since <InlineMath math="N_D \gg n_i" /> (e.g., <InlineMath math="10^{17}\text{ cm}^{-3} \gg 10^{10}\text{ cm}^{-3}" />):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Majority Carrier Density</span>
              <span className="text-sm font-mono font-bold text-sky-400">
                <InlineMath math="n_e \approx N_D" />
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Minority Carrier Density</span>
              <span className="text-sm font-mono font-bold text-rose-400">
                <InlineMath math="n_h = p \approx \frac{n_i^2}{N_D}" />
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3 italic">
            <strong>Key takeaway:</strong> In an n-type semiconductor, <InlineMath math="n_e \gg n_h" />. Electrons are the <strong>majority carriers</strong> and holes are the <strong>minority carriers</strong>.
          </p>
        </div>
      </section>

      {/* Section 3: p-type Semiconductors */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            03
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            p-type Semiconductors: Trivalent Impurities and Acceptor Levels
          </h2>
        </div>

        <p>
          When a pure tetravalent semiconductor crystal is doped with a <strong>trivalent element</strong> from Group 13 of the periodic table, a <strong>p-type semiconductor</strong> is produced.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-3">
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-emerald-400 font-bold font-mono block text-sm">Boron (B)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 5</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-emerald-400 font-bold font-mono block text-sm">Aluminum (Al)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 13</span>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 text-center">
            <span className="text-emerald-400 font-bold font-mono block text-sm">Indium (In)</span>
            <span className="text-[11px] text-slate-400">Atomic Number Z = 49</span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Microscopic Mechanism of Trivalent Doping:
        </h3>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            The trivalent atom substitutes for a host silicon atom in the crystal lattice.
          </li>
          <li>
            It has only three valence electrons, which form three covalent bonds with three adjacent silicon atoms.
          </li>
          <li>
            The fourth bond remains incomplete, presenting a vacant quantum state or <strong>hole</strong>.
          </li>
          <li>
            An electron from an adjacent Si-Si covalent bond can easily jump into this vacancy with very little energy:
            <BlockMath math="\Delta E_a \approx 0.045\text{ eV in Si} \quad (\approx 0.01\text{ eV in Ge})" />
          </li>
          <li>
            When an electron jumps into the vacancy, the trivalent atom acquires an extra electron and becomes an <strong>immobile negative acceptor ion</strong> (<InlineMath math="N_A^-" />). Simultaneously, a mobile hole is created in the valence band without creating a conduction electron!
          </li>
        </ul>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-emerald-500/30 my-4">
          <h4 className="text-sm font-semibold text-emerald-300 mb-2 flex items-center gap-2">
            <Atom className="w-4 h-4 text-emerald-400" /> Carrier Concentrations in p-type Material:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Majority Carrier Density</span>
              <span className="text-sm font-mono font-bold text-rose-400">
                <InlineMath math="n_h = p \approx N_A" />
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Minority Carrier Density</span>
              <span className="text-sm font-mono font-bold text-sky-400">
                <InlineMath math="n_e = n \approx \frac{n_i^2}{N_A}" />
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-3 italic">
            <strong>Key takeaway:</strong> In a p-type semiconductor, <InlineMath math="n_h \gg n_e" />. Holes are the <strong>majority carriers</strong> and electrons are the <strong>minority carriers</strong>.
          </p>
        </div>
      </section>

      {/* Section 4: Electrical Neutrality & Conductivity */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            04
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Bulk Electrical Neutrality Condition and Extrinsic Conductivity
          </h2>
        </div>

        <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/30 border border-emerald-500/40 p-5 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-emerald-300">
              The Universal Electrical Neutrality Theorem
            </h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            A common misconception among students is assuming that because an n-type semiconductor has excess electrons, it carries a negative net electrical charge. <strong>This is strictly false!</strong>
          </p>
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 my-2 text-center">
            <span className="text-[10px] uppercase font-mono text-slate-400 block mb-1">General Neutrality Equation</span>
            <BlockMath math="p + N_D^+ = n + N_A^-" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 mt-3">
            <div className="bg-slate-900/60 p-3 rounded border border-slate-800">
              <strong className="text-sky-300 block mb-1">In n-type Silicon:</strong>
              Each donor atom enters as an electrically neutral atom. When it donates an electron (<InlineMath math="e^-" />), it leaves behind a fixed positive ion (<InlineMath math="N_D^+" />). Therefore, total positive charge equals total negative charge: <InlineMath math="N_D^+ + p = n \implies \text{Net } Q = 0" />!
            </div>
            <div className="bg-slate-900/60 p-3 rounded border border-slate-800">
              <strong className="text-rose-300 block mb-1">In p-type Silicon:</strong>
              Each acceptor atom enters as a neutral atom. When it accepts an electron to generate a hole (<InlineMath math="h^+" />), it becomes a fixed negative ion (<InlineMath math="N_A^-" />). The mobile positive holes exactly balance the immobile negative ions: <InlineMath math="p = N_A^- + n \implies \text{Net } Q = 0" />!
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-6">
          Extrinsic Electrical Conductivity Formulas
        </h3>
        <p className="text-sm text-slate-300">
          The general conductivity formula <InlineMath math="\sigma = q(n \mu_e + p \mu_h)" /> simplifies dramatically in extrinsic semiconductors because one carrier species overwhelmingly dominates:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-sky-500/30 text-center">
            <span className="text-xs uppercase font-mono text-sky-400 block mb-1">n-type Conductivity</span>
            <BlockMath math="\sigma_n \approx q \, N_D \, \mu_e" />
            <span className="text-[11px] text-slate-400">Resistivity: <InlineMath math="\rho_n \approx \frac{1}{q \, N_D \, \mu_e}" /></span>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-rose-500/30 text-center">
            <span className="text-xs uppercase font-mono text-rose-400 block mb-1">p-type Conductivity</span>
            <BlockMath math="\sigma_p \approx q \, N_A \, \mu_h" />
            <span className="text-[11px] text-slate-400">Resistivity: <InlineMath math="\rho_p \approx \frac{1}{q \, N_A \, \mu_h}" /></span>
          </div>
        </div>
      </section>

      {/* Interactive Simulation 28.03 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            05
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              Virtual Laboratory: Simulation 28.03
            </h2>
            <p className="text-xs text-slate-400">
              Interactive Semiconductor Doping, Mass-Action Carrier Statistics & Regime Explorer
            </p>
          </div>
        </div>

        <DopingLab />
      </section>

      {/* Solved Examples Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
            06
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              IISER IAT Calibrated Worked Teaching Examples
            </h2>
            <p className="text-xs text-slate-400">
              Rigorous 8-component analytical solutions verifying every physical principle
            </p>
          </div>
        </div>

        {/* Example 3.1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 3.1 • Quantitative Carrier Statistics
            </span>
            <span className="text-xs text-slate-400 font-mono">
              n-type Carrier Densities & Conductivity Jump
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Carrier Densities and Conductivity Jump in Phosphorus-Doped Silicon
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A pure silicon crystal is doped with pentavalent Phosphorus atoms at a concentration of <InlineMath math="N_D = 1.0 \times 10^{17}\text{ atoms/cm}^3" />. At <InlineMath math="T = 300\text{ K}" />, the intrinsic carrier concentration of silicon is <InlineMath math="n_i = 1.5 \times 10^{10}\text{ cm}^{-3}" />. The electron and hole mobilities are <InlineMath math="\mu_e = 1350\text{ cm}^2/(\text{V}\cdot\text{s})" /> and <InlineMath math="\mu_h = 480\text{ cm}^2/(\text{V}\cdot\text{s})" /> respectively. Given <InlineMath math="q = 1.6 \times 10^{-19}\text{ C}" />:
            <br />
            (a) Determine the equilibrium concentrations of electrons (<InlineMath math="n" />) and holes (<InlineMath math="p" />).
            <br />
            (b) Calculate the electrical conductivity <InlineMath math="\sigma_n" /> and resistivity <InlineMath math="\rho_n" /> of the doped silicon.
            <br />
            (c) Calculate the ratio of the conductivity of the doped silicon to that of pure intrinsic silicon at the same temperature.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              At 300 K, donor ionization is complete: <InlineMath math="n \approx N_D" />. The minority hole concentration is determined by the Law of Mass Action: <InlineMath math="n \cdot p = n_i^2 \implies p = n_i^2 / N_D" />. Conductivity is dominated by electrons: <InlineMath math="\sigma_n \approx q N_D \mu_e" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Carrier concentrations:</strong></p>
            <BlockMath math="n \approx N_D = 1.0 \times 10^{17}\text{ cm}^{-3}" />
            <BlockMath math="p = \frac{n_i^2}{N_D} = \frac{(1.5 \times 10^{10}\text{ cm}^{-3})^2}{1.0 \times 10^{17}\text{ cm}^{-3}} = \frac{2.25 \times 10^{20}}{1.0 \times 10^{17}} = 2.25 \times 10^3\text{ cm}^{-3}" />
            <p className="text-xs text-slate-400">
              Notice the extraordinary disparity: electrons (<InlineMath math="10^{17}" />) outnumber holes (<InlineMath math="2250" />) by a factor of nearly <InlineMath math="4.4 \times 10^{13}" />!
            </p>

            <p><strong>Part (b): Conductivity and Resistivity:</strong></p>
            <BlockMath math="\sigma_n \approx q \, N_D \, \mu_e = (1.6 \times 10^{-19}\text{ C}) \times (1.0 \times 10^{17}\text{ cm}^{-3}) \times (1350\text{ cm}^2/\text{V}\cdot\text{s})" />
            <BlockMath math="\sigma_n = 1.6 \times 10^{-2} \times 1350 = 21.6\text{ \Omega}^{-1}\text{cm}^{-1} = 2160\text{ S/m}" />
            <BlockMath math="\rho_n = \frac{1}{\sigma_n} = \frac{1}{21.6}\text{ \Omega}\cdot\text{cm} \approx 0.0463\text{ \Omega}\cdot\text{cm} = 4.63 \times 10^{-4}\text{ \Omega}\cdot\text{m}" />

            <p><strong>Part (c): Conductivity Enhancement Ratio:</strong></p>
            <p>Intrinsic conductivity of pure Si at 300 K:</p>
            <BlockMath math="\sigma_i = q \, n_i \, (\mu_e + \mu_h) = (1.6 \times 10^{-19}) \times (1.5 \times 10^{10}) \times (1350 + 480)" />
            <BlockMath math="\sigma_i = (2.4 \times 10^{-9}) \times 1830 = 4.392 \times 10^{-6}\text{ \Omega}^{-1}\text{cm}^{-1}" />
            <BlockMath math="\frac{\sigma_n}{\sigma_i} = \frac{21.6}{4.392 \times 10^{-6}} \approx 4.92 \times 10^6 \approx 5 \times 10^6" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="n = 1.0 \times 10^{17}\text{ cm}^{-3}" /></div>
              <div><InlineMath math="p = 2.25 \times 10^3\text{ cm}^{-3}" /></div>
              <div><InlineMath math="\sigma_n/\sigma_i \approx 4.9 \times 10^6" /></div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Physical Significance:</strong> Doping with just 1 part per 500,000 increases the electrical conductivity of silicon by a factor of <strong>nearly five million</strong>! This tremendous leverage is what makes semiconductor electronics possible.
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 3.2 • Doping Parts-Per-Million Ratio
            </span>
            <span className="text-xs text-slate-400 font-mono">
              p-type Silicon & Majority-Minority Carrier Calculation
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Carrier Densities from Atomic Doping Fraction
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A silicon crystal has an atomic density of <InlineMath math="N_{\text{Si}} = 5.0 \times 10^{28}\text{ atoms/m}^3" />. It is doped with trivalent Indium atoms at a concentration of 1 impurity atom per <InlineMath math="2.5 \times 10^7" /> host silicon atoms. At <InlineMath math="300\text{ K}" />, <InlineMath math="n_i = 1.5 \times 10^{16}\text{ m}^{-3}" />.
            <br />
            (a) Find the acceptor dopant concentration <InlineMath math="N_A" /> in <InlineMath math="\text{m}^{-3}" />.
            <br />
            (b) Identify whether the material is n-type or p-type, and find the majority and minority carrier densities.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The acceptor density is <InlineMath math="N_A = N_{\text{Si}} \times \text{doping fraction}" />. Because Indium is trivalent (Group 13), it creates a p-type semiconductor where holes are majority carriers (<InlineMath math="p \approx N_A" />) and electrons are minority carriers (<InlineMath math="n = n_i^2 / N_A" />).
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Acceptor concentration:</strong></p>
            <BlockMath math="N_A = \frac{5.0 \times 10^{28}\text{ atoms/m}^3}{2.5 \times 10^7} = 2.0 \times 10^{21}\text{ atoms/m}^3 = 2.0 \times 10^{15}\text{ cm}^{-3}" />

            <p><strong>Part (b): Carrier densities:</strong></p>
            <p>Since Indium is trivalent, the material is <strong>p-type</strong>.</p>
            <BlockMath math="\text{Majority Carrier (Holes) } p \approx N_A = 2.0 \times 10^{21}\text{ m}^{-3}" />
            <BlockMath math="\text{Minority Carrier (Electrons) } n = \frac{n_i^2}{N_A} = \frac{(1.5 \times 10^{16}\text{ m}^{-3})^2}{2.0 \times 10^{21}\text{ m}^{-3}} = \frac{2.25 \times 10^{32}}{2.0 \times 10^{21}} = 1.125 \times 10^{11}\text{ m}^{-3}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="N_A = 2.0 \times 10^{21}\text{ m}^{-3}" /> (p-type)</div>
              <div><InlineMath math="p = 2.0 \times 10^{21}\text{ m}^{-3},\; n = 1.125 \times 10^{11}\text{ m}^{-3}" /></div>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 3.3 • IISER Advanced
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Extrinsic-to-Intrinsic Transition Temperature
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Transition Temperature from Extrinsic to Intrinsic Regime
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> An n-type silicon sample is doped with donor atoms at a concentration of <InlineMath math="N_D = 1.0 \times 10^{15}\text{ cm}^{-3}" />. As the temperature rises, thermal generation creates intrinsic electron-hole pairs. The semiconductor effectively loses its extrinsic n-type characteristics and behaves as an intrinsic semiconductor when the thermally generated intrinsic concentration <InlineMath math="n_i(T)" /> reaches <InlineMath math="n_i = N_D" />. Given that at <InlineMath math="300\text{ K}" />, <InlineMath math="n_i(300) = 1.5 \times 10^{10}\text{ cm}^{-3}" /> and <InlineMath math="E_g = 1.12\text{ eV}" />, estimate the transition temperature <InlineMath math="T_{\text{trans}}" /> (neglecting the weak <InlineMath math="T^{3/2}" /> prefactor). Given <InlineMath math="k_B = 8.62 \times 10^{-5}\text{ eV/K}" /> and <InlineMath math="\ln(6.67 \times 10^4) \approx 11.11" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The ratio of intrinsic concentrations at <InlineMath math="T" /> and <InlineMath math="300\text{ K}" /> is:
            </p>
            <BlockMath math="\frac{n_i(T)}{n_i(300)} \approx \exp\left[-\frac{E_g}{2 k_B} \left(\frac{1}{T} - \frac{1}{300}\right)\right]" />
            <p>Setting <InlineMath math="n_i(T_{\text{trans}}) = N_D = 1.0 \times 10^{15}\text{ cm}^{-3}" />:</p>
            <BlockMath math="\frac{N_D}{n_i(300)} = \frac{1.0 \times 10^{15}}{1.5 \times 10^{10}} = 6.667 \times 10^4" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <BlockMath math="\ln\left(\frac{N_D}{n_i(300)}\right) = \ln(6.667 \times 10^4) = 11.11" />
            <BlockMath math="11.11 = \frac{E_g}{2 k_B} \left(\frac{1}{300} - \frac{1}{T_{\text{trans}}}\right)" />
            <BlockMath math="\frac{E_g}{2 k_B} = \frac{1.12}{2 \times 8.62 \times 10^{-5}} = \frac{1.12}{1.724 \times 10^{-4}} \approx 6496.5\text{ K}" />
            <BlockMath math="\frac{1}{300} - \frac{1}{T_{\text{trans}}} = \frac{11.11}{6496.5} \approx 1.710 \times 10^{-3}\text{ K}^{-1}" />
            <BlockMath math="\frac{1}{T_{\text{trans}}} = \frac{1}{300} - 1.710 \times 10^{-3} = 3.333 \times 10^{-3} - 1.710 \times 10^{-3} = 1.623 \times 10^{-3}\text{ K}^{-1}" />
            <BlockMath math="T_{\text{trans}} = \frac{1}{1.623 \times 10^{-3}}\text{ K} \approx 616\text{ K} \quad (343^\circ\text{C})" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answer
            </h4>
            <div className="font-mono text-sm text-white mt-1">
              <InlineMath math="T_{\text{trans}} \approx 616\text{ K} \quad (343^\circ\text{C})" />
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Engineering Insight:</strong> This explains why silicon electronic components are rated up to a maximum junction temperature of <InlineMath math="\sim 150^\circ\text{C} - 200^\circ\text{C}" />. Above this thermal limit, intrinsic carrier generation swamps the extrinsic doping, causing circuit malfunction and thermal runaway!
          </div>
        </div>
      </section>

      {/* Traps & Pitfalls */}
      <section className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-amber-950/20 border border-amber-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          IISER IAT Traps and Conceptual Pitfalls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 1: "Is an n-type semiconductor negatively charged?"</strong>
            Absolutely NOT! This is the single most common trick question in IAT and JEE. An n-type semiconductor has zero net electric charge. For every free electron created by donor ionization, a stationary positive donor ion (<InlineMath math="N_D^+" />) remains anchored in the crystal matrix.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 2: Forgetting minority carrier suppression</strong>
            Adding donors does not leave the hole concentration unchanged! Because <InlineMath math="n \cdot p = n_i^2" />, multiplying <InlineMath math="n" /> by <InlineMath math="10^6" /> suppresses <InlineMath math="p" /> by <InlineMath math="10^6" /> via increased recombination.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 3: Immobile Ions vs Mobile Carriers</strong>
            Remember that <InlineMath math="N_D^+" /> and <InlineMath math="N_A^-" /> are <strong>immobile ions</strong> firmly bonded inside the lattice. They CANNOT move or contribute to electric current! Only the free electrons and holes participate in conduction.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 4: Resistance temperature coefficient in extrinsic semiconductors</strong>
            In the exhaustion regime (<InlineMath math="150\text{ K} - 400\text{ K}" />), <InlineMath math="n \approx N_D" /> is constant, so resistivity actually <em>increases</em> slightly with temperature due to increased phonon scattering (<InlineMath math="\mu \propto T^{-3/2}" />). Above 500 K, intrinsic pair generation dominates and resistivity plunges exponentially.
          </div>
        </div>
      </section>

      {/* Summary Checklist */}
      <section className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-400" />
          Module 03 Mastery Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Pentavalent dopants (P, As, Sb) donate electrons: <InlineMath math="n \approx N_D" />, producing n-type semiconductors.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Trivalent dopants (B, Al, Ga, In) create holes: <InlineMath math="p \approx N_A" />, producing p-type semiconductors.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Mass action holds in equilibrium: <InlineMath math="n \cdot p = n_i^2" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Both n-type and p-type crystals are strictly electrically neutral (<InlineMath math="\text{Net } Q = 0" />).</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Donor energy levels lie <InlineMath math="\sim 0.05\text{ eV}" /> below <InlineMath math="E_C" />; acceptor levels lie <InlineMath math="\sim 0.05\text{ eV}" /> above <InlineMath math="E_V" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Trace doping (1 ppm) enhances electrical conductivity by up to six orders of magnitude.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
