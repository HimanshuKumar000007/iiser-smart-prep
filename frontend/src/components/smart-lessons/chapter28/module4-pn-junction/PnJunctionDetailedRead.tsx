import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { PnJunctionLab } from './PnJunctionLab';
import { 
  Layers, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles,
  Scale, 
  Info,
  Compass,
  ArrowRight
} from 'lucide-react';

export const PnJunctionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Header Badge */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Module 04 • Core Syllabus
          </span>
          <span className="text-xs text-slate-400 font-mono">
            NCERT Class 12 Physics • Chapter 14.5
          </span>
          <span className="text-xs text-cyan-300 font-mono">
            Estimated Study Time: 55 Minutes
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          The p–n Junction: Depletion Layer, Built-in Field, and Dynamic Equilibrium
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-4xl">
          The p–n junction is the foundational building block of semiconductor electronics. Understand the microscopic competition between carrier diffusion and drift, the creation of the space charge depletion layer, the built-in potential barrier, and the delicate condition of zero net current at thermal dynamic equilibrium.
        </p>
      </div>

      {/* Section 1: Fabrication and Fundamental Conception */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            01
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Physical Conception and Fabrication of a p–n Junction
          </h2>
        </div>

        <p>
          A <strong>p–n junction</strong> is formed when a single, continuous semiconductor single crystal is selectively doped such that one region contains an excess of acceptor impurities (p-type) and the adjacent region contains an excess of donor impurities (n-type). The metallurgical interface where the net acceptor concentration equals the net donor concentration (<InlineMath math="N_A = N_D" />) is called the <strong>metallurgical junction</strong>.
        </p>

        <div className="bg-[#0B1120] border-l-4 border-rose-500 p-5 rounded-r-xl">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Crucial Physical Question: Why Can't We Make a p–n Junction by Mechanically Pressing Two Pieces Together?
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            Students often ask: <em>"Can a p–n junction be constructed by pressing a p-type block against an n-type block?"</em>
            <br /><br />
            <strong>The answer is an emphatic NO!</strong> Even the smoothest mechanically polished surfaces have microscopic surface roughness on the scale of several hundred nanometers (<InlineMath math="> 100\text{ nm}" />), which is vast compared to interatomic lattice spacings (<InlineMath math="\sim 0.3 - 0.5\text{ nm}" />). Furthermore, exposure to air immediately forms an insulating native oxide film (<InlineMath math="\text{SiO}_2" />) and traps air pockets. For quantum tunneling and coherent band structure alignment to occur, the crystal lattice must be <strong>atomically continuous</strong> without interfacial disruption.
            <br /><br />
            Practical junctions are fabricated on a continuous single wafer via <strong>thermal gaseous diffusion</strong>, <strong>ion implantation</strong>, or <strong>molecular beam epitaxy (MBE)</strong>.
          </p>
        </div>
      </section>

      {/* Section 2: Diffusion, Space Charge & Built-in Potential */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            02
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Carrier Diffusion and the Formation of the Depletion Layer
          </h2>
        </div>

        <p>
          The moment a metallurgical junction is established between p-type and n-type silicon, two opposing physical transport processes initiate:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
          <div className="bg-slate-900/70 p-5 rounded-xl border border-rose-500/30">
            <h4 className="text-sm font-bold text-rose-400 flex items-center gap-2 mb-2">
              <ArrowRight className="w-4 h-4" /> 1. Carrier Diffusion (Concentration Gradient)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              In the p-region, hole density is immense (<InlineMath math="p_p \approx N_A \sim 10^{17}\text{ cm}^{-3}" />) while in the n-region it is negligible (<InlineMath math="p_n \approx 10^3\text{ cm}^{-3}" />). Similarly, electron density is massive in the n-region (<InlineMath math="n_n \approx N_D" />) and scarce in the p-region.
              <br /><br />
              This steep concentration gradient compels holes to diffuse from <strong>p-side to n-side</strong>, and electrons to diffuse from <strong>n-side to p-side</strong>. This initial migration creates a <strong>diffusion current</strong> (<InlineMath math="I_{\text{diff}}" />) directed from <strong>p to n</strong>.
            </p>
          </div>

          <div className="bg-slate-900/70 p-5 rounded-xl border border-sky-500/30">
            <h4 className="text-sm font-bold text-sky-400 flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4" /> 2. Space Charge (Depletion) Layer Formation
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              When an electron crosses the junction from n into p, it leaves behind an uncompensated, stationary positive donor ion (<InlineMath math="N_D^+" />) fixed in the n-side lattice.
              <br /><br />
              Similarly, when a hole diffuses from p into n (or an electron recombines with a hole on the p-side), an uncompensated, stationary negative acceptor ion (<InlineMath math="N_A^-" />) is left behind on the p-side.
              <br /><br />
              Because mobile charge carriers recombine and vacate this interfacial zone, it is completely depleted of free electrons and holes! Hence, it is named the <strong>Depletion Layer</strong> (or <strong>Space Charge Region</strong>).
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          The Built-in Electric Field (<InlineMath math="\vec{E}_{\text{bi}}" />) and Barrier Potential (<InlineMath math="V_0" />)
        </h3>
        <p>
          The layer of uncompensated positive ions on the n-side and negative ions on the p-side establishes a powerful internal electric field <InlineMath math="\vec{E}_{\text{bi}}" /> directed from the <strong>n-side toward the p-side</strong> across the depletion layer:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-500/40 my-3 text-center">
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-mono block mb-1">
            Direction of Built-in Electric Field
          </span>
          <span className="text-base font-bold text-white font-mono">
            <InlineMath math="\vec{E}_{\text{bi}} : \text{n-region} \longrightarrow \text{p-region}" />
          </span>
          <p className="text-xs text-slate-300 mt-2">
            This internal field exerts a force that pushes majority holes back into the p-region and majority electrons back into the n-region, vigorously opposing any further diffusion!
          </p>
        </div>

        <p className="text-sm text-slate-300">
          The electrostatic potential difference established across the space charge region is the <strong>barrier potential</strong> (also known as the contact potential or built-in potential, denoted <InlineMath math="V_0" /> or <InlineMath math="V_{\text{bi}}" />):
        </p>

        <div className="my-3">
          <BlockMath math="V_0 = \frac{k_B T}{q} \ln\left(\frac{N_A N_D}{n_i^2}\right) = V_T \ln\left(\frac{N_A N_D}{n_i^2}\right)" />
        </div>

        <p className="text-sm text-slate-300">
          where <InlineMath math="V_T = \frac{k_B T}{q} \approx 25.9\text{ mV}" /> at <InlineMath math="300\text{ K}" />.
          Typical values of <InlineMath math="V_0" /> at room temperature are:
        </p>
        <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 font-mono ml-4">
          <li>For Silicon (<InlineMath math="\text{Si}" />): <InlineMath math="V_0 \approx 0.65\text{ V} - 0.75\text{ V} \approx 0.7\text{ V}" /></li>
          <li>For Germanium (<InlineMath math="\text{Ge}" />): <InlineMath math="V_0 \approx 0.25\text{ V} - 0.35\text{ V} \approx 0.3\text{ V}" /></li>
        </ul>
      </section>

      {/* Section 3: Drift Current and Thermal Dynamic Equilibrium */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            03
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Drift Current and the Condition for Thermal Dynamic Equilibrium
          </h2>
        </div>

        <p>
          While the built-in electric field opposes majority carrier diffusion, it acts in the opposite direction on minority carriers!
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            Within and near the depletion layer, thermal generation continuously produces electron-hole pairs at a constant rate.
          </li>
          <li>
            As soon as an electron is thermally generated in the p-side near the junction, the built-in field <InlineMath math="\vec{E}_{\text{bi}}" /> (directed from n to p) accelerates the electron downhill into the n-region.
          </li>
          <li>
            Similarly, a thermally generated hole in the n-side is swept uphill across the junction into the p-region.
          </li>
        </ul>

        <p>
          This electric-field-driven flow of minority carriers constitutes the <strong>drift current</strong> (<InlineMath math="I_{\text{drift}}" />). Notice that drift current flows from <strong>n-side to p-side</strong>, exactly opposite to diffusion current!
        </p>

        <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-cyan-950/30 border border-cyan-500/40 p-5 rounded-xl my-4">
          <h4 className="text-sm font-bold text-cyan-300 flex items-center gap-2 mb-2">
            <Scale className="w-4 h-4 text-cyan-400" />
            Dynamic Thermal Equilibrium at Zero External Bias (Open-Circuit)
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Initially, the concentration gradient is immense and <InlineMath math="I_{\text{diff}} \gg I_{\text{drift}}" />. As diffusion proceeds, more immobile ions are uncovered, the depletion layer widens, and the built-in field <InlineMath math="\vec{E}_{\text{bi}}" /> grows stronger. The barrier potential rises until:
          </p>
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center font-mono">
            <span className="text-cyan-400 font-bold text-sm block">
              <InlineMath math="I_{\text{diff}} = I_{\text{drift}}" />
            </span>
            <span className="text-white text-xs mt-1 block">
              <InlineMath math="I_{\text{net}} = I_{\text{diff}} - I_{\text{drift}} = 0" />
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            No net current flows through an isolated, unbiased p–n junction. A voltmeter connected across an isolated open-circuit p-n junction reads exactly <strong>0 Volts</strong> because the contact potentials at the metal-semiconductor probes perfectly cancel the built-in potential <InlineMath math="V_0" /> in accordance with the Second Law of Thermodynamics.
          </p>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Depletion Width and Charge Neutrality Equations
        </h3>
        <p className="text-sm text-slate-300">
          The total negative charge in the p-side of the depletion layer must equal the total positive charge in the n-side:
        </p>

        <div className="my-2">
          <BlockMath math="q A N_A x_p = q A N_D x_n \implies N_A x_p = N_D x_n" />
        </div>

        <p className="text-sm text-slate-300">
          where <InlineMath math="x_p" /> is the penetration depth into the p-region, <InlineMath math="x_n" /> is the penetration depth into the n-region, and <InlineMath math="A" /> is the cross-sectional area.
          The total depletion width <InlineMath math="W = x_p + x_n" /> is derived by solving Poisson's equation (<InlineMath math="\frac{d^2 V}{dx^2} = -\frac{\rho}{\varepsilon_s}" />):
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-amber-500/40 my-3 text-center">
          <span className="text-xs uppercase tracking-wider text-amber-400 font-mono block mb-1">
            Total Depletion Layer Width Formula
          </span>
          <BlockMath math="W = \sqrt{\frac{2 \varepsilon_s V_0}{q} \left(\frac{1}{N_A} + \frac{1}{N_D}\right)}" />
          <div className="mt-2 text-xs text-slate-400">
            Typical thickness: <InlineMath math="W \sim 0.1\text{ \mu m} - 1.0\text{ \mu m} = 10^{-7}\text{ m} - 10^{-6}\text{ m}" />
          </div>
        </div>

        <p className="text-sm text-slate-300">
          Since the electric field profile <InlineMath math="E(x)" /> is triangular across the depletion layer, the maximum electric field occurs right at the metallurgical interface (<InlineMath math="x = 0" />):
        </p>

        <div className="my-2">
          <BlockMath math="E_{\text{max}} = \frac{2 V_0}{W}" />
        </div>

        <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
          <strong className="text-cyan-300 block mb-1">Staggering Field Intensity:</strong>
          For <InlineMath math="V_0 = 0.7\text{ V}" /> and <InlineMath math="W = 0.5\text{ \mu m} = 5 \times 10^{-7}\text{ m}" />:
          <BlockMath math="E_{\text{max}} = \frac{2 \times 0.7}{5 \times 10^{-7}} = 2.8 \times 10^6\text{ V/m} = 28\text{ kV/cm}!" />
          This internal electric field is comparable to the dielectric breakdown strength of air (<InlineMath math="\sim 3 \times 10^6\text{ V/m}" />) — existing across a sub-micron slice of silicon!
        </div>
      </section>

      {/* Interactive Simulation 28.04 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 font-bold">
            04
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              Virtual Laboratory: Simulation 28.04
            </h2>
            <p className="text-xs text-slate-400">
              Interactive p–n Junction Formation, Space Charge Depletion & Dynamic Balance Rig
            </p>
          </div>
        </div>

        <PnJunctionLab />
      </section>

      {/* Solved Examples Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
            05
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

        {/* Example 4.1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 4.1 • Core Quantitative
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Built-in Barrier Potential Calculation
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Calculation of Built-in Potential Barrier <InlineMath math="V_0" /> in Silicon
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A silicon p–n junction at temperature <InlineMath math="T = 300\text{ K}" /> has an acceptor doping concentration of <InlineMath math="N_A = 5.0 \times 10^{16}\text{ cm}^{-3}" /> on the p-side and a donor doping concentration of <InlineMath math="N_D = 1.0 \times 10^{16}\text{ cm}^{-3}" /> on the n-side. The intrinsic carrier concentration of silicon at <InlineMath math="300\text{ K}" /> is <InlineMath math="n_i = 1.5 \times 10^{10}\text{ cm}^{-3}" /> and the thermal voltage is <InlineMath math="V_T = \frac{k_B T}{q} = 0.0259\text{ V}" />. Given <InlineMath math="\ln(2.222 \times 10^{12}) \approx 28.43" />:
            <br />
            Calculate the contact potential (built-in barrier potential <InlineMath math="V_0" />) developed across the junction.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The built-in potential barrier represents the electrostatic difference established between the neutral p and n bulk regions:
            </p>
            <BlockMath math="V_0 = V_T \ln\left(\frac{N_A N_D}{n_i^2}\right)" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <BlockMath math="N_A N_D = (5.0 \times 10^{16}\text{ cm}^{-3}) \times (1.0 \times 10^{16}\text{ cm}^{-3}) = 5.0 \times 10^{32}\text{ cm}^{-6}" />
            <BlockMath math="n_i^2 = (1.5 \times 10^{10}\text{ cm}^{-3})^2 = 2.25 \times 10^{20}\text{ cm}^{-6}" />
            <BlockMath math="\frac{N_A N_D}{n_i^2} = \frac{5.0 \times 10^{32}}{2.25 \times 10^{20}} = 2.222 \times 10^{12}" />
            <BlockMath math="\ln\left(\frac{N_A N_D}{n_i^2}\right) = \ln(2.222 \times 10^{12}) \approx 28.43" />
            <BlockMath math="V_0 = 0.0259\text{ V} \times 28.43 \approx 0.736\text{ V}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answer
            </h4>
            <div className="font-mono text-sm text-white mt-1">
              <InlineMath math="V_0 \approx 0.74\text{ V}" /> (Consistent with the canonical 0.7 V knee voltage of silicon diodes!)
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 4.2 • Field & Depletion Width
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Peak Built-in Electric Field Evaluation
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Determination of Maximum Electric Field in Depletion Zone
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A silicon p–n junction diode has a built-in barrier potential of <InlineMath math="V_0 = 0.70\text{ V}" />. Optical beam-induced current measurements show that the total width of the space-charge depletion layer is <InlineMath math="W = 0.40\text{ \mu m}" />.
            <br />
            (a) Assuming a triangular electric field distribution, find the maximum electric field <InlineMath math="E_{\text{max}}" /> inside the junction in <InlineMath math="\text{V/m}" /> and in <InlineMath math="\text{kV/cm}" />.
            <br />
            (b) If an electron is thermally created on the p-side edge of the depletion layer, calculate the electrostatic force acting on it.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The area under the electric field profile equals the total potential barrier: <InlineMath math="\int E\,dx = \frac{1}{2} E_{\text{max}} W = V_0 \implies E_{\text{max}} = \frac{2 V_0}{W}" />. The electrostatic force is <InlineMath math="F = q E" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Peak Electric Field:</strong></p>
            <BlockMath math="W = 0.40\text{ \mu m} = 0.40 \times 10^{-6}\text{ m} = 4.0 \times 10^{-7}\text{ m}" />
            <BlockMath math="E_{\text{max}} = \frac{2 \times 0.70\text{ V}}{4.0 \times 10^{-7}\text{ m}} = 3.5 \times 10^6\text{ V/m}" />
            <BlockMath math="E_{\text{max}} = \frac{3.5 \times 10^6\text{ V/m}}{100\text{ cm/m}} = 3.5 \times 10^4\text{ V/cm} = 35.0\text{ kV/cm}" />

            <p><strong>Part (b): Electrostatic Force:</strong></p>
            <BlockMath math="F = q E_{\text{max}} = (1.60 \times 10^{-19}\text{ C}) \times (3.5 \times 10^6\text{ N/C}) = 5.6 \times 10^{-13}\text{ N}" />
            <p className="text-xs text-slate-400">
              Acceleration of electron (<InlineMath math="m_e = 9.1 \times 10^{-31}\text{ kg}" />):
            </p>
            <BlockMath math="a = \frac{F}{m_e} = \frac{5.6 \times 10^{-13}\text{ N}}{9.1 \times 10^{-31}\text{ kg}} \approx 6.15 \times 10^{17}\text{ m/s}^2!" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="E_{\text{max}} = 3.5 \times 10^6\text{ V/m} = 35\text{ kV/cm}" /></div>
              <div><InlineMath math="F = 5.6 \times 10^{-13}\text{ N}" /> (directed towards n-side)</div>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Example 4.3 • Asymmetric Junction
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Depletion Penetration Depth Ratio (<InlineMath math="p^+" />–<InlineMath math="n" />)
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Asymmetric Doping and One-Sided Depletion Penetration
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> An asymmetric step junction (<InlineMath math="p^+" />–<InlineMath math="n" />) is fabricated such that the p-side is heavily doped with <InlineMath math="N_A = 1.0 \times 10^{18}\text{ cm}^{-3}" /> and the n-side is lightly doped with <InlineMath math="N_D = 1.0 \times 10^{15}\text{ cm}^{-3}" />. If the total depletion layer width is measured to be <InlineMath math="W = 1.001\text{ \mu m}" />:
            <br />
            (a) Find the individual penetration depths <InlineMath math="x_p" /> (into the p-side) and <InlineMath math="x_n" /> (into the n-side).
            <br />
            (b) What percentage of the total depletion layer resides on the lightly doped n-side?
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              Charge neutrality requires: <InlineMath math="q A N_A x_p = q A N_D x_n \implies N_A x_p = N_D x_n" />.
              Therefore, the penetration depths are inversely proportional to doping:
            </p>
            <BlockMath math="\frac{x_n}{x_p} = \frac{N_A}{N_D}" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <BlockMath math="\frac{x_n}{x_p} = \frac{1.0 \times 10^{18}}{1.0 \times 10^{15}} = 1000 \implies x_n = 1000 \, x_p" />
            <p>Total width:</p>
            <BlockMath math="W = x_p + x_n = x_p + 1000 \, x_p = 1001 \, x_p" />
            <BlockMath math="x_p = \frac{W}{1001} = \frac{1.001\text{ \mu m}}{1001} = 0.001\text{ \mu m} = 1.0\text{ nm}" />
            <BlockMath math="x_n = 1000 \times 1.0\text{ nm} = 1000\text{ nm} = 1.000\text{ \mu m}" />
            <p>Percentage in n-region:</p>
            <BlockMath math="\frac{x_n}{W} \times 100\% = \frac{1.000}{1.001} \times 100\% \approx 99.90\%" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="x_p = 1.0\text{ nm} = 0.001\text{ \mu m}" /></div>
              <div><InlineMath math="x_n = 1.000\text{ \mu m}" /></div>
              <div><InlineMath math="99.9\%" /> in lightly doped side</div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Universal Theorem:</strong> In any asymmetric junction (<InlineMath math="p^+" />–<InlineMath math="n" /> or <InlineMath math="n^+" />–<InlineMath math="p" />), the depletion region penetrates almost entirely (<InlineMath math="> 99\%" />) into the <strong>lightly doped side</strong>! This fact is universally leveraged in designing photodiodes, solar cells, and power diodes.
          </div>
        </div>
      </section>

      {/* Traps & Pitfalls */}
      <section className="bg-gradient-to-r from-cyan-950/30 via-slate-900 to-cyan-950/20 border border-cyan-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-cyan-300 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-cyan-400" />
          IISER IAT Traps and Conceptual Pitfalls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 1: Voltmeter across an isolated junction</strong>
            Can you measure <InlineMath math="V_0" /> by putting a high-impedance digital multimeter across an isolated diode? No! The contact potentials between the metal probes and the semiconductor exactly cancel <InlineMath math="V_0" />, yielding 0.00 V. Measuring a non-zero voltage without external energy would violate the 2nd Law of Thermodynamics.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 2: Direction of Built-in Field</strong>
            Students frequently confuse the direction. Immobile positive donor ions reside on the <strong>n-side</strong>, and immobile negative acceptor ions reside on the <strong>p-side</strong>. Therefore, <InlineMath math="\vec{E}_{\text{bi}}" /> points from <strong>n to p</strong>!
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 3: Depletion width dependence on doping</strong>
            Notice the inverse dependence: higher doping (<InlineMath math="N_A, N_D" />) results in a <strong>narrower</strong> depletion layer because fewer atomic layers of uncompensated ions are needed to produce the required barrier potential!
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 4: Equilibrium net current vs individual currents</strong>
            At thermal equilibrium, neither <InlineMath math="I_{\text{diff}}" /> nor <InlineMath math="I_{\text{drift}}" /> is zero. Both are large and active, but they are exactly equal in magnitude and opposite in sign, yielding <InlineMath math="I_{\text{net}} = 0" />.
          </div>
        </div>
      </section>

      {/* Summary Checklist */}
      <section className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          Module 04 Mastery Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Diffusion is driven by carrier concentration gradient; drift is driven by the built-in electric field.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Depletion layer consists exclusively of immobile uncompensated donor (<InlineMath math="+q" />) and acceptor (<InlineMath math="-q" />) ions.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Built-in electric field points from n-side to p-side, opposing majority carrier diffusion.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>At equilibrium: <InlineMath math="I_{\text{diff}} = I_{\text{drift}} \implies I_{\text{net}} = 0" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Barrier potential <InlineMath math="V_0 \approx 0.7\text{ V}" /> for Silicon, <InlineMath math="0.3\text{ V}" /> for Germanium.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
            <span>Space charge neutrality requires <InlineMath math="N_A x_p = N_D x_n" />: depletion penetrates deeper into lightly doped side.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
