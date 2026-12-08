import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { NuclearSizeDensityLab } from './NuclearSizeDensityLab';
import {
  Sparkles,
  Scale,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Zap,
  Info,
  Maximize2
} from 'lucide-react';

interface ModuleProps {
  onNext?: () => void;
  onPrev?: () => void;
}

export const NuclearSizeDensityDetailedRead: React.FC<ModuleProps> = ({ onNext }) => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed">
      {/* Module Title Banner */}
      <header className="rounded-2xl border border-sky-500/20 bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/30 p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            Module 02 • Spatial Dimensions &amp; Nuclear Matter
          </span>
          <span className="text-xs text-slate-400">• The Femtometre Domain &amp; Constant Density</span>
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-white">
          Size of the Nucleus and Universal Nuclear Density
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          How small is the atomic nucleus, and how tightly packed is the matter inside it? Explore Robert Hofstadter&apos;s Nobel-winning electron scattering diffraction experiments, master the empirical radius scaling law (<InlineMath math="R = R_0 A^{1/3}" />), and derive why every nucleus in the universe shares an identical, staggering density of <InlineMath math="2.3 \times 10^{17}\text{ kg/m}^3" />.
        </p>
      </header>

      {/* SECTION 01: Experimental Probing of Nuclear Dimensions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            01
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Experimental Probing of Nuclear Dimensions: From Rutherford to Hofstadter
          </h2>
        </div>
        <p className="text-slate-300">
          Determining the physical size of an atomic nucleus requires a probe whose de Broglie wavelength is smaller than the target object itself (<InlineMath math="\lambda \le R_{\text{nucleus}} \sim 10^{-15}\text{ m}" />). Historically, two distinct experimental methods yielded our understanding:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="font-bold text-amber-400 uppercase tracking-wider">1. Rutherford Alpha Backscattering (Upper Bound)</span>
            <p className="text-slate-300 leading-relaxed">
              When an alpha particle undergoes a head-on collision (<InlineMath math="b = 0" />) with kinetic energy <InlineMath math="K \sim 5.5\text{ MeV}" />, it comes to rest at the distance of closest approach <InlineMath math="r_{\min}" /> purely under electrostatic Coulomb repulsion:
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-amber-300 border border-slate-800">
              <BlockMath math="r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2Ze^2}{K} \sim 10^{-14}\text{ m} \sim 10–40\text{ fm}" />
            </div>
            <p className="text-slate-400">
              Since the alpha particle turned around without penetrating the nuclear surface, Rutherford could only establish an <em>upper limit</em>: <InlineMath math="R_{\text{nucleus}} < r_{\min}" />.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="font-bold text-sky-400 uppercase tracking-wider">2. Hofstadter High-Energy Electron Diffraction (Exact Radius)</span>
            <p className="text-slate-300 leading-relaxed">
              In the 1950s at Stanford, Robert Hofstadter used relativistic electrons accelerated to <InlineMath math="E \approx 400–1000\text{ MeV}" />. Their de Broglie wavelength is:
            </p>
            <div className="rounded-lg bg-slate-950 p-2 font-mono text-[11px] text-sky-300 border border-slate-800">
              <BlockMath math="\lambda = \frac{hc}{E} \approx \frac{1240\text{ MeV}\cdot\text{fm}}{500\text{ MeV}} \approx 2.5\text{ fm}" />
            </div>
            <p className="text-slate-400">
              Because electrons interact solely via the electromagnetic force and do not feel the strong force, they penetrate directly through the nucleus without disruptive nuclear reactions. The resulting diffraction pattern revealed the exact charge distribution and sharp nuclear boundary.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: The Empirical Radius Formula */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            02
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            The Empirical Nuclear Radius Scaling Law: <InlineMath math="R = R_0 A^{1/3}" />
          </h2>
        </div>
        <p className="text-slate-300">
          Fast-electron scattering and fast-neutron scattering experiments across hundreds of stable nuclides established that the effective nuclear radius <InlineMath math="R" /> is directly proportional to the cube root of the mass number <InlineMath math="A" />:
        </p>

        <div className="rounded-xl border border-sky-500/30 bg-slate-900/80 p-5 space-y-4 text-xs">
          <div className="rounded-lg bg-slate-950 p-4 border border-slate-800 font-mono text-center">
            <BlockMath math="R = R_0 A^{1/3}" />
          </div>

          <div className="space-y-2 text-slate-300 text-xs">
            <p>
              Where:
              <br />&bull; <strong className="text-white">R</strong> is the mean equivalent radius of the spherical nuclear charge distribution.
              <br />&bull; <strong className="text-amber-400">A</strong> is the integer mass number (total number of nucleons: protons + neutrons).
              <br />&bull; <strong className="text-sky-400">R₀</strong> is an empirical constant:
            </p>
            <div className="rounded-lg bg-slate-950 p-3 font-mono text-[11px] text-sky-300 border border-slate-800">
              <BlockMath math="R_0 \approx 1.2\text{ fm} = 1.2 \times 10^{-15}\text{ m} \quad (\text{range across experiments: } 1.1\text{ to } 1.3\text{ fm})" />
            </div>
            <p className="text-slate-400">
              <em>Unit Note:</em> The unit of nuclear length is the <strong>femtometre</strong> (<InlineMath math="1\text{ fm} = 10^{-15}\text{ m}" />), also called the <strong>fermi</strong> in honor of Enrico Fermi.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Nuclear Volume and Close-Packing */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            03
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Nuclear Volume Proportionality &amp; Incompressible Packing
          </h2>
        </div>
        <p className="text-slate-300">
          Assuming the nucleus to be approximately spherical with radius <InlineMath math="R" />, its volume <InlineMath math="V" /> is given by:
        </p>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 space-y-3 font-mono text-xs">
          <BlockMath math="V = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi \left(R_0 A^{1/3}\right)^3 = \frac{4}{3}\pi R_0^3 A" />
          <div className="text-center font-bold text-emerald-400 text-sm">
            <BlockMath math="V \propto A" />
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">
            This linear proportionality <InlineMath math="V \propto A" /> reveals a profound physical truth: <strong>each nucleon occupies an approximately constant, fixed volume inside the nucleus</strong>, regardless of whether there are 4 nucleons or 238 nucleons!
          </p>
          <div className="rounded-lg bg-slate-950 p-2.5 border border-slate-800 text-[11px] text-slate-400">
            Volume occupied per nucleon: <InlineMath math="v_0 = \frac{V}{A} = \frac{4}{3}\pi R_0^3 \approx \frac{4}{3}\pi (1.2 \times 10^{-15}\text{ m})^3 \approx 7.24 \times 10^{-45}\text{ m}^3" />.
          </div>
        </div>
      </section>

      {/* SECTION 04: Rigorous Derivation of Universal Nuclear Density */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            04
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Rigorous Derivation: Universal Nuclear Matter Density (<InlineMath math="\rho \approx 2.3 \times 10^{17}\text{ kg/m}^3" />)
          </h2>
        </div>
        <p className="text-slate-300">
          Let us calculate the mass density <InlineMath math="\rho" /> of nuclear matter step-by-step from fundamental principles:
        </p>

        <div className="rounded-xl border border-indigo-500/30 bg-slate-900/80 p-5 space-y-4 text-xs font-mono">
          <div className="space-y-3">
            <div>
              <span className="text-sky-400 font-bold block mb-1">Step 1: Express Total Nuclear Mass</span>
              <p className="text-slate-300 font-sans">
                If <InlineMath math="m_N" /> is the average mass of a nucleon (<InlineMath math="m_N \approx 1.66 \times 10^{-27}\text{ kg}" />), the mass of a nucleus with mass number <InlineMath math="A" /> is:
              </p>
              <BlockMath math="M_{\text{nucleus}} = A \cdot m_N" />
            </div>

            <div>
              <span className="text-sky-400 font-bold block mb-1">Step 2: Substitute Empirical Volume</span>
              <BlockMath math="V_{\text{nucleus}} = \frac{4}{3}\pi R^3 = \frac{4}{3}\pi R_0^3 A" />
            </div>

            <div>
              <span className="text-sky-400 font-bold block mb-1">Step 3: Compute Density and Observe Exact Cancellation</span>
              <BlockMath math="\rho = \frac{M_{\text{nucleus}}}{V_{\text{nucleus}}} = \frac{A \cdot m_N}{\frac{4}{3}\pi R_0^3 A} = \frac{3 m_N}{4\pi R_0^3}" />
              <div className="p-3 bg-indigo-950/40 rounded-lg border border-indigo-500/30 text-indigo-300 font-bold text-center">
                The Mass Number <InlineMath math="A" /> Cancels Out Identically!
              </div>
            </div>

            <div>
              <span className="text-sky-400 font-bold block mb-1">Step 4: Substitute Numerical Constants</span>
              <BlockMath math="\rho = \frac{3 \times (1.6605 \times 10^{-27}\text{ kg})}{4 \times \pi \times (1.2 \times 10^{-15}\text{ m})^3}" />
              <BlockMath math="\rho = \frac{4.9815 \times 10^{-27}\text{ kg}}{2.1715 \times 10^{-44}\text{ m}^3} \approx 2.294 \times 10^{17}\text{ kg/m}^3 \approx 2.3 \times 10^{17}\text{ kg/m}^3" />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 font-sans text-xs">
            <strong className="text-white">Profound Physical Implication: </strong>
            Nuclear density is an intrinsic constant of nature. Whether you examine a microscopic Helium nucleus or a massive Lead or Uranium nucleus, the nuclear matter density is identically <InlineMath math="\approx 2.3 \times 10^{17}\text{ kg/m}^3" />! The only macroscopic objects in the cosmos that achieve this density are <strong>neutron stars</strong>, which are effectively gigantic stellar-mass atomic nuclei held together by gravity.
          </div>
        </div>
      </section>

      {/* SECTION 05: Atomic vs Nuclear Scale Comparison */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-xs font-bold font-mono text-sky-400">
            05
          </span>
          <h2 className="text-xl font-bold text-white tracking-wide">
            Atomic vs. Nuclear Scale: The Great Void of Matter
          </h2>
        </div>
        <p className="text-slate-300">
          Comparing the radius and volume of an entire neutral atom to its central nucleus illustrates why macroscopic solid matter is almost entirely vacuum:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-amber-400 font-bold uppercase tracking-wider font-sans">Linear Dimension Ratio</span>
            <BlockMath math="\frac{R_{\text{atom}}}{R_{\text{nucleus}}} \sim \frac{10^{-10}\text{ m}}{10^{-15}\text{ m}} = 10^5" />
            <p className="text-slate-400 font-sans text-[11px]">
              The atom is <strong>100,000 times wider</strong> than its nucleus.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <span className="text-sky-400 font-bold uppercase tracking-wider font-sans">Volumetric Ratio</span>
            <BlockMath math="\frac{V_{\text{atom}}}{V_{\text{nucleus}}} \sim \left(\frac{R_{\text{atom}}}{R_{\text{nucleus}}}\right)^3 = \left(10^5\right)^3 = 10^{15}" />
            <p className="text-slate-400 font-sans text-[11px]">
              The nuclear core occupies barely <strong>one quadrillionth (<InlineMath math="10^{-15}" />)</strong> of the atomic volume!
            </p>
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
            Interactive Laboratory: Nuclear Radius &amp; Universal Density
          </h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm">
          Experiment with mass numbers across the Periodic Table to verify the cube-root radius scaling law and observe invariant nuclear matter density.
        </p>

        {/* Mount Simulation 27.02 */}
        <NuclearSizeDensityLab />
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

        {/* Example 2.1 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 2.1 • Radius and Volume Ratio of Iron to Helium
            </span>
            <span className="rounded bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              Scaling Laws
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> Calculate the ratio of the nuclear radius and the ratio of the nuclear volume of an Iron nucleus (<InlineMath math="{}^{56}_{26}\text{Fe}" />) to that of an Alpha particle (Helium nucleus, <InlineMath math="{}^{4}_{2}\text{He}" />). Take <InlineMath math="R_0 = 1.2\text{ fm}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Radius Ratio from Cube-Root Law:</p>
              <BlockMath math="\frac{R(\text{Fe})}{R(\text{He})} = \frac{R_0 (56)^{1/3}}{R_0 (4)^{1/3}} = \left(\frac{56}{4}\right)^{1/3} = (14)^{1/3}" />
              <BlockMath math="(14)^{1/3} \approx 2.410" />

              <p className="text-sky-400 font-bold pt-2">2. Volume Ratio from Linear Law:</p>
              <BlockMath math="\frac{V(\text{Fe})}{V(\text{He})} = \left(\frac{R(\text{Fe})}{R(\text{He})}\right)^3 = \frac{A(\text{Fe})}{A(\text{He})} = \frac{56}{4} = 14" />

              <p className="text-sky-400 font-bold pt-2">3. Absolute Radii:</p>
              <BlockMath math="R(\text{He}) = 1.2 \times (4)^{1/3} \approx 1.2 \times 1.5874 \approx 1.905\text{ fm}" />
              <BlockMath math="R(\text{Fe}) = 1.2 \times (56)^{1/3} \approx 1.2 \times 3.8259 \approx 4.591\text{ fm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Radius ratio: <InlineMath math="R(\text{Fe}) / R(\text{He}) = (14)^{1/3} \approx 2.41" /> | Volume ratio: <InlineMath math="V(\text{Fe}) / V(\text{He}) = 14" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 2.2 • Macroscopic Mass of a Teaspoon of Nuclear Matter
            </span>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 text-[11px] font-semibold text-indigo-300">
              Density Realism
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> If a standard culinary teaspoon has a volume of <InlineMath math="V = 5.0\text{ cm}^3 = 5.0 \times 10^{-6}\text{ m}^3" />, what would be the mass of this teaspoon if it were filled with pure nuclear matter of density <InlineMath math="\rho \approx 2.3 \times 10^{17}\text{ kg/m}^3" />? Express the answer in metric tonnes (<InlineMath math="1\text{ tonne} = 1000\text{ kg}" />).
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. Mass Equation:</p>
              <BlockMath math="M = \rho \times V = (2.3 \times 10^{17}\text{ kg/m}^3) \times (5.0 \times 10^{-6}\text{ m}^3)" />
              <BlockMath math="M = 1.15 \times 10^{12}\text{ kg}" />

              <p className="text-sky-400 font-bold pt-2">2. Conversion to Metric Tonnes:</p>
              <BlockMath math="M_{\text{tonnes}} = \frac{1.15 \times 10^{12}\text{ kg}}{10^3\text{ kg/tonne}} = 1.15 \times 10^9\text{ tonnes} = 1.15\text{ Billion Tonnes!}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Mass of 1 teaspoon = <InlineMath math="1.15 \times 10^{12}\text{ kg}" /> (over 1.1 billion metric tonnes, roughly equal to the mass of a massive mountain or thousands of Empire State Buildings combined!).
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold font-mono text-sky-400 uppercase tracking-wider">
              Teaching Example 2.3 • Relativistic Electron Kinetic Energy for Nuclear Resolution
            </span>
            <span className="rounded bg-rose-500/10 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              IISER Wave-Particle
            </span>
          </div>

          <div className="text-xs text-slate-300 space-y-3">
            <p className="font-semibold text-white">
              <strong>Problem:</strong> To resolve the internal spatial structure of a Lead nucleus (<InlineMath math="{}^{208}_{82}\text{Pb}" /> of radius <InlineMath math="R \approx 7.1\text{ fm}" />), an electron beam must have a de Broglie wavelength comparable to <InlineMath math="\lambda = 2.0\text{ fm} = 2.0 \times 10^{-15}\text{ m}" />. Calculate the required momentum and kinetic energy of the electrons in <InlineMath math="\text{MeV}" />.
            </p>

            <div className="rounded-lg bg-slate-950 p-4 space-y-2 font-mono text-slate-300 text-[11px]">
              <p className="text-sky-400 font-bold">1. De Broglie Momentum Relation:</p>
              <BlockMath math="p = \frac{h}{\lambda} \implies p c = \frac{hc}{\lambda} = \frac{1239.84\text{ MeV}\cdot\text{fm}}{2.0\text{ fm}} \approx 620\text{ MeV}" />

              <p className="text-sky-400 font-bold pt-2">2. Relativistic Total Energy:</p>
              <BlockMath math="E = \sqrt{(pc)^2 + (m_e c^2)^2}" />
              <p className="text-slate-400 text-[10px]">
                Since <InlineMath math="m_e c^2 = 0.511\text{ MeV} \ll pc = 620\text{ MeV}" />, the electron is ultra-relativistic:
              </p>
              <BlockMath math="E \approx pc \approx 620\text{ MeV}" />
              <BlockMath math="K = E - m_e c^2 \approx 620\text{ MeV} - 0.511\text{ MeV} \approx 619.5\text{ MeV}" />
            </div>

            {/* Emerald Result Card */}
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-300">
              <div className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Final Verified Results:
              </div>
              <p className="mt-1 font-mono">
                Required electron kinetic energy: <InlineMath math="K \approx 620\text{ MeV}" /> (explaining why synchrotrons/linear accelerators of several hundred MeV were historically required to image atomic nuclei).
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
              <span>Trap 1: The Linear Radius Scaling Fallacy</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Students often instinctively assume that doubling the mass number <InlineMath math="A" /> doubles the radius <InlineMath math="R" />. That is completely false! Radius scales with the cube root: <InlineMath math="R \propto A^{1/3}" />. To double the nuclear radius, the mass number must increase by <InlineMath math="2^3 = 8\times" />!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4" />
              <span>Trap 2: Believing Heavy Nuclei Are Denser</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              In macroscopic chemistry, solid gold (<InlineMath math="19.3\text{ g/cm}^3" />) is far denser than solid aluminum (<InlineMath math="2.7\text{ g/cm}^3" />). In nuclear physics, this intuition fails completely: <strong>the nuclear matter density of aluminum is identical to that of gold</strong> (<InlineMath math="\approx 2.3 \times 10^{17}\text{ kg/m}^3" />).
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 09: Module Summary */}
      <footer className="rounded-2xl border border-sky-500/30 bg-slate-900/90 p-6 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
          <Sparkles className="h-5 w-5" />
          <span>Module 02 Synthesis: Incompressible Nuclear Matter</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Nuclei behave like droplets of an incompressible liquid where radius expands as <InlineMath math="R = R_0 A^{1/3}" /> and nuclear density remains universally locked at <InlineMath math="2.3 \times 10^{17}\text{ kg/m}^3" />. But when nucleons pack together into this droplet, why is the mass of the droplet strictly LESS than the sum of its individual constituent parts? In Module 03, we explore Einstein&apos;s mass-energy equivalence, derive the mass defect, and decode the iconic Binding Energy per Nucleon curve.
        </p>

        {onNext && (
          <div className="flex justify-end pt-3 border-t border-slate-800">
            <button
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-600/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Mass Defect &amp; Nuclear Binding Energy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
export default NuclearSizeDensityDetailedRead;
