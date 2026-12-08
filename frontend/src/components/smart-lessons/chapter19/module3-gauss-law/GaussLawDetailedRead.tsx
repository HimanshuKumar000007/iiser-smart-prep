import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { GaussLawLab } from './GaussLawLab';
import {
  Box,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

export const GaussLawDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 03 • Fundamental Field Law
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 8 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Magnetism and Gauss’s Law
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Surface flux integration, the integral and differential formulations of Gauss’s law for magnetism, the absence of isolated magnetic monopoles, and the vector potential <InlineMath math="\vec{B} = \nabla \times \vec{A}" /> for the IISER Aptitude Test.
        </p>
      </section>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Box className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: Electrostatics vs Magnetostatics Contrast</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In electrostatics, Gauss’s law is one of the most powerful tools in physics. If an arbitrary closed Gaussian surface encloses a net electric charge <InlineMath math="q_{\text{enc}}" />, the net electric flux bursting outward through the surface is non-zero:
        </p>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-center">
          <BlockMath math="\oint_{\mathcal{S}} \vec{E} \cdot d\vec{A} = \frac{q_{\text{enc}}}{\varepsilon_0}" />
        </div>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Electric charges act as localized <strong className="text-emerald-400">sources</strong> (positive charges from which field lines diverge) or <strong className="text-rose-400">sinks</strong> (negative charges upon which field lines converge).
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In magnetostatics, however, the situation is profoundly different. Because magnetic field lines form continuous closed loops without beginning or end, <strong className="text-amber-300">every single magnetic field line that enters any closed surface must inevitably leave it somewhere else</strong>. As a result, the net magnetic flux threading ANY closed surface—regardless of its shape, size, or contents—vanishes identically!
        </p>
      </section>

      {/* Section 02: Magnetic Flux Definition */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>02. Definition of Magnetic Flux (<InlineMath math="\Phi_B" />)</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The <strong className="text-white">magnetic flux</strong> through an open or closed surface <InlineMath math="\mathcal{S}" /> is defined as the surface integral of the normal component of the magnetic field vector <InlineMath math="\vec{B}" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <div className="text-center">
            <BlockMath math="\Phi_B = \iint_{\mathcal{S}} \vec{B} \cdot d\vec{A} = \iint_{\mathcal{S}} B \cos\theta\,dA" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            where <InlineMath math="d\vec{A} = \hat{n}\,dA" /> is the vector area element perpendicular to the local surface element and <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec{B}" /> and the outward normal unit vector <InlineMath math="\hat{n}" />.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-amber-400 font-bold block">SI Unit:</span>
              <span className="text-white">Weber (<InlineMath math="\text{Wb}" />)</span>
              <p className="text-[10px] text-slate-400 mt-0.5">1 Wb = 1 T&middot;m&sup2; = 1 V&middot;s</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-emerald-400 font-bold block">CGS Unit:</span>
              <span className="text-white">Maxwell (<InlineMath math="\text{Mx}" />)</span>
              <p className="text-[10px] text-slate-400 mt-0.5">1 Wb = 10&sup8; Maxwell</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-cyan-400 font-bold block">Dimensions:</span>
              <span className="text-white">[M L&sup2; T⁻&sup2; I⁻¹]</span>
              <p className="text-[10px] text-slate-400 mt-0.5">Work / Electric Current</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 & 04: Gauss's Law Integral and Differential Forms */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          <span>03. Gauss’s Law for Magnetism: Integral & Differential Formulations</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-3">
          {/* Integral Form */}
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase">Integral Formulation</span>
              <span className="text-[11px] text-slate-400 font-mono">Macroscopic Boundary</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The total outward magnetic flux through ANY arbitrary closed surface <InlineMath math="\mathcal{S}" /> enclosing any volume <InlineMath math="V" /> is strictly zero:
            </p>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\oint_{\mathcal{S}} \vec{B} \cdot d\vec{A} = 0" />
            </div>
            <p className="text-xs text-slate-400">
              This statement holds universally in static fields, time-dependent electromagnetic waves, and relativistic electrodynamics.
            </p>
          </div>

          {/* Differential Form */}
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Differential Formulation</span>
              <span className="text-[11px] text-slate-400 font-mono">Local Point Form</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Applying Gauss's Divergence Theorem of vector calculus to any volume <InlineMath math="V" /> enclosed by surface <InlineMath math="\mathcal{S}" />:
            </p>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\int_{V} (\nabla \cdot \vec{B})\,dV = \oint_{\mathcal{S}} \vec{B} \cdot d\vec{A} = 0" />
              <BlockMath math="\nabla \cdot \vec{B} = 0" />
            </div>
            <p className="text-xs text-slate-400">
              The divergence of the magnetic field vector is zero at every point in space—there are no point sources of magnetic field.
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Monopoles & Vector Potential */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>04. Absence of Magnetic Monopoles & The Vector Potential <InlineMath math="\vec{A}" /></span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Gauss’s law for magnetism is the mathematical embodiment of the experimental fact that <strong className="text-white">isolated magnetic monopoles do not exist in nature</strong>.
        </p>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="font-bold text-amber-400 font-heading block">
              Vector Potential Formulation (<InlineMath math="\vec{B} = \nabla \times \vec{A}" />):
            </span>
            <p className="text-slate-300 leading-relaxed">
              A foundational theorem of vector calculus states that any vector field whose divergence vanishes identically (<InlineMath math="\nabla \cdot \vec{B} = 0" />) can always be expressed as the curl of another vector field, known as the <strong className="text-white">magnetic vector potential</strong> <InlineMath math="\vec{A}" />:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\vec{B} = \nabla \times \vec{A} \implies \nabla \cdot \vec{B} = \nabla \cdot (\nabla \times \vec{A}) \equiv 0" />
            </div>
            <p className="text-slate-400 text-xs">
              Because the divergence of any curl is mathematically identically zero, representing <InlineMath math="\vec{B}" /> as <InlineMath math="\nabla \times \vec{A}" /> automatically satisfies Gauss’s law for magnetism everywhere.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 text-slate-300">
            <span className="font-bold text-white block">Dirac's Monopole Hypothesis:</span>
            <p className="text-slate-400 leading-relaxed">
              In 1931, Paul Dirac demonstrated that if even a single magnetic monopole of magnetic charge <InlineMath math="g" /> were to exist anywhere in the universe, electric charge would be fundamentally quantized according to <InlineMath math="e \cdot g = \frac{n \hbar c}{2}" /> (where <InlineMath math="n \in \mathbb{Z}" />). While Grand Unified Theories (GUTs) predict massive monopoles at cosmological energies, all terrestrial experimental searches to date have confirmed <InlineMath math="\oint \vec{B}\cdot d\vec{A} = 0" /> to exquisite precision.
            </p>
          </div>
        </div>
      </section>

      {/* Section 07: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Box className="w-5 h-5 text-amber-400" />
          <span>05. Interactive Physics Simulation: Gaussian Surface Flux Laboratory</span>
        </h2>
        <GaussLawLab />
      </section>

      {/* Section 08: Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>06. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Three rigorous, mathematically complete pedagogical demonstrations following the 8-component structure.
          </p>
        </div>

        {/* Example 3.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 3.1 • Magnetic Flux Through an Open Tilted Circular Disc
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Fundamental Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A flat, open circular disc of radius <InlineMath math="R = 15.0\text{ cm}" /> is positioned in a uniform magnetic field of flux density <InlineMath math="B = 0.800\text{ T}" />. The normal to the plane of the disc makes an angle of <InlineMath math="60.0^\circ" /> with the direction of the magnetic field. Determine:
                <br />
                (a) The magnetic flux <InlineMath math="\Phi_B" /> passing through the disc in milliwebers (<InlineMath math="\text{mWb}" />).
                <br />
                (b) The magnetic flux if the plane of the disc is turned parallel to the magnetic field.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Radius of circular disc: <InlineMath math="R = 15.0\text{ cm} = 0.150\text{ m}" /></li>
                <li>Magnetic flux density: <InlineMath math="B = 0.800\text{ T}" /></li>
                <li>Part (a) angle between normal <InlineMath math="\hat{n}" /> and <InlineMath math="\vec{B}" />: <InlineMath math="\theta_a = 60.0^\circ" /></li>
                <li>Part (b) plane parallel to <InlineMath math="\vec{B}" />: normal <InlineMath math="\hat{n}" /> is perpendicular to <InlineMath math="\vec{B}" />, so <InlineMath math="\theta_b = 90.0^\circ" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                For a planar surface of area <InlineMath math="A" /> in a uniform magnetic field <InlineMath math="\vec{B}" />, the magnetic flux is given by the dot product <InlineMath math="\Phi_B = \vec{B} \cdot \vec{A} = B A \cos\theta" />, where <InlineMath math="\theta" /> is the angle between the normal unit vector <InlineMath math="\hat{n}" /> and <InlineMath math="\vec{B}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="A = \pi R^2, \quad \Phi_B = B (\pi R^2) \cos\theta" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="A = \pi \times (0.150\text{ m})^2 = 3.1416 \times 0.0225\text{ m}^2 = 0.070686\text{ m}^2" /></div>
                <div><InlineMath math="\Phi_{B,a} = (0.800\text{ T}) \times (0.070686\text{ m}^2) \times \cos(60.0^\circ)" /></div>
                <div><InlineMath math="\Phi_{B,b} = (0.800\text{ T}) \times (0.070686\text{ m}^2) \times \cos(90.0^\circ)" /></div>
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\Phi_{B,a} = 0.800 \times 0.070686 \times 0.500 = 0.02827\text{ Wb} = 28.27\text{ mWb}" /></div>
                <div><InlineMath math="\Phi_{B,b} = 0.800 \times 0.070686 \times 0.000 = 0.000\text{ Wb}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Magnetic Flux at <InlineMath math="\theta = 60^\circ" />: <InlineMath math="\Phi_B = 2.83 \times 10^{-2}\text{ Wb} = 28.3\text{ mWb}" />
                <br />
                (b) Magnetic Flux when plane is parallel to field: <InlineMath math="\Phi_B = 0\text{ Wb}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                When the plane is parallel to <InlineMath math="\vec{B}" />, field lines graze across the surface without penetrating it, yielding zero flux. Flux measures the net count of field lines puncturing through a cross-section.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 3.2 • Flux Through an Open Hemispherical Bowl
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                An open hemispherical bowl of radius <InlineMath math="R = 0.200\text{ m}" /> is immersed in a uniform magnetic field <InlineMath math="\vec{B} = B_0 \hat{k}" /> of magnitude <InlineMath math="B_0 = 1.50\text{ T}" />. The circular opening of the hemisphere lies in the <InlineMath math="xy" />-plane, with the curved bowl bulging outward into the positive <InlineMath math="z" />-region. Using Gauss’s Law for Magnetism, calculate the total magnetic flux <InlineMath math="\Phi_{\text{curved}}" /> exiting through the curved hemispherical surface.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Hemisphere radius: <InlineMath math="R = 0.200\text{ m}" /></li>
                <li>Uniform magnetic field: <InlineMath math="\vec{B} = 1.50\hat{k}\text{ T}" /></li>
                <li>Base planar circular disc opening in <InlineMath math="xy" />-plane: area <InlineMath math="A_{\text{base}} = \pi R^2" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                By constructing a closed Gaussian surface <InlineMath math="\mathcal{S}" /> consisting of the curved hemispherical dome <InlineMath math="\mathcal{S}_{\text{curved}}" /> together with the flat circular base <InlineMath math="\mathcal{S}_{\text{base}}" /> in the <InlineMath math="xy" />-plane, Gauss’s law for magnetism mandates: <InlineMath math="\oint_{\mathcal{S}} \vec{B} \cdot d\vec{A} = \Phi_{\text{curved}} + \Phi_{\text{base}} = 0 \implies \Phi_{\text{curved}} = -\Phi_{\text{base}}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="\text{Outward normal of closed surface on the flat base points downward: } \hat{n}_{\text{base}} = -\hat{k}" />
                <BlockMath math="\Phi_{\text{base}} = \iint_{\mathcal{S}_{\text{base}}} \vec{B} \cdot d\vec{A}_{\text{base}} = (B_0 \hat{k}) \cdot (-\pi R^2 \hat{k}) = -B_0 \pi R^2" />
                <BlockMath math="\Phi_{\text{curved}} = -\Phi_{\text{base}} = +B_0 \pi R^2" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\Phi_{\text{curved}} = (1.50\text{ T}) \times \pi \times (0.200\text{ m})^2" /></div>
                <div><InlineMath math="\Phi_{\text{curved}} = 1.50 \times 3.1416 \times 0.0400 = 0.1885\text{ Wb}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Magnetic Flux Through Curved Surface: <InlineMath math="\Phi_{\text{curved}} = B_0 \pi R^2 = 0.188\text{ Wb} = 188\text{ mWb}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Rather than evaluating a formidable double integral in spherical coordinates <InlineMath math="\iint B_0 \cos\theta \sin\theta\,d\theta\,d\phi" />, Gauss’s law allows us to project the open curved boundary onto its flat cross-sectional circular opening with zero mathematical difficulty. Every field line that enters through the base must exit through the dome.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 3.3 • Gaussian Cube Enclosing a Bar Magnet
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Vector Calculus
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A Gaussian cube of edge length <InlineMath math="a = 0.50\text{ m}" /> has its faces aligned with the Cartesian coordinate planes. Inside the cube rests a powerful neodymium bar magnet. Measurements of the magnetic flux entering or leaving five of the six faces of the cube reveal:
                <br />
                &bull; Face 1 (<InlineMath math="x = 0" />): <InlineMath math="\Phi_1 = -0.350\text{ Wb}" /> (inward)
                <br />
                &bull; Face 2 (<InlineMath math="x = a" />): <InlineMath math="\Phi_2 = +0.480\text{ Wb}" /> (outward)
                <br />
                &bull; Face 3 (<InlineMath math="y = 0" />): <InlineMath math="\Phi_3 = +0.120\text{ Wb}" /> (outward)
                <br />
                &bull; Face 4 (<InlineMath math="y = a" />): <InlineMath math="\Phi_4 = -0.270\text{ Wb}" /> (inward)
                <br />
                &bull; Face 5 (<InlineMath math="z = 0" />): <InlineMath math="\Phi_5 = -0.150\text{ Wb}" /> (inward)
                <br />
                Determine the magnetic flux <InlineMath math="\Phi_6" /> through the remaining sixth face (<InlineMath math="z = a" />).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li><InlineMath math="\Phi_1 = -0.350\text{ Wb}" /></li>
                <li><InlineMath math="\Phi_2 = +0.480\text{ Wb}" /></li>
                <li><InlineMath math="\Phi_3 = +0.120\text{ Wb}" /></li>
                <li><InlineMath math="\Phi_4 = -0.270\text{ Wb}" /></li>
                <li><InlineMath math="\Phi_5 = -0.150\text{ Wb}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                According to Gauss’s Law for Magnetism, the total net magnetic flux over the entire closed surface of the cube must sum strictly to zero: <InlineMath math="\sum_{i=1}^6 \Phi_i = 0" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="\Phi_1 + \Phi_2 + \Phi_3 + \Phi_4 + \Phi_5 + \Phi_6 = 0 \implies \Phi_6 = - \sum_{i=1}^5 \Phi_i" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\sum_{i=1}^5 \Phi_i = (-0.350) + (+0.480) + (+0.120) + (-0.270) + (-0.150)" /></div>
                <div><InlineMath math="\text{Positive contributions: } +0.480 + 0.120 = +0.600\text{ Wb}" /></div>
                <div><InlineMath math="\text{Negative contributions: } -0.350 - 0.270 - 0.150 = -0.770\text{ Wb}" /></div>
                <div><InlineMath math="\sum_{i=1}^5 \Phi_i = +0.600 - 0.770 = -0.170\text{ Wb}" /></div>
                <div><InlineMath math="\Phi_6 = -(-0.170\text{ Wb}) = +0.170\text{ Wb}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Magnetic Flux Through Sixth Face: <InlineMath math="\Phi_6 = +0.170\text{ Wb} = +170\text{ mWb}" /> (directed outward)
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                The positive sign indicates that magnetic field lines emerge outward through face 6, exactly compensating for the deficit of flux across the other five faces so that the net flux remains strictly zero.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>07. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Believing Gauss’s Law Means Magnetic Flux is Always Zero for Any Surface
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Magnetic flux is zero <strong className="text-amber-300">ONLY for a CLOSED surface</strong> (<InlineMath math="\oint \vec{B}\cdot d\vec{A} = 0" />). For an <strong className="text-white">OPEN surface</strong> (like a single coil loop, disc, or hemisphere), the flux <InlineMath math="\Phi_B = \int \vec{B}\cdot d\vec{A}" /> is generally non-zero! Confusing open surfaces with closed surfaces is one of the most common errors in the IISER IAT.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Thinking a Surface Enclosing Only One Pole Has Non-Zero Net Flux
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> A student might reason: "If my Gaussian surface encloses only the North pole of a bar magnet, surely the flux must be positive!" This is wrong. The surface cuts through the magnet body; inside the bar magnet, field lines stream from South to North across the internal cut boundary, delivering an inward flux that exactly cancels the outward external flux. Net closed flux is ALWAYS zero.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Summary */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Module 03 Key Takeaway Summary</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Magnetic flux: <InlineMath math="\Phi_B = \int \vec{B}\cdot d\vec{A}" />. Unit: Weber (<InlineMath math="1\text{ Wb} = 1\text{ T}\cdot\text{m}^2 = 10^8\text{ Mx}" />).</li>
          <li>Gauss’s law for magnetism (integral form): <InlineMath math="\oint_{\mathcal{S}} \vec{B} \cdot d\vec{A} = 0" /> for any closed boundary.</li>
          <li>Differential form: <InlineMath math="\nabla \cdot \vec{B} = 0" /> everywhere in the universe.</li>
          <li>Physical consequence: Isolated magnetic monopoles do not exist; magnetic field lines are unbroken closed loops.</li>
          <li>Vector potential relation: <InlineMath math="\vec{B} = \nabla \times \vec{A}" /> identically guarantees zero divergence.</li>
        </ul>
      </section>
    </article>
  );
};
