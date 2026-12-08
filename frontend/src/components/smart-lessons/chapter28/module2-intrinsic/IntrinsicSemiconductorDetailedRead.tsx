import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { IntrinsicSemiconductorLab } from './IntrinsicSemiconductorLab';
import { 
  Atom, 
  Flame, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  Compass, 
  Sparkles,
  BookOpen,
  HelpCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';

export const IntrinsicSemiconductorDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Header Badge */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Module 02 • Core Syllabus
          </span>
          <span className="text-xs text-slate-400 font-mono">
            NCERT Class 12 Physics • Chapter 14.3
          </span>
          <span className="text-xs text-cyan-300 font-mono">
            Estimated Study Time: 45 Minutes
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Intrinsic Semiconductors: Electron-Hole Pairs, Bonding, and Carrier Conduction
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-4xl">
          An intrinsic semiconductor is a chemically pure semiconductor crystal devoid of impurity atoms. Learn how tetrahedral covalent bonding, thermal energy excitation, electron-hole generation-recombination dynamics, and carrier mobility govern electrical conductivity in elemental Silicon and Germanium.
        </p>
      </div>

      {/* Section 1: Crystal Structure and Covalent Bonding */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            01
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Crystal Structure and Covalent Bonding in Silicon and Germanium
          </h2>
        </div>

        <p>
          The most prevalent elemental semiconductors in modern physics and electronics are Silicon (<InlineMath math="\text{Si}" />, atomic number <InlineMath math="Z = 14" />) and Germanium (<InlineMath math="\text{Ge}" />, atomic number <InlineMath math="Z = 32" />). Both belong to Group 14 (IV-A) of the periodic table and possess four valence electrons in their outermost shell:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <h4 className="text-sm font-semibold text-cyan-400 mb-1 flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Silicon Electronic Configuration (Z = 14)
            </h4>
            <div className="my-2">
              <BlockMath math="\text{Si}: 1s^2\, 2s^2\, 2p^6\, \mathbf{3s^2\, 3p^2}" />
            </div>
            <p className="text-xs text-slate-400">
              Silicon has 4 valence electrons in the third principal shell (<InlineMath math="n = 3" />). Energy band gap at 300 K: <InlineMath math="E_g \approx 1.12\text{ eV}" />.
            </p>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <h4 className="text-sm font-semibold text-purple-400 mb-1 flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Germanium Electronic Configuration (Z = 32)
            </h4>
            <div className="my-2">
              <BlockMath math="\text{Ge}: 1s^2\, 2s^2\, 2p^6\, 3s^2\, 3p^6\, 3d^{10}\, \mathbf{4s^2\, 4p^2}" />
            </div>
            <p className="text-xs text-slate-400">
              Germanium has 4 valence electrons in the fourth principal shell (<InlineMath math="n = 4" />). Energy band gap at 300 K: <InlineMath math="E_g \approx 0.67\text{ eV}" />.
            </p>
          </div>
        </div>

        <p>
          In a solid crystalline specimen, each atom shares its four valence electrons with four neighboring atoms via <InlineMath math="sp^3" /> hybridized directional orbitals, forming a <strong>diamond cubic lattice</strong> with tetrahedral coordination. Each pair of shared electrons constitutes a stable <strong>covalent bond</strong>. By sharing four pairs, every atom effectively completes an inert octet of electrons in its valence shell.
        </p>

        <div className="bg-[#0B1120] border-l-4 border-cyan-500 p-5 rounded-r-xl">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Behavior at Absolute Zero (<InlineMath math="T = 0\text{ K}" />)
          </h4>
          <p className="text-sm text-slate-300">
            At absolute zero, no thermal energy is available to disrupt the crystal lattice (<InlineMath math="k_B T = 0" />). Every valence electron remains firmly locked within its covalent bond. Consequently:
          </p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-slate-300 font-mono">
            <li>The valence band is completely full of electrons (<InlineMath math="p = 0" />).</li>
            <li>The conduction band is completely empty of electrons (<InlineMath math="n = 0" />).</li>
            <li>No free charge carriers exist anywhere in the bulk crystal.</li>
            <li>Electrical conductivity is exactly zero: <InlineMath math="\sigma = 0" />, <InlineMath math="\rho \to \infty" />.</li>
          </ul>
          <p className="text-xs text-cyan-300 mt-2 font-medium">
            At <InlineMath math="T = 0\text{ K}" />, an intrinsic semiconductor is a perfect electrical insulator!
          </p>
        </div>
      </section>

      {/* Section 2: Thermal Generation of Electron-Hole Pairs */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            02
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Thermal Generation of Electron-Hole Pairs and the Physical Nature of a Hole
          </h2>
        </div>

        <p>
          As the temperature of the crystal is raised above absolute zero (<InlineMath math="T > 0\text{ K}" />), thermal vibrations of the lattice atoms (quantized as phonons) impart energy to the valence electrons. At room temperature (<InlineMath math="T = 300\text{ K}" />), the thermal voltage equivalent is <InlineMath math="k_B T \approx 0.0259\text{ eV}" />. Although the average thermal energy is much less than <InlineMath math="E_g" />, the Maxwell-Boltzmann tail allows a small statistical fraction of valence electrons to gain sufficient kinetic energy to rupture their covalent bonds:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
          <div className="bg-sky-950/20 border border-sky-800/40 p-4 rounded-xl">
            <h4 className="text-sm font-bold text-sky-400 flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4" /> 1. Conduction Electron Creation
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When an electron absorbs energy <InlineMath math="\ge E_g" />, it breaks free from the covalent bond and jumps across the forbidden band gap into the <strong>conduction band</strong>. It can now move randomly through the periodic lattice potential under the influence of an applied electric field as a free charge carrier of negative charge <InlineMath math="-q = -1.602 \times 10^{-19}\text{ C}" />.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-800/40 p-4 rounded-xl">
            <h4 className="text-sm font-bold text-rose-400 flex items-center gap-2 mb-2">
              <Atom className="w-4 h-4" /> 2. Hole (Positive Vacancy) Creation
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The departure of the electron leaves behind a localized empty vacancy in the covalent bond. Because the neutral atom has lost an electron, the local lattice site acquires an effective positive charge of <InlineMath math="+q = +1.602 \times 10^{-19}\text{ C}" />. This unoccupied electronic state in the valence band is designated as a <strong>hole</strong>.
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          The Crucial Physical Mechanism of Hole Conduction
        </h3>
        <p>
          A hole is <strong>not</strong> a physical free particle floating in the crystal; it is a vacant quantum state in an almost filled valence band. When an electric field <InlineMath math="\vec{E}" /> is applied:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            A neighboring bound valence electron in an intact covalent bond can jump into the vacant vacancy without leaving the valence band.
          </li>
          <li>
            This neutralizes the original hole, but simultaneously creates a <em>new hole</em> at the site the electron just vacated.
          </li>
          <li>
            As this process repeats sequentially, the vacancy effectively propagates through the lattice in the direction of the applied electric field <InlineMath math="\vec{E}" />, exactly like a real physical particle with positive charge <InlineMath math="+q" /> and effective mass <InlineMath math="m_h^*" />.
          </li>
        </ol>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/80 my-4">
          <h4 className="text-sm font-semibold text-amber-300 mb-2 flex items-center gap-2">
            <HelpCircle className="w-4 h-4" /> Why is Electron Mobility (<InlineMath math="\mu_e" />) Higher than Hole Mobility (<InlineMath math="\mu_h" />)?
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            In Silicon at 300 K, <InlineMath math="\mu_e \approx 1350\text{ cm}^2/(\text{V}\cdot\text{s})" /> whereas <InlineMath math="\mu_h \approx 480\text{ cm}^2/(\text{V}\cdot\text{s})" /> (a ratio of nearly 3:1). In Germanium, <InlineMath math="\mu_e \approx 3900\text{ cm}^2/(\text{V}\cdot\text{s})" /> while <InlineMath math="\mu_h \approx 1900\text{ cm}^2/(\text{V}\cdot\text{s})" />.
            <br /><br />
            <strong>Physical Reason:</strong> Conduction electrons inhabit quasi-continuous, mostly empty states in the conduction band, allowing them to drift with longer mean free paths and lower effective mass (<InlineMath math="m_e^* < m_h^*" />). Conversely, hole motion requires bound valence electrons to repeatedly tunnel across potential barriers between covalent bonds, encountering severe atomic core scattering and higher effective mass (<InlineMath math="m_h^* > m_e^*" />).
          </p>
        </div>
      </section>

      {/* Section 3: Recombination and Mass Action Law */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            03
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Thermal Equilibrium, Generation-Recombination, and the Law of Mass Action
          </h2>
        </div>

        <p>
          Thermal generation does not continue indefinitely. Alongside thermal pair generation (<InlineMath math="g_{\text{th}}" />), free conduction electrons constantly collide with the lattice and occasionally drop back into empty valence states (holes), releasing energy as a phonon or photon. This process is called <strong>recombination</strong> (<InlineMath math="R_{\text{rec}}" />).
        </p>

        <div className="my-3">
          <BlockMath math="R_{\text{rec}} = r \cdot n \cdot p" />
        </div>

        <p className="text-sm text-slate-300">
          where <InlineMath math="r" /> is the recombination rate constant, <InlineMath math="n" /> is the conduction electron concentration, and <InlineMath math="p" /> is the hole concentration. At steady-state thermal equilibrium, the rate of generation precisely balances the rate of recombination:
        </p>

        <div className="my-3">
          <BlockMath math="g_{\text{th}} = R_{\text{rec}} = r \cdot n \cdot p" />
        </div>

        <p>
          In a pure intrinsic semiconductor, every thermally generated free electron creates exactly one hole. Thus, the electron concentration <InlineMath math="n_e" /> and hole concentration <InlineMath math="n_h" /> are strictly equal to the <strong>intrinsic carrier concentration</strong> <InlineMath math="n_i" />:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-cyan-500/30 my-4 text-center">
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-mono block mb-2">
            Fundamental Condition of Intrinsic Semiconductors
          </span>
          <BlockMath math="n_e = n_h = n_i" />
          <div className="mt-3 text-xs text-slate-400">
            For pure Si at 300 K: <InlineMath math="n_i \approx 1.5 \times 10^{10}\text{ cm}^{-3} = 1.5 \times 10^{16}\text{ m}^{-3}" />.
            <br />
            For pure Ge at 300 K: <InlineMath math="n_i \approx 2.4 \times 10^{13}\text{ cm}^{-3} = 2.4 \times 10^{19}\text{ m}^{-3}" />.
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          The Law of Mass Action
        </h3>
        <p>
          Multiplying the electron and hole concentrations under thermal equilibrium yields the universal <strong>Law of Mass Action</strong>:
        </p>

        <div className="my-3">
          <BlockMath math="n \cdot p = n_i^2" />
        </div>

        <p className="text-sm text-slate-300">
          Statistical thermodynamics shows that the intrinsic carrier concentration depends exponentially on the band gap <InlineMath math="E_g" /> and absolute temperature <InlineMath math="T" />:
        </p>

        <div className="my-3">
          <BlockMath math="n_i(T) = \sqrt{N_C N_V} \exp\left(-\frac{E_g}{2 k_B T}\right) = A \, T^{3/2} \exp\left(-\frac{E_g}{2 k_B T}\right)" />
        </div>

        <p className="text-sm text-slate-300">
          where <InlineMath math="N_C" /> and <InlineMath math="N_V" /> are the effective densities of states in the conduction and valence bands, <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K} = 8.617 \times 10^{-5}\text{ eV/K}" /> is the Boltzmann constant, and <InlineMath math="A" /> is a material constant. Notice the critical factor of <InlineMath math="2" /> in the denominator of the exponent: <InlineMath math="\exp\left(-E_g / 2k_B T\right)" />.
        </p>
      </section>

      {/* Section 4: Current Conduction and Electrical Conductivity */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            04
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Current Conduction, Current Density, and Electrical Conductivity
          </h2>
        </div>

        <p>
          When an external electric field <InlineMath math="\vec{E}" /> is applied across a semiconductor sample:
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-300 ml-2">
          <li>
            Electrons in the conduction band drift opposite to <InlineMath math="\vec{E}" /> with average drift speed <InlineMath math="v_{d,e} = \mu_e E" />.
          </li>
          <li>
            Holes in the valence band drift in the direction of <InlineMath math="\vec{E}" /> with average drift speed <InlineMath math="v_{d,h} = \mu_h E" />.
          </li>
        </ul>

        <p>
          Because negative electrons drifting against <InlineMath math="\vec{E}" /> and positive holes drifting along <InlineMath math="\vec{E}" /> both transfer positive charge in the direction of <InlineMath math="\vec{E}" />, their current contributions <strong>add up</strong>!
        </p>

        <div className="my-3">
          <BlockMath math="I_{\text{total}} = I_e + I_h" />
        </div>

        <p className="text-sm text-slate-300">
          Expressing current in terms of carrier density and cross-sectional area <InlineMath math="A" />:
        </p>

        <div className="my-3">
          <BlockMath math="I_{\text{total}} = q A n_e v_{d,e} + q A n_h v_{d,h} = q A E (n_e \mu_e + n_h \mu_h)" />
        </div>

        <p className="text-sm text-slate-300">
          Dividing by cross-sectional area <InlineMath math="A" /> gives the total current density <InlineMath math="J" />:
        </p>

        <div className="my-3">
          <BlockMath math="J = \frac{I_{\text{total}}}{A} = q (n_e \mu_e + n_h \mu_h) E = \sigma E" />
        </div>

        <p className="text-sm text-slate-300">
          For an intrinsic semiconductor where <InlineMath math="n_e = n_h = n_i" />, the <strong>intrinsic electrical conductivity</strong> <InlineMath math="\sigma_i" /> is:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-emerald-500/40 my-4 text-center shadow-lg shadow-emerald-950/20">
          <span className="text-xs uppercase tracking-wider text-emerald-400 font-mono block mb-2 font-semibold">
            Intrinsic Electrical Conductivity Formula
          </span>
          <BlockMath math="\sigma_i = q \, n_i \, (\mu_e + \mu_h)" />
          <div className="mt-2 text-xs text-slate-400">
            Resistivity: <InlineMath math="\rho_i = \frac{1}{\sigma_i} = \frac{1}{q \, n_i \, (\mu_e + \mu_h)}" />
          </div>
        </div>

        <div className="bg-[#0B1021] p-4 rounded-xl border border-slate-800">
          <h4 className="text-sm font-semibold text-cyan-300 mb-2">
            Why Germanium is a Much Better Conductor than Silicon at 300 K:
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Although Silicon is preferred for manufacturing integrated circuits due to its stable silicon dioxide (<InlineMath math="\text{SiO}_2" />) native passivation layer and higher operating temperature threshold, Germanium's smaller band gap (<InlineMath math="0.67\text{ eV}" /> vs <InlineMath math="1.12\text{ eV}" />) results in an intrinsic carrier concentration <InlineMath math="n_i" /> that is <strong>over 1000 times higher</strong> at room temperature. Combined with higher mobilities (<InlineMath math="\mu_e = 3900" />, <InlineMath math="\mu_h = 1900\text{ cm}^2/\text{V}\cdot\text{s}" />), Germanium exhibits a much higher intrinsic conductivity (<InlineMath math="\approx 2.1\text{ S/m}" />) than Silicon (<InlineMath math="\approx 4.4 \times 10^{-4}\text{ S/m}" />).
          </p>
        </div>
      </section>

      {/* Interactive Simulation 28.02 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            05
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              Virtual Laboratory: Simulation 28.02
            </h2>
            <p className="text-xs text-slate-400">
              Interactive Intrinsic Semiconductor Electron-Hole Dynamics & Conductivity Rig
            </p>
          </div>
        </div>

        <IntrinsicSemiconductorLab />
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

        {/* Example 2.1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 2.1 • Core Quantitative
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Intrinsic Carrier Density & Sample Resistance
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Electrical Resistance and Conductivity of an Intrinsic Silicon Bar
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> An intrinsic silicon crystal bar has a length of <InlineMath math="L = 1.0\text{ cm}" /> and a uniform square cross-section of <InlineMath math="1.0\text{ mm} \times 1.0\text{ mm}" />. At <InlineMath math="T = 300\text{ K}" />, its intrinsic carrier concentration is <InlineMath math="n_i = 1.5 \times 10^{16}\text{ m}^{-3}" />. The mobilities of electrons and holes in silicon are <InlineMath math="\mu_e = 0.135\text{ m}^2/(\text{V}\cdot\text{s})" /> and <InlineMath math="\mu_h = 0.048\text{ m}^2/(\text{V}\cdot\text{s})" /> respectively. Given <InlineMath math="q = 1.6 \times 10^{-19}\text{ C}" />:
            <br />
            (a) Calculate the intrinsic electrical conductivity <InlineMath math="\sigma_i" /> and resistivity <InlineMath math="\rho_i" /> of silicon.
            <br />
            (b) Calculate the electrical resistance <InlineMath math="R" /> of the silicon bar.
            <br />
            (c) If a potential difference of <InlineMath math="V = 5.0\text{ V}" /> is applied across the bar, find the total current flowing through it.
          </p>

          <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono text-slate-300">
            <p className="text-cyan-400 font-bold mb-1">1. Given Parameters:</p>
            <p>• Length: <InlineMath math="L = 1.0\text{ cm} = 1.0 \times 10^{-2}\text{ m}" /></p>
            <p>• Cross-sectional Area: <InlineMath math="A = 1.0\text{ mm} \times 1.0\text{ mm} = 1.0 \times 10^{-6}\text{ m}^2" /></p>
            <p>• Carrier density: <InlineMath math="n_i = 1.5 \times 10^{16}\text{ m}^{-3}" /></p>
            <p>• Mobilities: <InlineMath math="\mu_e = 0.135\text{ m}^2/(\text{V}\cdot\text{s})" />, <InlineMath math="\mu_h = 0.048\text{ m}^2/(\text{V}\cdot\text{s})" /></p>
            <p>• Applied voltage: <InlineMath math="V = 5.0\text{ V}" /></p>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">2. Physical Principle:</h4>
            <p>
              In an intrinsic semiconductor, conduction is mediated concurrently by electrons and holes with <InlineMath math="n = p = n_i" />. Conductivity is given by <InlineMath math="\sigma_i = q n_i (\mu_e + \mu_h)" /> and resistance by Pouillet's law <InlineMath math="R = \rho \frac{L}{A} = \frac{L}{\sigma A}" />.
            </p>

            <h4 className="font-semibold text-white">3. Mathematical Derivation:</h4>
            <p>
              <strong>Part (a): Conductivity:</strong>
            </p>
            <BlockMath math="\mu_e + \mu_h = 0.135 + 0.048 = 0.183\text{ m}^2/(\text{V}\cdot\text{s})" />
            <BlockMath math="\sigma_i = (1.6 \times 10^{-19}\text{ C}) \times (1.5 \times 10^{16}\text{ m}^{-3}) \times (0.183\text{ m}^2/\text{V}\cdot\text{s})" />
            <BlockMath math="\sigma_i = 2.4 \times 10^{-3} \times 0.183 = 4.392 \times 10^{-4}\text{ S/m} \approx 4.4 \times 10^{-4}\text{ \Omega}^{-1}\text{m}^{-1}" />
            <p>Resistivity:</p>
            <BlockMath math="\rho_i = \frac{1}{\sigma_i} = \frac{1}{4.392 \times 10^{-4}} \approx 2277\text{ \Omega}\cdot\text{m}" />

            <p>
              <strong>Part (b): Resistance of the bar:</strong>
            </p>
            <BlockMath math="R = \rho_i \frac{L}{A} = 2277 \times \frac{1.0 \times 10^{-2}\text{ m}}{1.0 \times 10^{-6}\text{ m}^2} = 2277 \times 10^4\text{ \Omega} = 2.28 \times 10^7\text{ \Omega} = 22.8\text{ M\Omega}" />

            <p>
              <strong>Part (c): Total current:</strong>
            </p>
            <BlockMath math="I = \frac{V}{R} = \frac{5.0\text{ V}}{2.277 \times 10^7\text{ \Omega}} \approx 2.20 \times 10^{-7}\text{ A} = 0.220\text{ \mu A}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="\sigma_i = 4.39 \times 10^{-4}\text{ S/m}" /></div>
              <div><InlineMath math="R = 2.28 \times 10^7\text{ \Omega} = 22.8\text{ M\Omega}" /></div>
              <div><InlineMath math="I = 0.22\text{ \mu A}" /></div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Examiner Insight:</strong> Notice the massive resistance (<InlineMath math="22.8\text{ M\Omega}" />) for a small <InlineMath math="1\text{ cm}" /> sample of pure silicon! This proves conclusively why pure intrinsic silicon is useless for constructing practical circuits and necessitates extrinsic doping.
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 2.2 • Carrier Partitioning
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Current Partitioning & Drift Speeds in Germanium
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Ratio of Electron Current to Hole Current and Drift Velocity
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> In an intrinsic Germanium sample at <InlineMath math="300\text{ K}" />, the electron and hole mobilities are <InlineMath math="\mu_e = 0.39\text{ m}^2/(\text{V}\cdot\text{s})" /> and <InlineMath math="\mu_h = 0.19\text{ m}^2/(\text{V}\cdot\text{s})" /> respectively. An external electric field of <InlineMath math="E = 200\text{ V/m}" /> is applied across the crystal.
            <br />
            (a) Find the drift velocity of electrons (<InlineMath math="v_{d,e}" />) and holes (<InlineMath math="v_{d,h}" />).
            <br />
            (b) Calculate the percentage of the total current carried by electrons and by holes.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              Under low electric fields, drift velocity is linear: <InlineMath math="v_d = \mu E" />. Since <InlineMath math="n_e = n_h = n_i" />, the current carried by each species is proportional solely to its mobility:
            </p>
            <BlockMath math="\frac{I_e}{I_{\text{total}}} = \frac{q n_i \mu_e E A}{q n_i (\mu_e + \mu_h) E A} = \frac{\mu_e}{\mu_e + \mu_h}" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Drift Velocities:</strong></p>
            <BlockMath math="v_{d,e} = \mu_e E = 0.39\text{ m}^2/(\text{V}\cdot\text{s}) \times 200\text{ V/m} = 78.0\text{ m/s}" />
            <BlockMath math="v_{d,h} = \mu_h E = 0.19\text{ m}^2/(\text{V}\cdot\text{s}) \times 200\text{ V/m} = 38.0\text{ m/s}" />

            <p><strong>Part (b): Percentage Contributions:</strong></p>
            <BlockMath math="\mu_e + \mu_h = 0.39 + 0.19 = 0.58\text{ m}^2/(\text{V}\cdot\text{s})" />
            <BlockMath math="\text{Electron fraction } f_e = \frac{0.39}{0.58} = 0.6724 \implies 67.24\%" />
            <BlockMath math="\text{Hole fraction } f_h = \frac{0.19}{0.58} = 0.3276 \implies 32.76\%" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="v_{d,e} = 78.0\text{ m/s},\; v_{d,h} = 38.0\text{ m/s}" /></div>
              <div><InlineMath math="I_e = 67.2\%,\; I_h = 32.8\%" /></div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Physical Interpretation:</strong> Even though exactly equal numbers of electrons and holes exist in intrinsic Germanium, electrons carry more than two-thirds (<InlineMath math="67.2\%" />) of the total conduction current!
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 2.3 • IISER Advanced
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Determination of Forbidden Energy Gap <InlineMath math="E_g" />
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Extracting Forbidden Energy Gap from Temperature-Dependent Conductivity
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> The electrical conductivity of an intrinsic semiconductor is measured to be <InlineMath math="\sigma_1 = 2.12\text{ S/m}" /> at temperature <InlineMath math="T_1 = 300\text{ K}" /> and increases to <InlineMath math="\sigma_2 = 52.8\text{ S/m}" /> at <InlineMath math="T_2 = 350\text{ K}" />. Assuming that the temperature dependence of carrier mobilities is negligible compared to the exponential growth of carrier concentration, determine the forbidden energy band gap <InlineMath math="E_g" /> of this semiconductor in electron-volts (<InlineMath math="\text{eV}" />). Given <InlineMath math="k_B = 8.62 \times 10^{-5}\text{ eV/K}" /> and <InlineMath math="\ln(24.9) \approx 3.215" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The electrical conductivity of an intrinsic semiconductor varies with temperature primarily through the intrinsic carrier density <InlineMath math="n_i" />:
            </p>
            <BlockMath math="\sigma(T) \propto \exp\left(-\frac{E_g}{2 k_B T}\right)" />
            <p>
              Taking the ratio of conductivities at temperatures <InlineMath math="T_2" /> and <InlineMath math="T_1" />:
            </p>
            <BlockMath math="\frac{\sigma_2}{\sigma_1} = \exp\left[-\frac{E_g}{2 k_B} \left(\frac{1}{T_2} - \frac{1}{T_1}\right)\right] = \exp\left[\frac{E_g}{2 k_B} \left(\frac{T_2 - T_1}{T_1 T_2}\right)\right]" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p>Taking the natural logarithm of both sides:</p>
            <BlockMath math="\ln\left(\frac{\sigma_2}{\sigma_1}\right) = \frac{E_g}{2 k_B} \left(\frac{T_2 - T_1}{T_1 T_2}\right)" />
            <p>Rearranging for <InlineMath math="E_g" />:</p>
            <BlockMath math="E_g = \frac{2 k_B \, T_1 T_2}{T_2 - T_1} \ln\left(\frac{\sigma_2}{\sigma_1}\right)" />

            <p>Substituting the given numerical values:</p>
            <BlockMath math="\frac{\sigma_2}{\sigma_1} = \frac{52.8}{2.12} \approx 24.906 \implies \ln(24.906) \approx 3.215" />
            <BlockMath math="T_1 T_2 = 300 \times 350 = 105,000\text{ K}^2,\quad T_2 - T_1 = 350 - 300 = 50\text{ K}" />
            <BlockMath math="\frac{T_1 T_2}{T_2 - T_1} = \frac{105,000}{50} = 2100\text{ K}" />
            <BlockMath math="E_g = 2 \times (8.62 \times 10^{-5}\text{ eV/K}) \times 2100\text{ K} \times 3.215" />
            <BlockMath math="E_g = 2 \times 0.18102 \times 3.215 \approx 1.16\text{ eV}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answer
            </h4>
            <div className="font-mono text-sm text-white mt-1">
              <InlineMath math="E_g = 1.16\text{ eV}" /> (Matches the characteristic band gap of crystalline Silicon!)
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Crucial Formula Check:</strong> A common student trap in competitive exams is forgetting the factor of <InlineMath math="2" /> in <InlineMath math="2 k_B T" />. That factor arises because each band gap crossing generates <strong>two</strong> charge carriers (an electron and a hole)!
          </div>
        </div>
      </section>

      {/* Common Traps & Misconceptions */}
      <section className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-amber-950/20 border border-amber-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          IISER IAT Traps and Conceptual Pitfalls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 1: Is a Hole a Real Positron?</strong>
            No! A positron is an antimatter elementary particle with positive charge. A hole is a collective quasiparticle representing an absent electron in the valence band of a crystal lattice. Its mass (<InlineMath math="m_h^*" />) is an effective band structure parameter, not the rest mass of a free particle.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 2: Is the Mass Action Law Only for Pure Crystals?</strong>
            No! The law <InlineMath math="n \cdot p = n_i^2(T)" /> holds for <em>both</em> intrinsic and extrinsic semiconductors, provided the system is in thermal equilibrium. Doping with donors increases <InlineMath math="n" />, which forces <InlineMath math="p" /> to decrease proportionally via recombination so that their product remains fixed at <InlineMath math="n_i^2" />.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 3: Why isn't Carbon (Diamond) a Semiconductor?</strong>
            Carbon is in the same Group 14 as Si and Ge, but its small atomic radius causes tremendous nuclear attraction and tight orbital overlap, resulting in <InlineMath math="E_g \approx 5.4\text{ eV}" />. At 300 K, <InlineMath math="n_i \approx 0" />, making diamond an insulator.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 4: Missing the Factor of 2 in <InlineMath math="E_g / 2k_BT" /></strong>
            In metals or simple excitation, <InlineMath math="\exp(-E/k_BT)" /> is used. But for semiconductors, pair generation requires <InlineMath math="E_g/2" /> per carrier on average, yielding <InlineMath math="n_i \propto \exp(-E_g / 2k_B T)" />.
          </div>
        </div>
      </section>

      {/* Summary Checklist */}
      <section className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          Module 02 Mastery Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>At <InlineMath math="T = 0\text{ K}" />, valence band is full, conduction band is empty; crystal is an ideal insulator.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Thermal energy generates electron-hole pairs concurrently: <InlineMath math="n_e = n_h = n_i" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Law of mass action: <InlineMath math="n \cdot p = n_i^2(T)" /> under thermal equilibrium.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Both electrons and holes contribute to current: <InlineMath math="I = I_e + I_h = q A n_i (\mu_e + \mu_h) E" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Electron mobility exceeds hole mobility (<InlineMath math="\mu_e > \mu_h" />) due to lower effective mass and band state structure.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Conductivity increases exponentially with temperature: negative temperature coefficient of resistance (<InlineMath math="\alpha < 0" />).</span>
          </div>
        </div>
      </section>
    </div>
  );
};
