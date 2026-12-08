import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { DipoleRotationLab } from './DipoleRotationLab';
import {
  Gauge,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  RotateCw,
  Compass,
  Activity,
  Info
} from 'lucide-react';

export const DipoleFieldDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 02 • Core Mathematical Mechanics
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 10 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Magnetic Field and Behaviour of a Bar Magnet
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Axial and equatorial far-field formulas, the canonical 2:1 ratio, arbitrary spatial points, mechanical torque <InlineMath math="\vec{\tau} = \vec{m} \times \vec{B}" />, potential energy landscapes, and vibration magnetometry for the IISER Aptitude Test.
        </p>
      </section>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: The Magnetic Dipole Field Landscape</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Just as an electric dipole consists of two opposite charges <InlineMath math="\pm q" /> separated by distance <InlineMath math="2a" />, a magnetic dipole is characterized by equal and opposite pole strengths <InlineMath math="\pm p" /> separated by magnetic length <InlineMath math="2\ell" /> (or equivalently, a localized current loop of area <InlineMath math="A" /> carrying current <InlineMath math="I" />).
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          In both electrostatic and magnetostatic dipoles, the far-field drops off as <InlineMath math="1/r^3" /> rather than the monopole <InlineMath math="1/r^2" />. Why? Because from great distances, the fields produced by the opposite poles almost completely cancel each other out. The non-zero residual field exists purely due to the tiny spatial separation between the poles, causing the field to decay one power of distance faster (<InlineMath math="B \propto r^{-3}" />).
        </p>
      </section>

      {/* Section 02: Axial Field Derivation */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>02. Axial Magnetic Field (<InlineMath math="B_{\text{axial}}" />): Complete Analytical Derivation</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The <strong className="text-white">axial line</strong> (also known as the end-on or Gauss A position) is the line passing through both magnetic poles.
        </p>

        <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-4 text-xs sm:text-sm">
          <p className="text-slate-300">
            Consider a bar magnet of magnetic length <InlineMath math="2\ell" /> and pole strength <InlineMath math="p" /> centered at origin <InlineMath math="O" />. The North pole (<InlineMath math="+p" />) is at <InlineMath math="x = +\ell" /> and the South pole (<InlineMath math="-p" />) is at <InlineMath math="x = -\ell" />. Let <InlineMath math="P" /> be an axial point at distance <InlineMath math="r" /> from the center (<InlineMath math="r > \ell" />).
          </p>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 1: Write Coulombic pole field contributions at point <InlineMath math="P" /></p>
            <p className="text-slate-400">
              The field produced by the North pole (directed away from N, along <InlineMath math="+\hat{i}" />):
            </p>
            <div className="py-1">
              <BlockMath math="B_N = \frac{\mu_0}{4\pi}\frac{p}{(r - \ell)^2} \quad (\text{outward, along } \vec{m})" />
            </div>
            <p className="text-slate-400">
              The field produced by the South pole (directed toward S, along <InlineMath math="-\hat{i}" />):
            </p>
            <div className="py-1">
              <BlockMath math="B_S = \frac{\mu_0}{4\pi}\frac{p}{(r + \ell)^2} \quad (\text{inward, opposing } \vec{m})" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 2: Vector superposition of net axial field</p>
            <div className="py-1">
              <BlockMath math="B_{\text{axial}} = B_N - B_S = \frac{\mu_0 p}{4\pi} \left[ \frac{1}{(r - \ell)^2} - \frac{1}{(r + \ell)^2} \right]" />
            </div>
            <p className="text-slate-400">
              Combining over a common denominator:
            </p>
            <div className="py-1">
              <BlockMath math="B_{\text{axial}} = \frac{\mu_0 p}{4\pi} \left[ \frac{(r + \ell)^2 - (r - \ell)^2}{(r^2 - \ell^2)^2} \right] = \frac{\mu_0 p}{4\pi} \left[ \frac{4 r \ell}{(r^2 - \ell^2)^2} \right]" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-emerald-500/40 pl-4 py-1 bg-emerald-950/10 rounded-r-lg">
            <p className="font-semibold text-emerald-400">Step 3: Introduce magnetic dipole moment <InlineMath math="m = p \cdot (2\ell)" /></p>
            <div className="py-1">
              <BlockMath math="B_{\text{axial}} = \frac{\mu_0}{4\pi} \frac{2 m r}{(r^2 - \ell^2)^2}" />
            </div>
            <p className="text-slate-300">
              For a <strong className="text-white">short bar magnet</strong> (far-field limit <InlineMath math="r \gg \ell" />), <InlineMath math="(r^2 - \ell^2)^2 \approx r^4" />:
            </p>
            <div className="py-1">
              <BlockMath math="\vec{B}_{\text{axial}} = \frac{\mu_0}{4\pi} \frac{2\vec{m}}{r^3} \quad (\text{Collinear and Parallel to } \vec{m})" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Equatorial Field Derivation */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>03. Equatorial Magnetic Field (<InlineMath math="B_{\text{eq}}" />): Vector Derivation</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The <strong className="text-white">equatorial line</strong> (broadside-on or Gauss B position) is the perpendicular bisector of the magnetic axis.
        </p>

        <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-4 text-xs sm:text-sm">
          <p className="text-slate-300">
            Let point <InlineMath math="Q" /> lie on the perpendicular bisector at distance <InlineMath math="r" /> from the center. The distance from each pole to <InlineMath math="Q" /> is <InlineMath math="d = \sqrt{r^2 + \ell^2}" />.
          </p>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 1: Evaluate individual pole field magnitudes</p>
            <div className="py-1">
              <BlockMath math="B_N = \frac{\mu_0}{4\pi}\frac{p}{r^2 + \ell^2}, \quad B_S = \frac{\mu_0}{4\pi}\frac{p}{r^2 + \ell^2} \implies B_N = B_S" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-amber-500/40 pl-4 py-1">
            <p className="font-semibold text-white">Step 2: Component resolution & cancellation</p>
            <p className="text-slate-400">
              The components perpendicular to the magnetic axis cancel: <InlineMath math="B_N \sin\theta - B_S \sin\theta = 0" />.
              The components parallel to the magnetic axis add constructively, pointing in the direction from North to South (antiparallel to <InlineMath math="\vec{m}" />):
            </p>
            <div className="py-1">
              <BlockMath math="B_{\text{eq}} = 2 B_N \cos\theta = 2 \left( \frac{\mu_0}{4\pi} \frac{p}{r^2 + \ell^2} \right) \left( \frac{\ell}{\sqrt{r^2 + \ell^2}} \right)" />
            </div>
          </div>

          <div className="space-y-2 border-l-2 border-emerald-500/40 pl-4 py-1 bg-emerald-950/10 rounded-r-lg">
            <p className="font-semibold text-emerald-400">Step 3: Exact & Far-Field Formulation</p>
            <div className="py-1">
              <BlockMath math="B_{\text{eq}} = \frac{\mu_0}{4\pi} \frac{p(2\ell)}{(r^2 + \ell^2)^{3/2}} = \frac{\mu_0}{4\pi} \frac{m}{(r^2 + \ell^2)^{3/2}}" />
            </div>
            <p className="text-slate-300">
              For a short bar magnet (<InlineMath math="r \gg \ell" />):
            </p>
            <div className="py-1">
              <BlockMath math="\vec{B}_{\text{eq}} = -\frac{\mu_0}{4\pi} \frac{\vec{m}}{r^3} \quad (\text{Antiparallel to } \vec{m})" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: The 2:1 Ratio & General Field */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <span>04. The Canonical 2:1 Ratio & General Spatial Coordinates <InlineMath math="(r, \theta)" /></span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Comparing the axial and equatorial magnitudes at an identical far-field distance <InlineMath math="r" />:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\frac{B_{\text{axial}}}{B_{\text{eq}}} = \frac{\frac{\mu_0}{4\pi}\frac{2m}{r^3}}{\frac{\mu_0}{4\pi}\frac{m}{r^3}} = 2" />
          <span className="text-xs text-amber-400 font-mono font-bold block mt-1">
            Fundamental Rule: At equal distance, the axial field is exactly DOUBLE the equatorial field!
          </span>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-white font-heading">
            Magnetic Field at an Arbitrary Spatial Point <InlineMath math="P(r, \theta)" />:
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Let point <InlineMath math="P" /> have polar coordinates <InlineMath math="(r, \theta)" /> relative to the dipole vector <InlineMath math="\vec{m}" />. Decompose <InlineMath math="\vec{m}" /> into two orthogonal vectors:
          </p>
          <ul className="list-disc list-inside text-xs sm:text-sm text-slate-400 space-y-1 font-mono">
            <li>Radial component along <InlineMath math="\vec{r}" />: <InlineMath math="m_r = m\cos\theta" /></li>
            <li>Transverse component perpendicular to <InlineMath math="\vec{r}" />: <InlineMath math="m_\theta = m\sin\theta" /></li>
          </ul>

          <p className="text-xs sm:text-sm text-slate-300">
            Point <InlineMath math="P" /> is on the axial line of <InlineMath math="m_r" /> and on the equatorial line of <InlineMath math="m_\theta" />:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-mono">Radial Component:</span>
              <BlockMath math="B_r = \frac{\mu_0}{4\pi}\frac{2m\cos\theta}{r^3}" />
            </div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
              <span className="text-[10px] text-slate-400 block font-mono">Transverse Component:</span>
              <BlockMath math="B_\theta = \frac{\mu_0}{4\pi}\frac{m\sin\theta}{r^3}" />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center space-y-2">
            <span className="text-xs text-amber-300 font-mono font-bold block">Resultant Magnitude & Direction:</span>
            <BlockMath math="B_{\text{net}} = \sqrt{B_r^2 + B_\theta^2} = \frac{\mu_0}{4\pi}\frac{m}{r^3}\sqrt{4\cos^2\theta + \sin^2\theta} = \frac{\mu_0}{4\pi}\frac{m}{r^3}\sqrt{1 + 3\cos^2\theta}" />
            <div className="pt-1">
              <BlockMath math="\tan\alpha = \frac{B_\theta}{B_r} = \frac{1}{2}\tan\theta" />
            </div>
            <span className="text-[11px] text-slate-400 block">
              where <InlineMath math="\alpha" /> is the angle made by the resultant magnetic field vector <InlineMath math="\vec{B}" /> with the position vector <InlineMath math="\vec{r}" />.
            </span>
          </div>
        </div>
      </section>

      {/* Section 05: Torque and Potential Energy */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <RotateCw className="w-5 h-5 text-amber-400" />
          <span>05. Mechanical Torque, External Work, and Dipole Potential Energy</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          When a magnetic dipole of moment <InlineMath math="\vec{m}" /> is immersed in a uniform external magnetic field <InlineMath math="\vec{B}" />:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-heading">Mechanical Torque:</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The equal and opposite magnetic forces acting on the poles (<InlineMath math="\vec{F}_N = +p\vec{B}" /> and <InlineMath math="\vec{F}_S = -p\vec{B}" />) constitute a pure force couple:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="\vec{\tau} = \vec{m} \times \vec{B}" />
              <BlockMath math="\tau = m B \sin\theta" />
            </div>
            <p className="text-[11px] text-slate-400">
              Net translational force is strictly zero (<InlineMath math="\vec{F}_{\text{net}} = \vec{0}" />) in a uniform field.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-emerald-400 font-heading">Potential Energy Landscape:</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Work done by an external agent against magnetic torque to rotate the dipole from angle <InlineMath math="\theta_1" /> to <InlineMath math="\theta_2" />:
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center">
              <BlockMath math="W_{\text{ext}} = \int_{\theta_1}^{\theta_2} \tau_{\text{ext}}\,d\theta = -m B (\cos\theta_2 - \cos\theta_1)" />
              <BlockMath math="U(\theta) = -\vec{m} \cdot \vec{B} = -m B \cos\theta" />
            </div>
            <p className="text-[11px] text-slate-400">
              Reference standard: <InlineMath math="U(90^\circ) = 0" /> when dipole is perpendicular to field.
            </p>
          </div>
        </div>

        {/* Equilibrium States Table */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden mt-3">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-900/90 text-amber-400 uppercase font-mono border-b border-slate-800">
              <tr>
                <th className="p-3">Orientation (&theta;)</th>
                <th className="p-3">Torque (&tau;)</th>
                <th className="p-3">Potential Energy (U)</th>
                <th className="p-3">Equilibrium Condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-bold text-emerald-400"><InlineMath math="\theta = 0^\circ" /></td>
                <td className="p-3"><InlineMath math="\tau = 0" /></td>
                <td className="p-3 text-emerald-400"><InlineMath math="U_{\text{min}} = -mB" /></td>
                <td className="p-3 text-emerald-300 font-sans font-medium">STABLE EQUILIBRIUM</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-bold text-amber-400"><InlineMath math="\theta = 90^\circ" /></td>
                <td className="p-3 text-amber-400"><InlineMath math="\tau_{\text{max}} = mB" /></td>
                <td className="p-3"><InlineMath math="U = 0" /></td>
                <td className="p-3 text-slate-400 font-sans">Zero reference potential</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-3 font-bold text-rose-400"><InlineMath math="\theta = 180^\circ" /></td>
                <td className="p-3"><InlineMath math="\tau = 0" /></td>
                <td className="p-3 text-rose-400"><InlineMath math="U_{\text{max}} = +mB" /></td>
                <td className="p-3 text-rose-300 font-sans font-medium">UNSTABLE EQUILIBRIUM</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 06: Angular SHM & Vibration Magnetometer */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <span>06. Small Angular Oscillations & The Vibration Magnetometer</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          When a freely suspended bar magnet is displaced by a small angle <InlineMath math="\theta" /> from its stable equilibrium position (<InlineMath math="\theta = 0" />) in a horizontal magnetic field <InlineMath math="B_H" />, the restoring torque acts to return it to the magnetic meridian:
        </p>

        <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3 text-xs sm:text-sm">
          <div className="py-1">
            <BlockMath math="\tau_{\text{restoring}} = -m B_H \sin\theta \approx -m B_H \theta \quad (\text{for small } \theta \ll 1\text{ rad})" />
          </div>
          <p className="text-slate-300">
            Applying Newton’s second rotational law <InlineMath math="\tau = I_{\text{rot}} \alpha = I_{\text{rot}} \frac{d^2\theta}{dt^2}" />, where <InlineMath math="I_{\text{rot}}" /> is the moment of inertia about the suspension axis:
          </p>
          <div className="py-1">
            <BlockMath math="I_{\text{rot}}\frac{d^2\theta}{dt^2} + m B_H \theta = 0 \implies \frac{d^2\theta}{dt^2} + \omega^2 \theta = 0, \quad \omega = \sqrt{\frac{m B_H}{I_{\text{rot}}}}" />
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl text-center">
            <BlockMath math="T = 2\pi\sqrt{\frac{I_{\text{rot}}}{m B_H}}, \quad f = \frac{1}{2\pi}\sqrt{\frac{m B_H}{I_{\text{rot}}}}" />
          </div>
          <p className="text-xs text-amber-300 font-mono">
            Key Application: Measuring the unknown horizontal component of Earth’s magnetic field <InlineMath math="B_H = \frac{4\pi^2 I_{\text{rot}}}{m T^2}" />.
          </p>
        </div>
      </section>

      {/* Section 07: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Gauge className="w-5 h-5 text-amber-400" />
          <span>07. Interactive Physics Simulation: Dipole Torque & Energy Lab</span>
        </h2>
        <DipoleRotationLab />
      </section>

      {/* Section 08: Rigorous Step-by-Step Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>08. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Three complete, mathematically rigorous instructional demonstrations adhering to the mandatory 8-part pedagogical architecture.
          </p>
        </div>

        {/* Example 2.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 2.1 • Ratio of Axial to Equatorial Field at 40 cm
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Core Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A short bar magnet has a magnetic dipole moment of <InlineMath math="m = 1.25\text{ A}\cdot\text{m}^2" />. Calculate the magnitude and direction of the magnetic field produced by this magnet at a distance of <InlineMath math="r = 40.0\text{ cm}" /> from its center on:
                <br />
                (a) its axial line, and
                <br />
                (b) its equatorial line.
                <br />
                Verify their ratio against the theoretical 2:1 far-field prediction.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Magnetic dipole moment: <InlineMath math="m = 1.25\text{ A}\cdot\text{m}^2" /></li>
                <li>Radial distance: <InlineMath math="r = 40.0\text{ cm} = 0.400\text{ m}" /></li>
                <li>Magnetic constant: <InlineMath math="\frac{\mu_0}{4\pi} = 1.00 \times 10^{-7}\text{ T}\cdot\text{m/A}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify the Governing Principles:</strong>
              <p className="text-slate-300">
                For a short magnetic dipole where distance <InlineMath math="r" /> is much greater than the magnet's length, the axial field magnitude is <InlineMath math="B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3}" /> pointing along <InlineMath math="\vec{m}" />, and the equatorial field magnitude is <InlineMath math="B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3}" /> pointing antiparallel to <InlineMath math="\vec{m}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3}, \quad B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3} = \frac{1}{2}B_{\text{axial}}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="r^3 = (0.400\text{ m})^3 = 0.0640\text{ m}^3 = 6.40 \times 10^{-2}\text{ m}^3" /></div>
                <div><InlineMath math="B_{\text{axial}} = (1.00 \times 10^{-7}\text{ T}\cdot\text{m/A}) \times \frac{2 \times (1.25\text{ A}\cdot\text{m}^2)}{6.40 \times 10^{-2}\text{ m}^3}" /></div>
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="B_{\text{axial}} = 10^{-7} \times \frac{2.50}{0.0640} = 10^{-7} \times 39.0625 = 3.906 \times 10^{-6}\text{ T} \approx 3.91\text{ }\mu\text{T}" /></div>
                <div><InlineMath math="B_{\text{eq}} = \frac{3.906 \times 10^{-6}\text{ T}}{2} = 1.953 \times 10^{-6}\text{ T} \approx 1.95\text{ }\mu\text{T}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Axial Field: <InlineMath math="B_{\text{axial}} = 3.91 \times 10^{-6}\text{ T} = 3.91\text{ }\mu\text{T}" /> (directed parallel to <InlineMath math="\vec{m}" />)
                <br />
                (b) Equatorial Field: <InlineMath math="B_{\text{eq}} = 1.95 \times 10^{-6}\text{ T} = 1.95\text{ }\mu\text{T}" /> (directed antiparallel to <InlineMath math="\vec{m}" />)
                <br />
                Ratio: <InlineMath math="B_{\text{axial}} / B_{\text{eq}} = 2.00" />, confirming the exact 2:1 ratio.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                At the same radial distance from a magnetic dipole, an observer along the axial line experiences twice the field strength of an observer along the equatorial line. Furthermore, a compass needle along the axis aligns parallel to <InlineMath math="\vec{m}" />, whereas along the equator it flips to align antiparallel.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 2.2 • Work & Torque from Stable to Unstable Equilibrium
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A magnetic needle of magnetic dipole moment <InlineMath math="m = 0.60\text{ A}\cdot\text{m}^2" /> rests in stable equilibrium inside a uniform magnetic field of flux density <InlineMath math="B = 0.40\text{ T}" />.
                <br />
                (a) How much mechanical work must an external agent perform to rotate the needle by <InlineMath math="60^\circ" />, by <InlineMath math="90^\circ" />, and completely reverse its direction by <InlineMath math="180^\circ" />?
                <br />
                (b) What is the magnitude of restoring torque acting on the needle at each of these three angular configurations?
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Dipole moment: <InlineMath math="m = 0.60\text{ A}\cdot\text{m}^2" /></li>
                <li>Uniform magnetic field: <InlineMath math="B = 0.40\text{ T}" /></li>
                <li>Initial angle: <InlineMath math="\theta_1 = 0^\circ" /> (stable equilibrium)</li>
                <li>Target angles: <InlineMath math="\theta_2 \in \{60^\circ, 90^\circ, 180^\circ\}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                Work done by external agent is equal to the increase in potential energy: <InlineMath math="W_{\text{ext}} = \Delta U = U(\theta_2) - U(\theta_1) = -mB(\cos\theta_2 - \cos\theta_1) = mB(1 - \cos\theta_2)" />. The restoring torque magnitude at any angle is <InlineMath math="\tau = mB\sin\theta" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="mB = (0.60\text{ A}\cdot\text{m}^2) \times (0.40\text{ T}) = 0.24\text{ J}" />
                <BlockMath math="W(\theta) = 0.24(1 - \cos\theta)\text{ J}, \quad \tau(\theta) = 0.24\sin\theta\text{ N}\cdot\text{m}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1.5 font-mono text-xs text-slate-300">
                <div>&bull; <InlineMath math="\text{For } \theta = 60^\circ: W = 0.24(1 - 0.5) = 0.12\text{ J}; \quad \tau = 0.24\sin(60^\circ) = 0.208\text{ N}\cdot\text{m}" /></div>
                <div>&bull; <InlineMath math="\text{For } \theta = 90^\circ: W = 0.24(1 - 0) = 0.24\text{ J}; \quad \tau = 0.24\sin(90^\circ) = 0.240\text{ N}\cdot\text{m} \text{ (Max Torque)}" /></div>
                <div>&bull; <InlineMath math="\text{For } \theta = 180^\circ: W = 0.24(1 - (-1)) = 0.48\text{ J}; \quad \tau = 0.24\sin(180^\circ) = 0.000\text{ N}\cdot\text{m} \text{ (Unstable)}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) External Work Done:
                <br />
                &bull; To <InlineMath math="60^\circ" />: <InlineMath math="W = 0.12\text{ J}" />
                <br />
                &bull; To <InlineMath math="90^\circ" />: <InlineMath math="W = 0.24\text{ J}" />
                <br />
                &bull; To <InlineMath math="180^\circ" />: <InlineMath math="W = 0.48\text{ J} = 2mB" /> (Maximum work)
                <br />
                (b) Restoring Torques: <InlineMath math="\tau(60^\circ) = 0.208\text{ N}\cdot\text{m}" />, <InlineMath math="\tau(90^\circ) = 0.24\text{ N}\cdot\text{m}" />, <InlineMath math="\tau(180^\circ) = 0" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Rotating a dipole from aligned (<InlineMath math="\theta = 0^\circ" />) to anti-aligned (<InlineMath math="\theta = 180^\circ" />) requires an external energy injection of exactly <InlineMath math="2mB" />. Although the torque vanishes at both <InlineMath math="0^\circ" /> and <InlineMath math="180^\circ" />, <InlineMath math="0^\circ" /> is a stable potential minimum while <InlineMath math="180^\circ" /> is an unstable potential peak.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 2.3 • Vibration Magnetometer Determination of Earth's Field
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Experimental
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A thin uniform magnetic needle of mass <InlineMath math="M = 15.0\text{ g}" /> and total length <InlineMath math="L = 8.00\text{ cm}" /> is suspended horizontally by a torsion-free silk thread in a laboratory where the horizontal component of Earth’s magnetic field is <InlineMath math="B_H" />. The needle completes <InlineMath math="20" /> complete small horizontal oscillations in <InlineMath math="40.0\text{ s}" />. If the magnetic dipole moment of the needle is <InlineMath math="m = 0.450\text{ A}\cdot\text{m}^2" />, determine:
                <br />
                (a) The moment of inertia <InlineMath math="I_{\text{rot}}" /> of the needle about the suspension axis passing through its center perpendicular to its length.
                <br />
                (b) The precise magnitude of Earth's horizontal field component <InlineMath math="B_H" /> in microtesla (<InlineMath math="\mu\text{T}" />).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Mass of needle: <InlineMath math="M = 15.0\text{ g} = 0.0150\text{ kg}" /></li>
                <li>Length of needle: <InlineMath math="L = 8.00\text{ cm} = 0.0800\text{ m}" /></li>
                <li>Oscillations count: <InlineMath math="N_{\text{osc}} = 20" /> in <InlineMath math="t = 40.0\text{ s}" /></li>
                <li>Dipole moment: <InlineMath math="m = 0.450\text{ A}\cdot\text{m}^2" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                A uniform thin rod pivoted at its center has rotational inertia <InlineMath math="I_{\text{rot}} = \frac{1}{12} M L^2" />. The period of small angular SHM in a horizontal field <InlineMath math="B_H" /> is <InlineMath math="T = 2\pi\sqrt{\frac{I_{\text{rot}}}{m B_H}}" />, which can be inverted to yield <InlineMath math="B_H = \frac{4\pi^2 I_{\text{rot}}}{m T^2}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="T = \frac{t}{N_{\text{osc}}} = \frac{40.0\text{ s}}{20} = 2.00\text{ s}" />
                <BlockMath math="I_{\text{rot}} = \frac{1}{12} M L^2, \quad B_H = \frac{4\pi^2 I_{\text{rot}}}{m T^2}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="I_{\text{rot}} = \frac{1}{12} \times (0.0150\text{ kg}) \times (0.0800\text{ m})^2" /></div>
                <div><InlineMath math="B_H = \frac{4 \times (3.1416)^2 \times I_{\text{rot}}}{(0.450\text{ A}\cdot\text{m}^2) \times (2.00\text{ s})^2}" /></div>
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="L^2 = 0.00640\text{ m}^2" /></div>
                <div><InlineMath math="I_{\text{rot}} = \frac{0.0150 \times 0.00640}{12} = \frac{9.60 \times 10^{-5}}{12} = 8.00 \times 10^{-6}\text{ kg}\cdot\text{m}^2" /></div>
                <div><InlineMath math="\text{Numerator} = 4 \times 9.8696 \times (8.00 \times 10^{-6}) = 3.158 \times 10^{-4}" /></div>
                <div><InlineMath math="\text{Denominator} = 0.450 \times 4.00 = 1.800" /></div>
                <div><InlineMath math="B_H = \frac{3.158 \times 10^{-4}}{1.800} = 1.754 \times 10^{-4}\text{ T} \approx 175.4\text{ }\mu\text{T}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Moment of Inertia: <InlineMath math="I_{\text{rot}} = 8.00 \times 10^{-6}\text{ kg}\cdot\text{m}^2" />
                <br />
                (b) Earth's Horizontal Field Component: <InlineMath math="B_H = 1.75 \times 10^{-4}\text{ T} = 175.4\text{ }\mu\text{T}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                The vibration magnetometer functions as an exquisitely sensitive physical pendulum whose restoring torque arises entirely from geomagnetic coupling <InlineMath math="\vec{m} \times \vec{B}_H" />. Because frequency scales with <InlineMath math="\sqrt{B_H}" />, measuring the period provides a direct laboratory determination of local geomagnetic field components.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Common Student Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>09. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Assuming a Net Translational Force Acts on a Dipole in a Uniform Field
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> In a <strong className="text-amber-300">uniform</strong> magnetic field, <InlineMath math="\vec{F}_{\text{net}} = +p\vec{B} - p\vec{B} = \vec{0}" />. There is strictly NO translational acceleration! The dipole experiences ONLY a net torque <InlineMath math="\vec{\tau} = \vec{m} \times \vec{B}" />. A net translational force arises <strong className="text-white">only</strong> when the external field is non-uniform (<InlineMath math="\vec{F} = \nabla(\vec{m} \cdot \vec{B})" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Forgetting the Vector Direction of the Equatorial Field
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Students often remember the scalar magnitude <InlineMath math="B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3}" /> but forget that as a vector, <InlineMath math="\vec{B}_{\text{eq}}" /> points <strong className="text-rose-400">antiparallel</strong> to <InlineMath math="\vec{m}" /> (<InlineMath math="\vec{B}_{\text{eq}} = -\frac{\mu_0}{4\pi}\frac{\vec{m}}{r^3}" />). In vector MCQ options, the negative sign is critical!
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Summary */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Module 02 Key Takeaway Summary</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Axial far-field: <InlineMath math="B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3}" /> (parallel to <InlineMath math="\vec{m}" />).</li>
          <li>Equatorial far-field: <InlineMath math="B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3}" /> (antiparallel to <InlineMath math="\vec{m}" />).</li>
          <li>Ratio: <InlineMath math="B_{\text{axial}} / B_{\text{eq}} = 2" /> at identical radial distances.</li>
          <li>General coordinates <InlineMath math="(r, \theta)" />: <InlineMath math="B = \frac{\mu_0}{4\pi}\frac{m}{r^3}\sqrt{1 + 3\cos^2\theta}" />, with <InlineMath math="\tan\alpha = \frac{1}{2}\tan\theta" />.</li>
          <li>Torque & Potential energy: <InlineMath math="\vec{\tau} = \vec{m} \times \vec{B}" /> and <InlineMath math="U = -\vec{m}\cdot\vec{B} = -mB\cos\theta" />.</li>
          <li>Vibration magnetometer period: <InlineMath math="T = 2\pi\sqrt{\frac{I_{\text{rot}}}{m B_H}}" />.</li>
        </ul>
      </section>
    </article>
  );
};
