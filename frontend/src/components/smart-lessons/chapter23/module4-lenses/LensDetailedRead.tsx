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
  ArrowRight,
  Eye,
  Sliders
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { LensLab } from './LensLab';

export const LensDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-purple-950/40 via-slate-900 to-indigo-950/40 border border-purple-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400 mb-2 font-mono">
          <span>Module 04</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Spherical Surfaces & Lenses — Lens Maker’s Formula, Conjugate Foci & Optical Power
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          The mathematical core of geometrical optics: derive the single spherical interface equation, prove the Lens Maker’s formula, contrast thin-lens vs. mirror sign rules, analyze dioptric powers, and master multi-lens combinations.
        </p>
      </div>

      {/* ── SECTION 01: SPHERICAL REFRACTING SURFACES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Refraction at a Single Spherical Surface
        </h2>
        <p>
          Before studying thin lenses (which possess two curved boundaries), we must understand the fundamental physical unit: <strong>a single spherical boundary separating two transparent optical media of refractive indices <InlineMath math="n_1" /> and <InlineMath math="n_2" /></strong>.
        </p>
        <p>
          Let a convex spherical surface of radius of curvature <InlineMath math="R" /> separate Medium 1 (<InlineMath math="n_1" />) from Medium 2 (<InlineMath math="n_2" />). The pole <InlineMath math="P" /> is the vertex on the principal axis, and <InlineMath math="C" /> is the center of curvature.
        </p>
      </section>

      {/* ── SECTION 02: DERIVATION OF SPHERICAL REFRACTION FORMULA ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Single Spherical Interface Equation
        </h2>
        <p>
          Consider a point object <InlineMath math="O" /> on the principal axis in Medium 1. A ray <InlineMath math="OM" /> strikes the curved interface at <InlineMath math="M" />, making an angle of incidence <InlineMath math="i" /> with normal <InlineMath math="CM" />. The refracted ray bends into Medium 2 at angle <InlineMath math="r" /> and converges to meet the principal axis at image point <InlineMath math="I" />.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-purple-500/20 space-y-3">
          <h4 className="text-sm font-bold text-purple-300 font-heading">Paraxial Derivation:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Let the rays make small angles <InlineMath math="\alpha, \beta, \gamma" /> with the principal axis:
              <BlockMath math="\angle MOP = \alpha, \quad \angle MCP = \beta, \quad \angle MIP = \gamma" />
            </li>
            <li>
              From exterior angles of triangles <InlineMath math="\Delta OMC" /> and <InlineMath math="\Delta MIC" />:
              <BlockMath math="i = \alpha + \beta, \quad \beta = r + \gamma \implies r = \beta - \gamma" />
            </li>
            <li>
              By Snell’s law for paraxial rays (<InlineMath math="\sin \theta \approx \theta" />):
              <BlockMath math="n_1 i \approx n_2 r \implies n_1(\alpha + \beta) = n_2(\beta - \gamma)" />
            </li>
            <li>
              Rearranging angles:
              <BlockMath math="n_1 \alpha + n_2 \gamma = (n_2 - n_1)\beta" />
            </li>
            <li>
              Drop a perpendicular from <InlineMath math="M" /> to the principal axis at <InlineMath math="D" /> of height <InlineMath math="h" />. For small aperture, <InlineMath math="D \approx P" />:
              <BlockMath math="\alpha \approx \tan \alpha = \frac{h}{PO}, \quad \beta \approx \tan \beta = \frac{h}{PC}, \quad \gamma \approx \tan \gamma = \frac{h}{PI}" />
            </li>
            <li>
              Applying Cartesian sign conventions: <InlineMath math="PO = -u" />, <InlineMath math="PI = +v" />, <InlineMath math="PC = +R" />:
              <BlockMath math="n_1\left(\frac{h}{-u}\right) + n_2\left(\frac{h}{v}\right) = (n_2 - n_1)\left(\frac{h}{R}\right)" />
            </li>
            <li>
              Dividing by <InlineMath math="h" /> yields the celebrated <strong>Spherical Refraction Formula</strong>:
              <BlockMath math="\boxed{\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}}" />
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 03: INTRODUCTION TO THIN LENSES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Thin Lenses & Geometrical Classifications
        </h2>
        <p>
          A <strong>lens</strong> is a transparent optical medium bounded by two surfaces, at least one of which is spherical. A <strong>thin lens</strong> is one whose axial thickness is negligibly small compared to its radii of curvature and focal length.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-purple-500/20 space-y-2">
            <h4 className="font-bold text-purple-300 font-heading">Convex (Converging) Lenses</h4>
            <p className="text-slate-300">
              Thicker at the center than at the edges. In air, parallel rays converge to a real secondary focal point <InlineMath math="F_2" /> behind the lens (<InlineMath math="f > 0" />).
            </p>
            <p className="text-slate-400 font-mono text-[11px]">Types: Biconvex, Plano-convex, Concavo-convex.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <h4 className="font-bold text-cyan-300 font-heading">Concave (Diverging) Lenses</h4>
            <p className="text-slate-300">
              Thinner at the center than at the edges. In air, parallel rays diverge as if originating from a virtual focal point in front of the lens (<InlineMath math="f < 0" />).
            </p>
            <p className="text-slate-400 font-mono text-[11px]">Types: Biconcave, Plano-concave, Convexo-concave.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION OF LENS MAKER'S FORMULA ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Flame className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Lens Maker’s Formula
        </h2>
        <p>
          Consider a thin lens of material refractive index <InlineMath math="n_l" /> immersed in a surrounding medium of refractive index <InlineMath math="n_m" />. The lens has two spherical surfaces of radii <InlineMath math="R_1" /> and <InlineMath math="R_2" />.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-purple-500/20 space-y-3">
          <h4 className="text-sm font-bold text-purple-300 font-heading">Two-Surface Sequential Refraction:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              <strong>Surface 1 (Radius <InlineMath math="R_1" />):</strong> Light travels from medium <InlineMath math="n_m" /> into lens <InlineMath math="n_l" />. An object <InlineMath math="O" /> at distance <InlineMath math="u" /> forms an intermediate image <InlineMath math="I_1" /> at distance <InlineMath math="v_1" />:
              <BlockMath math="\frac{n_l}{v_1} - \frac{n_m}{u} = \frac{n_l - n_m}{R_1} \quad \text{--- (Eq. 1)}" />
            </li>
            <li>
              <strong>Surface 2 (Radius <InlineMath math="R_2" />):</strong> Light travels from lens <InlineMath math="n_l" /> back into medium <InlineMath math="n_m" />. The intermediate image <InlineMath math="I_1" /> acts as a <em>virtual object</em> at distance <InlineMath math="u_2 \approx v_1" /> (for a thin lens of thickness <InlineMath math="t \approx 0" />). It forms the final image <InlineMath math="I" /> at distance <InlineMath math="v" />:
              <BlockMath math="\frac{n_m}{v} - \frac{n_l}{v_1} = \frac{n_m - n_l}{R_2} = -\frac{n_l - n_m}{R_2} \quad \text{--- (Eq. 2)}" />
            </li>
            <li>
              <strong>Add Eq. 1 and Eq. 2:</strong> Notice the intermediate term <InlineMath math="\frac{n_l}{v_1}" /> cancels out perfectly!
              <BlockMath math="\frac{n_m}{v} - \frac{n_m}{u} = (n_l - n_m)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)" />
            </li>
            <li>
              Divide through by <InlineMath math="n_m" />:
              <BlockMath math="\frac{1}{v} - \frac{1}{u} = \left(\frac{n_l}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)" />
            </li>
            <li>
              When the object is at infinity (<InlineMath math="u = -\infty" />), the image forms at the focal length (<InlineMath math="v = f" />):
              <BlockMath math="\boxed{\frac{1}{f} = \left(\frac{n_l}{n_m} - 1\right)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)}" />
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 05: THIN LENS FORMULA & MAGNIFICATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Thin Lens Equation & Transverse Magnification
        </h2>
        <p>
          Equating the general conjugate relation to <InlineMath math="1/f" /> yields the universal <strong>Thin Lens Formula</strong>:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{\frac{1}{v} - \frac{1}{u} = \frac{1}{f}}" />
        </div>

        <p>
          The <strong>transverse magnification (<InlineMath math="m" />)</strong> of a lens is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{m = \frac{h_i}{h_o} = \frac{v}{u} = \frac{f}{f + u} = \frac{f - v}{f}}" />
        </div>

        <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs text-purple-200">
          <strong>Critical Sign Contrast with Mirrors:</strong>
          <ul className="mt-1.5 space-y-1 list-disc list-inside">
            <li><strong>Mirror Formula:</strong> <InlineMath math="\frac{1}{v} + \frac{1}{u} = \frac{1}{f}" />, with magnification <InlineMath math="m = -\frac{v}{u}" />.</li>
            <li><strong>Lens Formula:</strong> <InlineMath math="\frac{1}{v} - \frac{1}{u} = \frac{1}{f}" />, with magnification <InlineMath math="m = +\frac{v}{u}" />.</li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 06 & 07: IMAGE FORMATION MASTER TABLE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Eye className="w-4 h-4" />
          <span>Section 06 & 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Comprehensive Lens Image Formation Master Table
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 border-b border-white/10 text-purple-400 font-mono">
                <th className="p-3">Lens</th>
                <th className="p-3">Object Position</th>
                <th className="p-3">Image Position</th>
                <th className="p-3">Relative Size</th>
                <th className="p-3">Nature & Orientation</th>
                <th className="p-3">Magnification <InlineMath math="m" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3 font-bold text-white" rowSpan={6}>Convex (<InlineMath math="f > 0" />)</td>
                <td className="p-3">At infinity (<InlineMath math="u = -\infty" />)</td>
                <td className="p-3">At focus <InlineMath math="F_2" /> (<InlineMath math="v = +f" />)</td>
                <td className="p-3">Point size</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m \to -0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">Beyond <InlineMath math="2F_1" /> (<InlineMath math="|u| > 2f" />)</td>
                <td className="p-3">Between <InlineMath math="F_2" /> and <InlineMath math="2F_2" /></td>
                <td className="p-3">Diminished</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="-1 < m < 0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">At <InlineMath math="2F_1" /> (<InlineMath math="u = -2f" />)</td>
                <td className="p-3">At <InlineMath math="2F_2" /> (<InlineMath math="v = +2f" />)</td>
                <td className="p-3 font-bold text-white">Same size</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono text-emerald-400"><InlineMath math="m = -1.0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">Between <InlineMath math="2F_1" /> and <InlineMath math="F_1" /></td>
                <td className="p-3">Beyond <InlineMath math="2F_2" /> (<InlineMath math="v > 2f" />)</td>
                <td className="p-3">Magnified (enlarged)</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m < -1.0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">At focus <InlineMath math="F_1" /> (<InlineMath math="u = -f" />)</td>
                <td className="p-3">At infinity (<InlineMath math="v = +\infty" />)</td>
                <td className="p-3">Infinitely enlarged</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m \to -\infty" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-purple-500/5">
                <td className="p-3 font-bold text-amber-300">Inside focus (<InlineMath math="|u| < f" />)</td>
                <td className="p-3 text-amber-300 font-bold">In front of lens (<InlineMath math="v < 0" />)</td>
                <td className="p-3 font-bold">Magnified</td>
                <td className="p-3 text-amber-300 font-bold">Virtual & Erect</td>
                <td className="p-3 font-mono text-amber-300 font-bold"><InlineMath math="m > +1.0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-cyan-500/5">
                <td className="p-3 font-bold text-cyan-300">Concave (<InlineMath math="f < 0" />)</td>
                <td className="p-3">Any finite distance in front</td>
                <td className="p-3">Between optical center <InlineMath math="O" /> and <InlineMath math="F_1" /></td>
                <td className="p-3">Diminished</td>
                <td className="p-3 text-cyan-300">Virtual & Erect</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="0 < m < +1.0" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 08 & 09: POWER OF A LENS & COMBINATIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 08 & 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Power of a Lens & Combinations in Contact
        </h2>
        <p>
          The <strong>optical power (<InlineMath math="P" />)</strong> of a lens measures its ability to converge or diverge an incident beam of light. It is defined as the reciprocal of its focal length expressed in metres:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{P = \frac{1}{f\text{ (in metres)}} = \frac{100}{f\text{ (in cm)}}}" />
          <span className="text-xs text-slate-400">SI Unit: Dioptre (<InlineMath math="1\text{ D} = 1\text{ m}^{-1}" />)</span>
        </div>

        <p>
          • Converging (convex) lens: <InlineMath math="f > 0 \implies P > 0" /> (e.g., <InlineMath math="+2.5\text{ D}" />).<br />
          • Diverging (concave) lens: <InlineMath math="f < 0 \implies P < 0" /> (e.g., <InlineMath math="-1.5\text{ D}" />).
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-purple-500/20 space-y-3">
          <h4 className="text-sm font-bold text-purple-300 font-heading">Thin Lenses in Direct Physical Contact:</h4>
          <p className="text-xs sm:text-sm text-slate-300">
            For <InlineMath math="k" /> thin coaxial lenses in direct contact, the equivalent focal length and power add algebraically:
          </p>
          <BlockMath math="\boxed{P_{\text{eq}} = P_1 + P_2 + \dots + P_k}" />
          <BlockMath math="\boxed{\frac{1}{F_{\text{eq}}} = \frac{1}{f_1} + \frac{1}{f_2} + \dots + \frac{1}{f_k}}" />
          <p className="text-xs sm:text-sm text-slate-300">
            The overall transverse magnification is the product of individual magnifications:
          </p>
          <BlockMath math="\boxed{m_{\text{total}} = m_1 \times m_2 \times \dots \times m_k}" />
        </div>
      </section>

      {/* ── SECTION 10: INTERACTIVE LABORATORY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 10</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Thin Lens & Optical Power Engine
        </h2>
        <p className="text-sm text-slate-300">
          Manipulate lens type, focal length, object position, and surrounding medium. Test the fascinating phenomenon where a convex glass lens in dense liquid begins diverging:
        </p>

        {/* Embedded Interactive Lab */}
        <LensLab />
      </section>

      {/* ── SECTION 11: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 11</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 4.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
              Example 4.1 • Single Curved Glass Interface
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono">
              NCERT Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Light from a point source in air (<InlineMath math="n_1 = 1.0" />) falls on a convex spherical glass surface (<InlineMath math="n_2 = 1.5" />) of radius of curvature <InlineMath math="R = +20.0\text{ cm}" />. The distance of the light source from the glass surface is <InlineMath math="100.0\text{ cm}" />. At what position is the image formed inside the glass?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-purple-400 font-bold block">Given Quantities:</span>
              <p>• <InlineMath math="n_1 = 1.0" />, <InlineMath math="n_2 = 1.5" /></p>
              <p>• Object distance: <InlineMath math="u = -100.0\text{ cm}" /></p>
              <p>• Radius of curvature: <InlineMath math="R = +20.0\text{ cm}" /> (center lies in glass)</p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Principle:</strong> Single spherical boundary refraction formula: <InlineMath math="\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}" />.</p>
              <p><strong>Step 2 — Substitute Values:</strong></p>
              <BlockMath math="\frac{1.5}{v} - \frac{1.0}{-100.0} = \frac{1.5 - 1.0}{+20.0}" />
              <BlockMath math="\frac{1.5}{v} + \frac{1}{100.0} = \frac{0.5}{20.0} = \frac{1}{40.0}" />
              <p><strong>Step 3 — Solve for <InlineMath math="v" />:</strong></p>
              <BlockMath math="\frac{1.5}{v} = \frac{1}{40.0} - \frac{1}{100.0} = \frac{5 - 2}{200.0} = \frac{3}{200.0}" />
              <BlockMath math="v = \frac{1.5 \times 200.0}{3} = \frac{300.0}{3} = +100.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="v = +100.0\text{ cm}" /> inside the glass medium
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The positive sign denotes that the refracted rays physically converge at a point <InlineMath math="100.0\text{ cm}" /> inside the glass, forming a genuine <strong>real image</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 4.2 • Lens Maker’s Formula: Submerged Quadrupling Effect
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A biconvex lens of crown glass (<InlineMath math="n_g = 1.50" />) has a focal length of <InlineMath math="20.0\text{ cm}" /> in air. Calculate its new focal length when it is completely immersed in water (<InlineMath math="n_w = 1.333 = 4/3" />).
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Quantities:</span>
              <p>• <InlineMath math="f_{\text{air}} = +20.0\text{ cm}" /></p>
              <p>• <InlineMath math="n_g = 1.50 = 3/2" />, <InlineMath math="n_w = 4/3" />, <InlineMath math="n_{\text{air}} = 1.00" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Lens Maker’s Formula in Air:</strong></p>
              <BlockMath math="\frac{1}{f_{\text{air}}} = (n_g - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right) \implies \frac{1}{20} = (1.5 - 1) K = 0.5 K \implies K = \frac{1}{10}\text{ cm}^{-1}" />
              <p><strong>Step 2 — Lens Maker’s Formula in Water:</strong></p>
              <BlockMath math="\frac{1}{f_{\text{water}}} = \left(\frac{n_g}{n_w} - 1\right) K = \left(\frac{3/2}{4/3} - 1\right) K = \left(\frac{9}{8} - 1\right) K = \frac{1}{8} K" />
              <p><strong>Step 3 — Ratio and Evaluation:</strong></p>
              <BlockMath math="\frac{f_{\text{water}}}{f_{\text{air}}} = \frac{n_g - 1}{\frac{n_g}{n_w} - 1} = \frac{0.5}{1/8} = 4.00" />
              <BlockMath math="f_{\text{water}} = 4.00 \times f_{\text{air}} = 4.00 \times 20.0\text{ cm} = +80.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="f_{\text{water}} = +80.0\text{ cm} \quad (4 \times f_{\text{air}})" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Because the relative refractive index contrast drops significantly (<InlineMath math="n_{\text{rel}} = 1.5/1.33 = 1.125" /> compared to <InlineMath math="1.5/1.0 = 1.5" /> in air), light rays bend far less sharply at each surface. The focal length quadruples and the lens converges much more gently.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 4.3 • Convex Lens Real-to-Virtual Image Transition
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Diagnostic Regimes
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A convex lens has a focal length of <InlineMath math="f = +10.0\text{ cm}" />. Compare the image distance, magnification, and nature when an illuminated object is placed at: (a) <InlineMath math="u = -15.0\text{ cm}" />, and (b) <InlineMath math="u = -8.0\text{ cm}" />.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Case (a): Object at <InlineMath math="u = -15.0\text{ cm}" /> (Between <InlineMath math="2F" /> and <InlineMath math="F" />):</strong></p>
              <BlockMath math="\frac{1}{v_a} = \frac{1}{f} + \frac{1}{u} = \frac{1}{10.0} + \frac{1}{-15.0} = \frac{3 - 2}{30.0} = \frac{1}{30.0} \implies v_a = +30.0\text{ cm}" />
              <BlockMath math="m_a = \frac{v_a}{u} = \frac{+30.0}{-15.0} = -2.00 \quad (\text{Real, Inverted, Magnified})" />

              <p><strong>Case (b): Object at <InlineMath math="u = -8.0\text{ cm}" /> (Inside focal length <InlineMath math="F" />):</strong></p>
              <BlockMath math="\frac{1}{v_b} = \frac{1}{10.0} + \frac{1}{-8.0} = \frac{4 - 5}{40.0} = -\frac{1}{40.0} \implies v_b = -40.0\text{ cm}" />
              <BlockMath math="m_b = \frac{v_b}{u} = \frac{-40.0}{-8.0} = +5.00 \quad (\text{Virtual, Erect, Magnified})" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                Case (a): <InlineMath math="v = +30.0\text{ cm}, m = -2.00" /> (Real) • Case (b): <InlineMath math="v = -40.0\text{ cm}, m = +5.00" /> (Virtual)
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Moving the object from outside to inside the focal point causes the image to flip from a real, inverted image behind the lens into a magnified, upright virtual image on the same side as the object (the operating principle of a magnifying glass).
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.4 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 4.4 • Combination of Thin Lenses in Contact & Dioptres
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              Optometry Calculation
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A convex lens of focal length <InlineMath math="20.0\text{ cm}" /> and a concave lens of focal length <InlineMath math="25.0\text{ cm}" /> are placed in direct coaxial physical contact. Find: (a) the optical power of each lens, (b) the total equivalent power of the combination, and (c) the effective focal length and nature of the doublet.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Individual Powers in Dioptres:</strong></p>
              <BlockMath math="P_1 = \frac{1}{+0.200\text{ m}} = +5.00\text{ D}, \quad P_2 = \frac{1}{-0.250\text{ m}} = -4.00\text{ D}" />
              <p><strong>Step 2 — Combine Powers:</strong></p>
              <BlockMath math="P_{\text{eq}} = P_1 + P_2 = +5.00\text{ D} + (-4.00\text{ D}) = +1.00\text{ D}" />
              <p><strong>Step 3 — Find Equivalent Focal Length:</strong></p>
              <BlockMath math="F_{\text{eq}} = \frac{1}{P_{\text{eq}}} = \frac{1}{+1.00\text{ D}} = +1.00\text{ m} = +100.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="P_{\text{eq}} = +1.00\text{ D}, \quad F_{\text{eq}} = +100.0\text{ cm}" /> (Converging doublet)
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Because the converging lens has a shorter focal length than the diverging lens (<InlineMath math="20\text{ cm} < 25\text{ cm}" />), its positive power dominates (<InlineMath math="+5\text{ D} > 4\text{ D}" />). The combination acts as a net converging lens with a long focal length of <InlineMath math="1\text{ metre}" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 12: IISER IAT TRAP DOORS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 12</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          IISER Aptitude Test Trap Door & Conceptual Pitfalls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 1: Lens Inversion in Denser Liquids
            </h4>
            <p className="text-xs text-slate-300">
              In air, a biconvex glass lens is converging (<InlineMath math="f > 0" />). But what happens if it is placed in carbon disulfide (<InlineMath math="n = 1.63 > 1.50" />)? From Lens Maker’s formula, <InlineMath math="(n_l/n_m - 1) = (1.50/1.63 - 1) < 0" />. <strong>The convex lens becomes a diverging lens!</strong> Never assume lens shape alone fixes optical nature; surrounding medium is equally critical.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Cutting a Lens Vertically vs Horizontally
            </h4>
            <p className="text-xs text-slate-300">
              • <strong>Cut horizontally along principal axis:</strong> Each half retains both radii of curvature <InlineMath math="R_1, R_2" />. Focal length <InlineMath math="f" /> is <strong>unchanged</strong>! However, aperture area is halved, so image intensity drops to <InlineMath math="I/2" />.<br />
              • <strong>Cut vertically across aperture into two plano-convex halves:</strong> One surface becomes flat (<InlineMath math="R \to \infty" />). The focal length of each half <strong>doubles (<InlineMath math="2f" />)</strong>, and power is halved (<InlineMath math="P/2" />)!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Forgetting Units When Computing Dioptres
            </h4>
            <p className="text-xs text-slate-300">
              A student writes: "Lens has focal length <InlineMath math="25\text{ cm}" />, so <InlineMath math="P = 1/25 = 0.04\text{ D}" />." This is a disastrous error! Dioptre requires metres: <InlineMath math="P = 1/(0.25\text{ m}) = +4.00\text{ D}" /> (off by a factor of 100!).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Covering Half a Lens with Black Paper
            </h4>
            <p className="text-xs text-slate-300">
              Does covering the top half of a lens produce only half of the image? <strong>No!</strong> Every point on the lens receives rays from every point of the object. A complete, unclipped image is still formed at the exact same location, but with <strong>reduced brightness (half intensity)</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
