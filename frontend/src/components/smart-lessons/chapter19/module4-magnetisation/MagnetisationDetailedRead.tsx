import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { BHMIntensityLab } from './BHMIntensityLab';
import {
  Cpu,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  Split,
  Zap,
  Info
} from 'lucide-react';

export const MagnetisationDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 04 • Macroscopic Media Theory
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 10 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Magnetisation and Magnetic Intensity
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Unravelling the triple vector triumvirate <InlineMath math="\vec{B}" />, <InlineMath math="\vec{H}" />, and <InlineMath math="\vec{M}" />: microscopic atomic dipoles, bound surface currents, magnetic susceptibility <InlineMath math="\chi_m" />, and permeability relations for the IISER Aptitude Test.
        </p>
      </section>

      {/* Section 01: Microscopic Origins */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Cpu className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: Microscopic Atomic Origins of Magnetism</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          At the atomic level, all macroscopic magnetic phenomena originate from the movement and intrinsic properties of subatomic charges—predominantly electrons. Within any atom, an electron generates magnetic dipole moments through two distinct quantum mechanisms:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">
              1. Orbital Magnetic Dipole Moment (<InlineMath math="\vec{\mu}_L" />)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              As an electron circles the nucleus in an atomic orbital, its motion constitutes a microscopic electric current loop of area <InlineMath math="A" />, generating an orbital dipole moment <InlineMath math="\vec{\mu}_L = -\frac{e}{2m_e}\vec{L}" />.
            </p>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-emerald-400 font-heading">
              2. Spin Magnetic Dipole Moment (<InlineMath math="\vec{\mu}_S" />)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Electrons possess an intrinsic quantum mechanical spin angular momentum <InlineMath math="\vec{S}" />. This gives rise to an intrinsic spin magnetic dipole moment <InlineMath math="\vec{\mu}_S = -g_s \frac{e}{2m_e}\vec{S} \approx -\frac{e}{m_e}\vec{S}" />.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          In most elements, electron spins and orbital orbits pair up in opposing directions within filled shells, resulting in zero net magnetic dipole moment per atom. In paramagnetic and ferromagnetic elements, unfilled shells leave residual, permanent uncompensated atomic magnetic moments.
        </p>
      </section>

      {/* Section 02: Magnetisation Vector M */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>02. The Magnetisation Vector (<InlineMath math="\vec{M}" />)</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In an unmagnetized sample, the permanent atomic dipoles are randomly oriented due to thermal agitation, so their vector sum over any macroscopic volume averages to zero. When an external magnetic field is applied, these atomic dipoles experience torque and tend to align with the field.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <div className="text-center">
            <BlockMath math="\vec{M} = \frac{\sum \vec{m}_{\text{atomic}}}{V} = \frac{\vec{m}_{\text{net}}}{V}" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300 text-center">
            <strong className="text-white">Definition:</strong> The <strong className="text-amber-400">Magnetisation vector <InlineMath math="\vec{M}" /></strong> is the net vector magnetic dipole moment per unit volume of the material.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold block">SI Unit of Magnetisation (<InlineMath math="M" />):</span>
              <span className="text-white">Ampere per meter (<InlineMath math="\text{A/m}" /> or <InlineMath math="\text{A}\cdot\text{m}^{-1}" />)</span>
              <p className="text-[10px] text-slate-400 mt-0.5"><InlineMath math="\text{Unit: } \frac{\text{A}\cdot\text{m}^2}{\text{m}^3} = \frac{\text{A}}{\text{m}}" /></p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-cyan-400 font-bold block">Dimensions:</span>
              <span className="text-white">[L⁻¹ I]</span>
              <p className="text-[10px] text-slate-400 mt-0.5">Identical dimension to Magnetic Intensity <InlineMath math="H" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 & 04: Magnetic Intensity H & Constitutive Relation */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>03. Magnetic Intensity (<InlineMath math="\vec{H}" />) & The Fundamental Constitutive Relation</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          To separate the effects of external macroscopic currents from the microscopic magnetic response of the material itself, physicists introduce the auxiliary vector field <strong className="text-white">Magnetic Intensity (<InlineMath math="\vec{H}" />)</strong>.
        </p>

        <div className="space-y-4">
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3 text-xs sm:text-sm">
            <h3 className="font-bold text-amber-400 font-heading text-sm">
              The Fundamental B-H-M Constitutive Relation:
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Inside any magnetic material, the total magnetic flux density <InlineMath math="\vec{B}" /> is the linear superposition of two physical contributions:
              <br />
              1. The field created by external <strong className="text-cyan-400">free currents</strong> (<InlineMath math="\mu_0 \vec{H}" />).
              <br />
              2. The field created by internal atomic <strong className="text-amber-400">bound magnetization currents</strong> (<InlineMath math="\mu_0 \vec{M}" />).
            </p>
            <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-center">
              <BlockMath math="\vec{B} = \mu_0 (\vec{H} + \vec{M})" />
              <BlockMath math="\vec{H} = \frac{\vec{B}}{\mu_0} - \vec{M}" />
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              Note: Both <InlineMath math="\vec{H}" /> and <InlineMath math="\vec{M}" /> share the SI unit of <strong className="text-white">Ampere per meter (<InlineMath math="\text{A/m}" />)</strong>, whereas <InlineMath math="\vec{B}" /> has the SI unit of <strong className="text-white">Tesla (<InlineMath math="\text{T}" />)</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Susceptibility and Permeability */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Split className="w-5 h-5 text-amber-400" />
          <span>04. Magnetic Susceptibility (<InlineMath math="\chi_m" />) and Permeability Relations</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          For linear, isotropic, and homogeneous media, the induced magnetisation <InlineMath math="\vec{M}" /> is directly proportional to the applied magnetic intensity <InlineMath math="\vec{H}" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <div className="text-center">
            <BlockMath math="\vec{M} = \chi_m \vec{H} \implies \chi_m = \frac{M}{H}" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300">
            where <InlineMath math="\chi_m" /> (Greek letter chi) is the <strong className="text-amber-400">magnetic susceptibility</strong> of the material. Because <InlineMath math="M" /> and <InlineMath math="H" /> have identical units (<InlineMath math="\text{A/m}" />), <strong className="text-white"><InlineMath math="\chi_m" /> is a dimensionless pure number</strong>!
          </p>

          <div className="border-t border-slate-800 pt-3 space-y-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-wider font-mono">
              Derivation of Relative Permeability (<InlineMath math="\mu_r" />):
            </h4>
            <p className="text-xs text-slate-300">
              Substitute <InlineMath math="\vec{M} = \chi_m \vec{H}" /> into the constitutive relation:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\vec{B} = \mu_0 (\vec{H} + \chi_m \vec{H}) = \mu_0 (1 + \chi_m) \vec{H}" />
              <BlockMath math="\vec{B} = \mu \vec{H} = \mu_0 \mu_r \vec{H}" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-center font-mono text-xs">
              <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-amber-300 font-bold">
                <InlineMath math="\mu_r = 1 + \chi_m \quad (\text{Dimensionless})" />
              </div>
              <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-cyan-300 font-bold">
                <InlineMath math="\mu = \mu_0 \mu_r = \mu_0(1 + \chi_m) \quad (\text{H/m or T}\cdot\text{m/A})" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Bound Currents vs Free Currents */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Info className="w-5 h-5 text-amber-400" />
          <span>05. Bound Currents vs Free Currents: The Physical Essence</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-cyan-400 font-heading">Free Currents (<InlineMath math="I_{\text{free}}" />):</h3>
            <p className="text-slate-300 leading-relaxed">
              These are physical conduction currents flowing through wires, battery circuits, and solenoid coils via mobile valence electrons. Free currents are the direct source of <InlineMath math="\vec{H}" />:
            </p>
            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-center font-mono">
              <BlockMath math="\oint \vec{H} \cdot d\vec{\ell} = I_{\text{free, enclosed}}" />
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="font-bold text-amber-400 font-heading">Bound Currents (<InlineMath math="I_{\text{bound}}" />):</h3>
            <p className="text-slate-300 leading-relaxed">
              These are macroscopic currents arising from millions of microscopic atomic electron loops that align inside the magnetized material. On the outer cylindrical surface of a magnetized bar, these uncancelled loops create a bound surface current density:
            </p>
            <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 text-center font-mono">
              <BlockMath math="K_b = M \quad (\text{or } \vec{K}_b = \vec{M} \times \hat{n})" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Cpu className="w-5 h-5 text-amber-400" />
          <span>06. Interactive Physics Simulation: B-H-M Laboratory</span>
        </h2>
        <BHMIntensityLab />
      </section>

      {/* Section 08: Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>07. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Complete, mathematically rigorous instructional demonstrations adhering to the mandatory 8-part pedagogical architecture.
          </p>
        </div>

        {/* Example 4.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 4.1 • Toroid with Iron Core: Evaluating H, M, and B
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Core Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A toroidal ring has a mean radius of <InlineMath math="r_m = 20.0\text{ cm}" /> and is uniformly wound with <InlineMath math="N = 500" /> turns of wire carrying a current of <InlineMath math="I = 2.00\text{ A}" />. The core of the toroid is composed of a ferromagnetic iron alloy whose magnetic susceptibility under these operating conditions is <InlineMath math="\chi_m = 999" />. Determine:
                <br />
                (a) The magnetic intensity <InlineMath math="H" /> within the core.
                <br />
                (b) The magnetisation <InlineMath math="M" /> induced in the iron.
                <br />
                (c) The total magnetic flux density <InlineMath math="B" /> inside the core.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Mean radius: <InlineMath math="r_m = 20.0\text{ cm} = 0.200\text{ m}" /></li>
                <li>Circumference of mean path: <InlineMath math="L = 2\pi r_m = 2\pi (0.200\text{ m}) = 0.400\pi\text{ m}" /></li>
                <li>Turns count: <InlineMath math="N = 500" /></li>
                <li>Current: <InlineMath math="I = 2.00\text{ A}" /></li>
                <li>Magnetic susceptibility: <InlineMath math="\chi_m = 999" /></li>
                <li>Vacuum permeability: <InlineMath math="\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                By Ampere’s circuital law for <InlineMath math="\vec{H}" />, <InlineMath math="\oint \vec{H}\cdot d\vec{\ell} = H (2\pi r_m) = N I \implies H = \frac{NI}{2\pi r_m}" />. The magnetisation is <InlineMath math="M = \chi_m H" />. The total flux density is <InlineMath math="B = \mu_0(H + M) = \mu_0(1 + \chi_m)H = \mu_0 \mu_r H" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="H = \frac{N I}{2\pi r_m}, \quad M = \chi_m H, \quad \mu_r = 1 + \chi_m = 1000, \quad B = \mu_0 \mu_r H" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="H = \frac{500 \times 2.00\text{ A}}{2\pi \times 0.200\text{ m}} = \frac{1000}{0.400\pi} = \frac{2500}{\pi} \approx 795.77\text{ A/m}" /></div>
                <div><InlineMath math="M = 999 \times 795.77\text{ A/m} \approx 7.9497 \times 10^5\text{ A/m} \approx 7.95 \times 10^5\text{ A/m}" /></div>
                <div><InlineMath math="B = (4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}) \times 1000 \times \left(\frac{2500}{\pi}\text{ A/m}\right)" /></div>
                <div><InlineMath math="B = 4\pi \times 10^{-7} \times 10^3 \times \frac{2500}{\pi} = 4 \times 10^{-4} \times 2500 = 1.000\text{ T}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Magnetic Intensity: <InlineMath math="H = 7.96 \times 10^2\text{ A/m} = 796\text{ A/m}" />
                <br />
                (b) Magnetisation: <InlineMath math="M = 7.95 \times 10^5\text{ A/m}" />
                <br />
                (c) Total Flux Density: <InlineMath math="B = 1.00\text{ T}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Without the iron core, the vacuum flux density would be only <InlineMath math="B_0 = \mu_0 H = 4\pi \times 10^{-7} \times 795.8 \approx 0.001\text{ T}" /> (1 mT). The presence of the ferromagnetic core magnifies the flux density by a factor of <InlineMath math="\mu_r = 1000" />, reaching a massive <InlineMath math="1.00\text{ T}" />. This demonstrates why transformer and electromagnet cores employ high-permeability ferromagnets.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 4.2 • Solenoid with Aluminum Core: Determining Induced M
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A long solenoid of length <InlineMath math="1.00\text{ m}" /> has <InlineMath math="1000" /> turns per meter and carries a steady current of <InlineMath math="1.50\text{ A}" />. An aluminum rod of magnetic susceptibility <InlineMath math="\chi_m = +2.20 \times 10^{-5}" /> is inserted into the bore of the solenoid.
                <br />
                (a) Calculate the magnetic intensity <InlineMath math="H" /> inside the solenoid.
                <br />
                (b) Calculate the magnetisation <InlineMath math="M" /> in the aluminum.
                <br />
                (c) Find the percentage increase in the total magnetic flux density <InlineMath math="B" /> compared to the empty solenoid.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Turns density: <InlineMath math="n = 1000\text{ turns/m}" /></li>
                <li>Current: <InlineMath math="I = 1.50\text{ A}" /></li>
                <li>Susceptibility: <InlineMath math="\chi_m = +2.20 \times 10^{-5}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                Inside an ideal long solenoid, the magnetic intensity depends exclusively on the free conduction current turns density: <InlineMath math="H = nI" />. Magnetisation is <InlineMath math="M = \chi_m H" />. The percentage increase in flux density is <InlineMath math="\frac{B - B_0}{B_0} \times 100\% = \frac{\mu_0(1+\chi_m)H - \mu_0 H}{\mu_0 H} \times 100\% = \chi_m \times 100\%" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation & 5. Step 3 — Substitution:</strong>
              <div className="py-1">
                <BlockMath math="H = n I = (1000\text{ m}^{-1}) \times (1.50\text{ A}) = 1500\text{ A/m}" />
                <BlockMath math="M = \chi_m H = (2.20 \times 10^{-5}) \times (1500\text{ A/m}) = 0.0330\text{ A/m}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\text{Percentage increase} = \chi_m \times 100\% = 2.20 \times 10^{-5} \times 100\% = 0.0022\%" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Magnetic Intensity: <InlineMath math="H = 1500\text{ A/m}" />
                <br />
                (b) Magnetisation: <InlineMath math="M = 0.0330\text{ A/m} = 3.30 \times 10^{-2}\text{ A/m}" />
                <br />
                (c) Percentage Increase in B: <InlineMath math="\Delta B / B_0 = 0.0022\%" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Because paramagnetic susceptibilities are tiny (<InlineMath math="\sim 10^{-5}" />), inserting aluminum creates an almost imperceptible boost to the magnetic field. <InlineMath math="B" /> is essentially identical to its vacuum value <InlineMath math="B_0" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 4.3 • Bound Surface Current on a Cylindrical Magnet
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Vector Current
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A solid cylindrical bar magnet of radius <InlineMath math="R = 2.00\text{ cm}" /> and length <InlineMath math="L = 15.0\text{ cm}" /> possesses a uniform axial magnetisation of <InlineMath math="M = 4.50 \times 10^5\text{ A/m}" /> directed along its cylindrical axis (<InlineMath math="+\hat{k}" />).
                <br />
                (a) Determine the surface bound current density <InlineMath math="K_b" /> circulating on the curved cylindrical mantle.
                <br />
                (b) Calculate the total effective bound current <InlineMath math="I_{\text{bound}}" /> flowing around the cylinder mantle.
                <br />
                (c) Compute the total magnetic dipole moment <InlineMath math="m" /> of the bar magnet using this bound current model and verify it against <InlineMath math="m = M \cdot V" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Cylinder radius: <InlineMath math="R = 2.00\text{ cm} = 0.0200\text{ m}" /></li>
                <li>Cylinder length: <InlineMath math="L = 15.0\text{ cm} = 0.150\text{ m}" /></li>
                <li>Magnetisation: <InlineMath math="\vec{M} = 4.50 \times 10^5 \hat{k}\text{ A/m}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                The surface bound current density on the curved boundary is given by <InlineMath math="\vec{K}_b = \vec{M} \times \hat{n}" />, where <InlineMath math="\hat{n}" /> is the unit normal pointing radially outward. The total bound current encircling the cylinder along its length <InlineMath math="L" /> is <InlineMath math="I_{\text{bound}} = K_b \cdot L" />. The dipole moment of this effective solenoid is <InlineMath math="m = I_{\text{bound}} \cdot (\pi R^2)" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="K_b = M = 4.50 \times 10^5\text{ A/m}, \quad I_{\text{bound}} = K_b \cdot L" />
                <BlockMath math="m = I_{\text{bound}} \cdot A = (M \cdot L) \cdot (\pi R^2) = M \cdot (\pi R^2 L) = M \cdot V" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="I_{\text{bound}} = (4.50 \times 10^5\text{ A/m}) \times (0.150\text{ m}) = 67,500\text{ A} = 67.5\text{ kA}" /></div>
                <div><InlineMath math="V = \pi R^2 L = \pi \times (0.0200)^2 \times 0.150 = \pi \times 0.000400 \times 0.150 = 1.885 \times 10^{-4}\text{ m}^3" /></div>
                <div><InlineMath math="m = (4.50 \times 10^5\text{ A/m}) \times (1.885 \times 10^{-4}\text{ m}^3) = 84.82\text{ A}\cdot\text{m}^2" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Bound Surface Current Density: <InlineMath math="K_b = 4.50 \times 10^5\text{ A/m}" /> (circulating azimuthal current)
                <br />
                (b) Total Bound Current: <InlineMath math="I_{\text{bound}} = 6.75 \times 10^4\text{ A} = 67.5\text{ kA}" />
                <br />
                (c) Magnetic Dipole Moment: <InlineMath math="m = 84.8\text{ A}\cdot\text{m}^2" />, perfectly matching <InlineMath math="M \cdot V" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                A uniformly magnetized cylinder is completely indistinguishable from a solenoid carrying <InlineMath math="67.5\text{ kA}" /> of circulating surface current. The internal atomic currents cancel out everywhere in the volume, leaving only the uncancelled surface layer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>08. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Confusing Magnetic Field (B) with Magnetic Intensity (H)
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Students frequently mix up <InlineMath math="B" /> and <InlineMath math="H" />. Remember: <InlineMath math="H" /> is measured in <InlineMath math="\text{A/m}" /> and is governed strictly by external conduction currents (<InlineMath math="\oint \vec{H}\cdot d\vec{\ell} = I_{\text{free}}" />). <InlineMath math="B" /> is measured in Tesla (<InlineMath math="\text{T}" />) and represents the true, total force-exerting field (<InlineMath math="\vec{F} = q(\vec{v}\times\vec{B})" />). They are related by <InlineMath math="\vec{B} = \mu_0(\vec{H} + \vec{M})" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Thinking Magnetic Susceptibility Has Units
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Because <InlineMath math="\chi_m = M / H" />, and both <InlineMath math="M" /> and <InlineMath math="H" /> have units of <InlineMath math="\text{A/m}" />, susceptibility is a <strong className="text-amber-300">dimensionless pure scalar</strong>. Only absolute permeability <InlineMath math="\mu" /> has units (<InlineMath math="\text{H/m}" /> or <InlineMath math="\text{T}\cdot\text{m/A}" />).
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Summary */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Module 04 Key Takeaway Summary</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Magnetisation vector: <InlineMath math="\vec{M} = \frac{\vec{m}_{\text{net}}}{V}" /> (<InlineMath math="\text{A/m}" />).</li>
          <li>Constitutive relation: <InlineMath math="\vec{B} = \mu_0 (\vec{H} + \vec{M})" /> (<InlineMath math="\text{T}" />).</li>
          <li>Magnetic intensity: <InlineMath math="\vec{H} = \frac{\vec{B}}{\mu_0} - \vec{M}" /> (<InlineMath math="\text{A/m}" />).</li>
          <li>Magnetic susceptibility: <InlineMath math="\chi_m = M / H" /> (dimensionless).</li>
          <li>Relative permeability: <InlineMath math="\mu_r = 1 + \chi_m" /> and <InlineMath math="\mu = \mu_0 \mu_r" />.</li>
          <li>Bound surface current density: <InlineMath math="K_b = M" />.</li>
        </ul>
      </section>
    </article>
  );
};
