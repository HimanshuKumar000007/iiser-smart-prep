import React from 'react';
import {
  Zap,
  Activity,
  Flame,
  ShieldCheck,
  Compass,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  TrendingDown,
  Layers,
  ArrowRight
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { EmWavesLab } from './EmWavesLab';

export const EmWavesDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
          <span>Module 02</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 8</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Electromagnetic Waves — Generation, Propagation & Energy
        </h1>
        <p className="mt-3 text-slate-300 text-sm md:text-base max-w-2xl">
          Discover how coupled, oscillating electric and magnetic fields decouple from electric charges to form self-sustaining transverse waves traveling through the vacuum of space, derive the wave equation and speed of light from Maxwell’s equations, and master Poynting energy flow and radiation pressure.
        </p>
      </div>

      {/* SECTION 01: How Maxwell Predicted Electromagnetic Waves */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            01
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            How Maxwell Predicted Electromagnetic Waves
          </h2>
        </div>

        <p>
          Before 1865, electricity, magnetism, and optics were regarded as three entirely independent branches of physics. James Clerk Maxwell forged their unification by noticing an astonishing reciprocal symmetry in the fundamental field laws:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase">1. Faraday's Law of Induction</span>
            <BlockMath math="\oint \vec{E} \cdot d\vec{l} = -\frac{d\Phi_B}{dt}" />
            <p className="text-xs text-slate-300">
              A <strong>time-varying magnetic field</strong> generates a spatially circulating <strong>electric field</strong>.
            </p>
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase">2. Ampère–Maxwell Law</span>
            <BlockMath math="\oint \vec{B} \cdot d\vec{l} = \mu_0 \varepsilon_0 \frac{d\Phi_E}{dt}" />
            <p className="text-xs text-slate-300">
              A <strong>time-varying electric field</strong> generates a spatially circulating <strong>magnetic field</strong>.
            </p>
          </div>
        </div>

        <p>
          Maxwell reasoned: what happens in empty space free of all electric charges and currents?
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-cyan-500/30 text-center space-y-2">
          <span className="text-xs uppercase font-bold text-cyan-400">The Self-Sustaining Regenerative Cycle</span>
          <p className="text-xs sm:text-sm text-slate-200">
            A changing electric field produces a changing magnetic field <InlineMath math="\longrightarrow" /> which in turn produces a changing electric field <InlineMath math="\longrightarrow" /> which in turn produces a changing magnetic field...
          </p>
          <p className="text-xs text-slate-400">
            Neither field can exist without the other in dynamic states! This coupled, self-perpetuating disturbance decouples completely from the source charges and propagates outward through space as an <strong>Electromagnetic Wave</strong>.
          </p>
        </div>

        <p className="text-xs text-slate-400">
          In 1887, German physicist <strong>Heinrich Hertz</strong> experimentally generated and detected these waves using spark-gap oscillators, vindicating Maxwell's theory and establishing that visible light is an electromagnetic wave.
        </p>
      </section>

      {/* SECTION 02: Production of Electromagnetic Waves */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            02
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Production of Electromagnetic Waves by Accelerating Charges
          </h2>
        </div>

        <p>
          How are electromagnetic waves physically generated? Consider the three motion states of an electric charge:
        </p>

        <div className="space-y-3">
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs sm:text-sm flex items-start gap-3">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-mono font-bold shrink-0">State 1</span>
            <div>
              <strong className="text-white">Static Charge (<InlineMath math="v = 0, a = 0" />):</strong> Produces only a static electrostatic field (<InlineMath math="\vec{E}" />) that falls off as <InlineMath math="1/r^2" />. No magnetic field (<InlineMath math="\vec{B} = 0" />). Zero radiation.
            </div>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs sm:text-sm flex items-start gap-3">
            <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300 font-mono font-bold shrink-0">State 2</span>
            <div>
              <strong className="text-white">Charge in Uniform Motion (<InlineMath math="v = \text{const}, a = 0" />):</strong> Produces a steady conduction current, creating a static magnetic field (<InlineMath math="\vec{B}" />) along with <InlineMath math="\vec{E}" />. Energy remains tethered to the moving charge. Zero radiation.
            </div>
          </div>

          <div className="bg-slate-900/90 p-3.5 rounded-xl border border-cyan-500/30 text-xs sm:text-sm flex items-start gap-3">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono font-bold shrink-0">State 3</span>
            <div>
              <strong className="text-white">Accelerating Charge (<InlineMath math="a = \frac{dv}{dt} \neq 0" />):</strong> The electric field lines develop sharp kinks that peel away from the charge. <strong>Accelerating charges radiate electromagnetic energy!</strong>
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          The prototypical generator is an <strong>oscillating electric dipole</strong>: a charge executing simple harmonic motion at frequency <InlineMath math="\nu" /> along an antenna. The dipole moment oscillates as <InlineMath math="p(t) = p_0 \sin(2\pi\nu t)" />, launching electromagnetic waves into space at the exact same frequency <InlineMath math="\nu" />.
        </p>
      </section>

      {/* SECTION 03: Mathematical Representation of an EM Wave */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            03
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Mathematical Representation of a Plane EM Wave
          </h2>
        </div>

        <p>
          Consider a linearly polarized sinusoidal electromagnetic plane wave propagating in vacuum along the positive <InlineMath math="x" />-axis. We choose the electric field to oscillate parallel to the <InlineMath math="y" />-axis:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-cyan-500/30 space-y-3">
          <BlockMath math="\vec{E}(x,t) = E_y(x,t)\,\hat{j} = E_0 \sin(kx - \omega t)\,\hat{j}" />
          <BlockMath math="\vec{B}(x,t) = B_z(x,t)\,\hat{k} = B_0 \sin(kx - \omega t)\,\hat{k}" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Where the wave kinematics symbols are defined as:
        </p>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1 list-disc list-inside">
          <li><InlineMath math="E_0, B_0" />: Peak amplitudes of electric and magnetic fields.</li>
          <li><InlineMath math="k = \frac{2\pi}{\lambda}" />: Propagation wave number (SI unit: <InlineMath math="\text{rad/m}" />).</li>
          <li><InlineMath math="\omega = 2\pi f" />: Angular frequency (SI unit: <InlineMath math="\text{rad/s}" />).</li>
          <li><InlineMath math="kx - \omega t" />: Instantaneous phase of the wave.</li>
        </ul>

        <div className="bg-gradient-to-r from-blue-950/40 to-slate-900 p-4 rounded-xl border border-blue-500/30 space-y-2 text-xs md:text-sm">
          <div className="flex items-center gap-2 text-blue-400 font-semibold">
            <Lightbulb className="w-4 h-4" />
            Rigorous Proof of Transverse Nature:
          </div>
          <p className="text-slate-300">
            By Gauss's law in charge-free space, <InlineMath math="\nabla \cdot \vec{E} = 0 \implies \frac{\partial E_x}{\partial x} + \frac{\partial E_y}{\partial y} + \frac{\partial E_z}{\partial z} = 0" />. For a plane wave depending only on <InlineMath math="x" />, this implies <InlineMath math="\frac{\partial E_x}{\partial x} = 0" />. Thus, any longitudinal field component <InlineMath math="E_x" /> must be constant in space, meaning no wave oscillation can exist along the direction of propagation!
          </p>
          <p className="text-emerald-300 font-semibold">
            Therefore: <InlineMath math="\vec{E} \perp \hat{k}" /> and <InlineMath math="\vec{B} \perp \hat{k}" />. Electromagnetic waves are strictly <strong>transverse</strong>.
          </p>
        </div>
      </section>

      {/* SECTION 04: Direction of Propagation */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            04
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Direction of Propagation & The Right-Hand Rule
          </h2>
        </div>

        <p>
          The direction of wave propagation is uniquely determined by the cross product of the unit electric and magnetic field vectors:
        </p>

        <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-center">
          <BlockMath math="\hat{k} = \hat{E} \times \hat{B}" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          In our coordinate frame:
        </p>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center font-mono text-cyan-300">
          <BlockMath math="\hat{j} \times \hat{k} = \hat{i}" />
          <span className="text-xs text-slate-400 mt-1 block">
            Electric field along <InlineMath math="+y" /> (<InlineMath math="\hat{j}" />), Magnetic field along <InlineMath math="+z" /> (<InlineMath math="\hat{k}" />) <InlineMath math="\implies" /> Wave propagates along <InlineMath math="+x" /> (<InlineMath math="\hat{i}" />)!
          </span>
        </div>

        <div className="bg-amber-950/30 border border-amber-500/40 p-4 rounded-xl space-y-2 text-xs md:text-sm">
          <div className="flex items-center gap-2 text-amber-400 font-semibold">
            <Compass className="w-4 h-4" />
            Right-Hand Rule Convention:
          </div>
          <p className="text-slate-300">
            Point the fingers of your right hand along the electric field vector <InlineMath math="\vec{E}" />, curl them toward the magnetic field vector <InlineMath math="\vec{B}" />, and your outstretched thumb points unambiguously along the direction of wave propagation (<InlineMath math="\hat{k}" />).
          </p>
        </div>
      </section>

      {/* SECTION 05: Speed of Electromagnetic Waves */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            05
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Speed of Electromagnetic Waves in Vacuum & Media
          </h2>
        </div>

        <p>
          Maxwell's most celebrated triumph was showing that the speed of an electromagnetic wave in vacuum is set entirely by two fundamental constants of electricity and magnetism:
        </p>

        <div className="bg-gradient-to-r from-amber-950/40 to-slate-900 p-6 rounded-xl border border-amber-500/40 text-center space-y-2">
          <span className="text-xs text-amber-400 uppercase font-bold tracking-wider">
            Maxwell's Universal Speed of Light Equation
          </span>
          <BlockMath math="c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}}" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Substituting the measured laboratory constants:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center font-mono text-xs sm:text-sm text-amber-300">
          <BlockMath math="c = \frac{1}{\sqrt{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(8.85419 \times 10^{-12}\text{ C}^2/\text{N}\cdot\text{m}^2)}} = 2.99792 \times 10^8\text{ m/s}" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          In a material dielectric medium with permittivity <InlineMath math="\varepsilon = \varepsilon_r \varepsilon_0" /> and permeability <InlineMath math="\mu = \mu_r \mu_0" />, the wave propagates slower:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center space-y-2">
          <BlockMath math="v = \frac{1}{\sqrt{\mu \varepsilon}} = \frac{1}{\sqrt{\mu_r \mu_0 \varepsilon_r \varepsilon_0}} = \frac{c}{\sqrt{\mu_r \varepsilon_r}} = \frac{c}{n}" />
          <p className="text-xs text-slate-400">
            Where <InlineMath math="n = \sqrt{\mu_r \varepsilon_r} \approx \sqrt{\varepsilon_r}" /> is the optical refractive index of non-magnetic media.
          </p>
        </div>
      </section>

      {/* SECTION 06: Derivation of the Electromagnetic Wave Equation */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            06
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Derivation of the Electromagnetic Wave Equation
          </h2>
        </div>

        <p>
          In a charge-free, current-free vacuum (<InlineMath math="\rho = 0, \vec{J} = 0" />), Maxwell’s equations reduce to:
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono text-center bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <div><InlineMath math="\nabla \cdot \vec{E} = 0" /></div>
          <div><InlineMath math="\nabla \cdot \vec{B} = 0" /></div>
          <div><InlineMath math="\nabla \times \vec{E} = -\frac{\partial \vec{B}}{\partial t}" /></div>
          <div><InlineMath math="\nabla \times \vec{B} = \mu_0 \varepsilon_0 \frac{\partial \vec{E}}{\partial t}" /></div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Take the curl of Faraday’s law:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center font-mono text-xs sm:text-sm">
          <BlockMath math="\nabla \times (\nabla \times \vec{E}) = -\frac{\partial}{\partial t}(\nabla \times \vec{B})" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Apply the standard vector calculus identity <InlineMath math="\nabla \times (\nabla \times \vec{E}) = \nabla(\nabla \cdot \vec{E}) - \nabla^2 \vec{E}" />. Since <InlineMath math="\nabla \cdot \vec{E} = 0" />, the first term vanishes:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center font-mono text-xs sm:text-sm">
          <BlockMath math="-\nabla^2 \vec{E} = -\frac{\partial}{\partial t}\left( \mu_0 \varepsilon_0 \frac{\partial \vec{E}}{\partial t} \right) \implies \nabla^2 \vec{E} = \mu_0 \varepsilon_0 \frac{\partial^2 \vec{E}}{\partial t^2}" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Comparing this directly to the classical 3D wave equation <InlineMath math="\nabla^2 \psi = \frac{1}{v^2}\frac{\partial^2 \psi}{\partial t^2}" /> proves that the electric field satisfies a wave equation with propagation speed <InlineMath math="v = 1/\sqrt{\mu_0\varepsilon_0} = c" />! Identical mathematics yields the wave equation for <InlineMath math="\vec{B}" />:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-500/30 text-center font-mono text-cyan-300">
          <BlockMath math="\nabla^2 \vec{B} = \mu_0 \varepsilon_0 \frac{\partial^2 \vec{B}}{\partial t^2}" />
        </div>
      </section>

      {/* SECTION 07: Electric and Magnetic Field Amplitude Relation */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            07
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Electric and Magnetic Field Amplitude Relation
          </h2>
        </div>

        <p>
          Substituting our sinusoidal plane wave forms into Faraday’s law <InlineMath math="\frac{\partial E_y}{\partial x} = -\frac{\partial B_z}{\partial t}" />:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center space-y-2">
          <BlockMath math="\frac{\partial}{\partial x}[E_0 \sin(kx - \omega t)] = -\frac{\partial}{\partial t}[B_0 \sin(kx - \omega t)]" />
          <BlockMath math="k E_0 \cos(kx - \omega t) = \omega B_0 \cos(kx - \omega t)" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Dividing both sides by <InlineMath math="k \cos(kx - \omega t)" /> and recognizing that <InlineMath math="\frac{\omega}{k} = c" />:
        </p>

        <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 p-5 rounded-xl border border-emerald-500/50 text-center">
          <BlockMath math="\boxed{E_0 = c B_0} \iff \boxed{\frac{E(x,t)}{B(x,t)} = c}" />
          <span className="text-xs text-emerald-300 font-semibold block mt-1">
            Universal Ratio: Electric Field Magnitude is 300,000,000× Larger than Magnetic Field Magnitude in SI Units!
          </span>
        </div>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-1 text-xs text-slate-400">
          <strong className="text-slate-300">Free Space Wave Impedance:</strong> The ratio of electric to magnetic field strength in vacuum defines the intrinsic impedance of free space:
          <div className="text-center font-mono text-amber-300 my-1">
            <InlineMath math="Z_0 = \sqrt{\frac{\mu_0}{\varepsilon_0}} = \mu_0 c \approx 376.73\,\Omega \approx 120\pi\,\Omega" />
          </div>
        </div>
      </section>

      {/* SECTION 08: Energy Transport in Electromagnetic Waves */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            08
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Energy Transport, Poynting Vector & Radiation Pressure
          </h2>
        </div>

        <p>
          Electromagnetic waves carry energy through the vacuum of space. The energy density is shared equally between the electric and magnetic fields:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center space-y-1">
            <span className="text-xs font-bold text-cyan-400 uppercase">Electric Energy Density</span>
            <BlockMath math="u_E = \frac{1}{2} \varepsilon_0 E^2" />
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase">Magnetic Energy Density</span>
            <BlockMath math="u_B = \frac{B^2}{2\mu_0}" />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          Using <InlineMath math="B = E/c" /> and <InlineMath math="c = 1/\sqrt{\mu_0 \varepsilon_0}" />:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-center font-mono text-xs sm:text-sm text-emerald-300">
          <BlockMath math="u_B = \frac{(E/c)^2}{2\mu_0} = \frac{E^2}{2\mu_0 (1/\mu_0 \varepsilon_0)} = \frac{1}{2}\varepsilon_0 E^2 = u_E" />
        </div>

        <p className="text-xs text-slate-300">
          Total instantaneous energy density is therefore <InlineMath math="u = u_E + u_B = \varepsilon_0 E^2 = \frac{B^2}{\mu_0}" />. The time-average energy density over a full cycle is:
        </p>

        <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 text-center font-mono text-xs sm:text-sm text-amber-300">
          <BlockMath math="\langle u \rangle = \frac{1}{2}\varepsilon_0 E_0^2 = \frac{B_0^2}{2\mu_0} = \varepsilon_0 E_{\text{rms}}^2" />
        </div>

        <h3 className="text-lg font-bold text-white pt-2">
          The Poynting Vector (<InlineMath math="\vec{S}" />) & Wave Intensity (<InlineMath math="I" />)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          The rate of energy transfer per unit area is quantified by the <strong>Poynting Vector</strong>:
        </p>

        <div className="bg-slate-900/90 p-5 rounded-xl border border-cyan-500/30 text-center space-y-2">
          <BlockMath math="\vec{S} = \frac{1}{\mu_0} (\vec{E} \times \vec{B})" />
          <span className="text-xs text-slate-400 block">
            Direction of <InlineMath math="\vec{S}" /> gives energy flow direction; magnitude gives instantaneous power per unit area (<InlineMath math="\text{W/m}^2" />).
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          The time-average of the Poynting vector is the measurable <strong>Wave Intensity</strong> <InlineMath math="I" />:
        </p>

        <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 p-5 rounded-xl border border-emerald-500/40 text-center">
          <BlockMath math="I = \langle S \rangle = c \langle u \rangle = \frac{1}{2}\varepsilon_0 c E_0^2 = \varepsilon_0 c E_{\text{rms}}^2 = \frac{c B_0^2}{2\mu_0}" />
        </div>

        <h3 className="text-lg font-bold text-white pt-2">
          Radiation Pressure (<InlineMath math="P_{\text{rad}}" />)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          Electromagnetic waves carry linear momentum <InlineMath math="p = U/c" />. When striking a surface, they exert mechanical pressure:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-center">
            <span className="text-xs font-bold text-cyan-400">Total Absorption (Blackbody)</span>
            <BlockMath math="P_{\text{rad}} = \frac{I}{c}" />
          </div>
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-center">
            <span className="text-xs font-bold text-emerald-400">Total Reflection (Perfect Mirror)</span>
            <BlockMath math="P_{\text{rad}} = \frac{2I}{c}" />
          </div>
        </div>
      </section>

      {/* SECTION 09: Important Physical Properties */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            09
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Comprehensive Physical Properties of EM Waves
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-cyan-300">1. Transverse Oscillation:</strong>
            <p className="text-slate-300"><InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" /> oscillate perpendicular to each other and to the propagation direction <InlineMath math="\hat{k}" />.</p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-cyan-300">2. Medium-Free Propagation:</strong>
            <p className="text-slate-300">Do not require any material elastic medium; travel through empty interstellar vacuum.</p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-cyan-300">3. Invariant Frequency at Boundaries:</strong>
            <p className="text-slate-300">When entering a medium, frequency <InlineMath math="f" /> remains unchanged. Speed decreases (<InlineMath math="v = c/n" />) and wavelength shrinks (<InlineMath math="\lambda = \lambda_0 / n" />).</p>
          </div>

          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <strong className="text-cyan-300">4. Linear Polarization:</strong>
            <p className="text-slate-300">Because they are transverse, EM waves exhibit polarization (the orientation of the electric field vector in the plane normal to propagation).</p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Virtual Laboratory Simulator */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            10
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Interactive Virtual Physics Laboratory
          </h2>
        </div>

        <p className="text-sm text-slate-300">
          Rotate through 3D isometric and 2D projections. Toggle electric and magnetic field vectors, alter wave amplitude and frequency, and observe Poynting energy flow in real time:
        </p>

        <EmWavesLab />
      </section>

      {/* SECTION 11: 3 Fully Solved Teaching Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
            11
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Master Solved Teaching Examples (IISER IAT Benchmarks)
          </h2>
        </div>

        {/* EXAMPLE 2.1 */}
        <div className="bg-[#0b1021] border border-cyan-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Solved Teaching Example 2.1
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Wave Kinematics of FM Radio Signal
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                An FM radio transmitter station broadcasts at a carrier frequency of <InlineMath math="f = 100.0\text{ MHz}" />. The radio waves propagate through vacuum. Calculate: (a) the wavelength <InlineMath math="\lambda" />, (b) the angular frequency <InlineMath math="\omega" />, and (c) the propagation wave number <InlineMath math="k" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-cyan-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="f = 100 \times 10^6\text{ Hz}" /></div>
                <div><InlineMath math="c = 3.0 \times 10^8\text{ m/s}" /></div>
                <div><InlineMath math="\pi \approx 3.14159" /></div>
                <div><InlineMath math="\text{Medium: Vacuum}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Apply universal electromagnetic wave relations in vacuum: <InlineMath math="c = f\lambda" />, <InlineMath math="\omega = 2\pi f" />, and <InlineMath math="k = 2\pi / \lambda = \omega / c" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\lambda = \frac{c}{f},\quad \omega = 2\pi f,\quad k = \frac{2\pi}{\lambda}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\lambda = \frac{3.0 \times 10^8\text{ m/s}}{1.0 \times 10^8\text{ Hz}} = 3.0\text{ m}" />
                <BlockMath math="\omega = 2\pi \times (10^8\text{ s}^{-1}) = 2.0\pi \times 10^8 \approx 6.283 \times 10^8\text{ rad/s}" />
                <BlockMath math="k = \frac{2\pi}{3.0\text{ m}} = \frac{2}{3}\pi \approx 2.094\text{ rad/m}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Dimensional & Consistency Check</span>
              <p className="text-slate-300 mt-1">
                Wave speed ratio check: <InlineMath math="\omega / k = (6.283 \times 10^8\text{ s}^{-1}) / (2.094\text{ m}^{-1}) = 3.0 \times 10^8\text{ m/s} = c" />. Perfect consistency.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="\lambda = 3.0\text{ m}" /></div>
                <div><InlineMath math="\omega = 6.28 \times 10^8\text{ rad/s}" /></div>
                <div><InlineMath math="k = 2.09\text{ rad/m}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                A wavelength of 3.0 meters explains why standard FM radio receiver dipole antennas have physical lengths of about 1.5 meters (<InlineMath math="\lambda/2" /> half-wave dipole resonance) to efficiently capture broadcast radiation!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 2.2 */}
        <div className="bg-[#0b1021] border border-cyan-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Solved Teaching Example 2.2
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Vector Field Coupling & Amplitude Ratio
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                The electric field of a plane electromagnetic wave propagating in vacuum along the <InlineMath math="+x" />-direction is given by <InlineMath math="\vec{E}(x,t) = 120 \sin(1.8\times 10^7 t - 0.060 x)\,\hat{j}\text{ V/m}" />. Determine: (a) the peak amplitude of the magnetic field <InlineMath math="B_0" />, (b) the direction of the magnetic field oscillation, and (c) the complete vector equation for <InlineMath math="\vec{B}(x,t)" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-cyan-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="E_0 = 120\text{ V/m}" /></div>
                <div><InlineMath math="\omega = 1.8 \times 10^7\text{ rad/s}" /></div>
                <div><InlineMath math="k = 0.060\text{ rad/m}" /></div>
                <div><InlineMath math="\hat{E} = +\hat{j},\quad \hat{k} = +\hat{i}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Field amplitudes are related by <InlineMath math="B_0 = E_0 / c" />. The direction of propagation satisfies <InlineMath math="\hat{E} \times \hat{B} = \hat{k}" />. Since <InlineMath math="\hat{j} \times \hat{B} = \hat{i}" /> and <InlineMath math="\hat{j} \times \hat{k} = \hat{i}" />, the magnetic field must oscillate along <InlineMath math="+\hat{k}" />. Both fields oscillate in phase.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="B_0 = \frac{E_0}{c},\quad \vec{B}(x,t) = B_0 \sin(\omega t - kx)\,\hat{k}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="B_0 = \frac{120\text{ V/m}}{3.0 \times 10^8\text{ m/s}} = 4.0 \times 10^{-7}\text{ T} = 400\text{ nT}" />
                <BlockMath math="\vec{B}(x,t) = 4.0 \times 10^{-7} \sin(1.8 \times 10^7 t - 0.060 x)\,\hat{k}\text{ T}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Wave Speed Verification</span>
              <p className="text-slate-300 mt-1">
                Check wave speed: <InlineMath math="v = \omega / k = (1.8 \times 10^7) / 0.060 = 3.0 \times 10^8\text{ m/s} = c" />. Right-hand rule vector check: <InlineMath math="\vec{E} \times \vec{B} \propto \hat{j} \times \hat{k} = +\hat{i}" />.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="B_0 = 4.0 \times 10^{-7}\text{ T} = 400\text{ nT}" /></div>
                <div><InlineMath math="\vec{B}(x,t) = 400\sin(1.8\times 10^7 t - 0.060 x)\,\hat{k}\text{ nT}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                Even though <InlineMath math="B_0" /> appears numerically tiny (<InlineMath math="400\text{ nT}" />) compared to <InlineMath math="E_0" /> (<InlineMath math="120\text{ V/m}" />), the magnetic field stores the exact same energy density as the electric field because <InlineMath math="u_B = B^2 / (2\mu_0)" /> and <InlineMath math="\mu_0" /> is small!
              </p>
            </div>
          </div>
        </div>

        {/* EXAMPLE 2.3 */}
        <div className="bg-[#0b1021] border border-cyan-500/40 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Solved Teaching Example 2.3
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Laser Intensity & Radiation Pressure
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">1. Physical Situation</span>
              <p className="text-slate-200 mt-1">
                A focused continuous laboratory laser beam has an RMS electric field amplitude of <InlineMath math="E_{\text{rms}} = 600\text{ V/m}" />. It shines perpendicularly onto a perfectly reflecting flat mirror of area <InlineMath math="A = 2.0\text{ cm}^2" />. Calculate: (a) the average energy density <InlineMath math="\langle u \rangle" /> of the beam, (b) the average intensity <InlineMath math="I" />, and (c) the radiation force exerted on the mirror.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">2. Given Quantities</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1 font-mono text-xs text-cyan-300 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
                <div><InlineMath math="E_{\text{rms}} = 600\text{ V/m}" /></div>
                <div><InlineMath math="A = 2.0 \times 10^{-4}\text{ m}^2" /></div>
                <div><InlineMath math="\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}" /></div>
                <div><InlineMath math="c = 3.0 \times 10^8\text{ m/s}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">3. Step 1 — Identify Governing Principles</span>
              <p className="text-slate-300 mt-1">
                Average energy density in terms of RMS field: <InlineMath math="\langle u \rangle = \varepsilon_0 E_{\text{rms}}^2" />. Average intensity is <InlineMath math="I = c \langle u \rangle" />. For a perfectly reflecting surface, radiation pressure is <InlineMath math="P_{\text{rad}} = 2I / c = 2\langle u \rangle" />, and radiation force is <InlineMath math="F = P_{\text{rad}} A" />.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">4. Step 2 — Mathematical Formulation</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\langle u \rangle = \varepsilon_0 E_{\text{rms}}^2,\quad I = c \langle u \rangle,\quad P_{\text{rad}} = \frac{2I}{c} = 2\langle u \rangle,\quad F = P_{\text{rad}} A" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">5. Step 3 — Explicit Numerical Substitution</span>
              <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-1">
                <BlockMath math="\langle u \rangle = (8.854 \times 10^{-12}\text{ F/m}) \times (600\text{ V/m})^2 = 8.854 \times 10^{-12} \times 360000 \approx 3.187 \times 10^{-6}\text{ J/m}^3" />
                <BlockMath math="I = (3.0 \times 10^8\text{ m/s}) \times (3.187 \times 10^{-6}\text{ J/m}^3) \approx 956.2\text{ W/m}^2" />
                <BlockMath math="P_{\text{rad}} = 2 \times (3.187 \times 10^{-6}\text{ J/m}^3) = 6.375 \times 10^{-6}\text{ N/m}^2" />
                <BlockMath math="F = (6.375 \times 10^{-6}\text{ N/m}^2) \times (2.0 \times 10^{-4}\text{ m}^2) = 1.275 \times 10^{-9}\text{ N}" />
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">6. Step 4 — Power & Momentum Verification</span>
              <p className="text-slate-300 mt-1">
                Beam power striking mirror: <InlineMath math="P_{\text{beam}} = I A = 956.2 \times 2.0 \times 10^{-4} = 0.1912\text{ W} \approx 191\text{ mW}" />. Radiation force: <InlineMath math="F = 2P_{\text{beam}} / c = (2 \times 0.1912) / (3.0 \times 10^8) = 1.275 \times 10^{-9}\text{ N}" />. Matches perfectly.
              </p>
            </div>

            {/* Emerald Card */}
            <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase">
                <CheckCircle2 className="w-4 h-4" />
                7. Final Result
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 font-mono text-sm text-emerald-200 font-bold">
                <div><InlineMath math="\langle u \rangle = 3.19\,\mu\text{J/m}^3" /></div>
                <div><InlineMath math="I = 956\text{ W/m}^2" /></div>
                <div><InlineMath math="F_{\text{rad}} = 1.28\text{ nN}" /></div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase">8. Physical Interpretation</span>
              <p className="text-slate-300 mt-1">
                Because <InlineMath math="c" /> is enormous (<InlineMath math="3.0 \times 10^8\text{ m/s}" />), the momentum carried per unit energy (<InlineMath math="p = U/c" />) is tiny. A bright <InlineMath math="191\text{ mW}" /> laser beam exerts only <InlineMath math="1.28\text{ nN}" /> of mechanical force. However, over astronomical scales or in solar sails, this gentle pressure drives interplanetary spacecraft without fuel!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: IISER IAT Conceptual Traps & Synthesis */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold text-sm border border-red-500/30">
            12
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            The IISER IAT Trap Door: Subtle Conceptual Hazards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 1: Confusing Phase Difference with Space Angle
            </div>
            <p className="text-xs text-slate-300">
              Students often think: <em>"Because <InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" /> are at 90° in space, their phase difference must be 90°."</em> <strong>Completely false!</strong> In an electromagnetic wave propagating in vacuum, <InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" /> are <strong>strictly in phase in time</strong> (<InlineMath math="\Delta\phi = 0" />). Both reach their maximums and zero-crossings simultaneously!
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 2: Equal Numerical Value Myth
            </div>
            <p className="text-xs text-slate-300">
              Never set <InlineMath math="E = B" />! They have completely different physical dimensions and SI units (<InlineMath math="\text{V/m}" /> vs <InlineMath math="\text{Tesla}" />). Their magnitudes satisfy <InlineMath math="E_0 = c B_0" />. What <em>is</em> equal is their <strong>energy densities</strong> (<InlineMath math="u_E = u_B" />).
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 3: Peak vs RMS in Intensity
            </div>
            <p className="text-xs text-slate-300">
              Formula mix-ups are common: <InlineMath math="I = \frac{1}{2}\varepsilon_0 c E_0^2" /> uses the <strong>peak</strong> amplitude <InlineMath math="E_0" />. If you use RMS amplitude <InlineMath math="E_{\text{rms}}" />, the factor of <InlineMath math="1/2" /> disappears: <InlineMath math="I = \varepsilon_0 c E_{\text{rms}}^2" />.
            </p>
          </div>

          <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-semibold text-sm">
              <AlertTriangle className="w-4 h-4" />
              Trap 4: Radiation Pressure Absorption vs Reflection
            </div>
            <p className="text-xs text-slate-300">
              On a black absorbing surface, momentum absorbed per second is <InlineMath math="U/c \implies P_{\text{rad}} = I/c" />. On a reflective mirror, photons bounce back with reversed momentum, doubling the impulse: <InlineMath math="P_{\text{rad}} = 2I/c" />!
            </p>
          </div>
        </div>

        {/* Module Summary Block */}
        <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
            <ShieldCheck className="w-4 h-4" />
            <span>Module 02 Synthesis & Transition to Module 03</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Electromagnetic waves represent self-propagating transverse oscillations of <InlineMath math="\vec{E}" /> and <InlineMath math="\vec{B}" /> traveling at speed <InlineMath math="c" />. But does this physical phenomenon occur at only one wavelength? In Module 03, we explore the vast continuous panorama of <strong>The Electromagnetic Spectrum</strong>—from kilometer-long radio waves to sub-picometer gamma rays!
          </p>
        </div>
      </section>
    </div>
  );
};
