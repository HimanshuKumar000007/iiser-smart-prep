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
import { SphericalMirrorLab } from './SphericalMirrorLab';

export const SphericalMirrorDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-2 font-mono">
          <span>Module 01</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Reflection by Spherical Mirrors — Image Formation, Ray Geometry & Mirror Formula
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          Build rigorous physical intuition for spherical mirrors: derive the paraxial focal relation <InlineMath math="f = R/2" />, establish the New Cartesian sign convention, derive the mirror equation and transverse magnification, and master all eight image formation configurations.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL INTUITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Intuition: What Changes When a Flat Mirror Curves?
        </h2>
        <p>
          In a plane flat mirror, every reflected ray obeys <InlineMath math="i = r" /> with respect to a surface normal that points in the exact same direction everywhere on the plane. Consequently, parallel rays of light remain strictly parallel upon reflection. A plane mirror neither converges nor diverges light; it merely redirects the wavefronts, creating a virtual, upright, same-sized image behind the glass.
        </p>
        <p>
          What happens when we curve the reflective boundary into a sphere? Because the surface normal at any point on a sphere points along the radius connecting that point to the sphere's geometric center (<InlineMath math="C" />), <em>the surface normal direction changes continuously from point to point across the mirror aperture</em>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <h4 className="text-amber-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              <Compass className="w-4 h-4" /> Concave (Converging) Mirrors
            </h4>
            <p className="text-xs text-slate-300">
              The reflective coating is on the <strong>inner surface</strong> of the hollow sphere. The surface normals slant inward toward the central optical axis. Incident parallel rays bounce inward and cross at a common physical point—producing real optical foci, high solar concentrations, and magnifying shave mirrors.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <h4 className="text-cyan-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              <Compass className="w-4 h-4" /> Convex (Diverging) Mirrors
            </h4>
            <p className="text-xs text-slate-300">
              The reflective coating is on the <strong>outer bulging surface</strong> of the sphere. The surface normals tilt outward away from the optical axis. Incident parallel rays bounce outward and diverge as if originating from a virtual focal point behind the mirror—providing wide panoramic fields of view in vehicle rear-view mirrors.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: GEOMETRY AND TERMINOLOGY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Geometry & Standard Optical Terminology
        </h2>
        <p>
          Before performing quantitative ray-tracing, we must define the anatomical landmarks of a spherical optical element with precision:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm">
          <ul className="space-y-2.5 list-disc list-inside text-slate-300">
            <li>
              <strong>Pole (<InlineMath math="P" />):</strong> The geometric center (vertex) of the spherical mirror surface. In all Cartesian calculations, the pole serves as the origin <InlineMath math="(0, 0)" />.
            </li>
            <li>
              <strong>Centre of Curvature (<InlineMath math="C" />):</strong> The center of the parent hollow glass sphere of which the mirror surface forms a part.
            </li>
            <li>
              <strong>Radius of Curvature (<InlineMath math="R" />):</strong> The radius of the parent sphere, representing the linear distance <InlineMath math="PC" />.
            </li>
            <li>
              <strong>Principal Axis:</strong> The straight line passing through both the pole <InlineMath math="P" /> and the center of curvature <InlineMath math="C" />. It serves as our optical <InlineMath math="x" />-axis.
            </li>
            <li>
              <strong>Principal Focus (<InlineMath math="F" />):</strong> For a concave mirror, it is the point on the principal axis where rays initially parallel to the axis physically converge after reflection. For a convex mirror, it is the point from which parallel reflected rays appear to diverge.
            </li>
            <li>
              <strong>Focal Length (<InlineMath math="f" />):</strong> The axial distance from the pole to the principal focus: <InlineMath math="f = PF" />.
            </li>
            <li>
              <strong>Linear Aperture:</strong> The effective diameter of the circular rim of the reflecting surface, representing the cross-sectional window through which light enters.
            </li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 03: LAWS OF REFLECTION AT CURVED SURFACES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Laws of Reflection & The Normal to a Spherical Surface
        </h2>
        <p>
          The fundamental law of reflection holds universally at every infinitesimal differential patch of a curved mirror:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\angle i = \angle r" />
          <span className="text-xs text-slate-400">
            (The incident ray, reflected ray, and surface normal all lie in the same plane)
          </span>
        </div>
        <p>
          The crucial geometric theorem in spherical optics states: <em>The normal to a spherical surface at any arbitrary point of incidence <InlineMath math="M" /> always passes through the Centre of Curvature <InlineMath math="C" />.</em>
        </p>
        <p>
          This occurs because the radius of a sphere is perpendicular to the tangent plane at every point on its surface. Therefore, to construct the normal at any point of incidence on a mirror, one simply draws the straight line from the center of curvature <InlineMath math="C" /> through the incidence point <InlineMath math="M" />.
        </p>
      </section>

      {/* ── SECTION 04: DERIVATION OF f = R / 2 ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Paraxial Relation: <InlineMath math="f = R/2" />
        </h2>
        <p>
          Consider a ray of light parallel to the principal axis striking a concave mirror at point <InlineMath math="M" />, at a height <InlineMath math="h" /> above the principal axis. Let <InlineMath math="C" /> be the center of curvature and <InlineMath math="P" /> be the pole.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4">
          <h4 className="text-sm font-bold text-amber-300 font-heading">Step-by-Step Geometric Derivation:</h4>
          <ol className="space-y-3 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Draw normal <InlineMath math="CM" />. The angle of incidence is <InlineMath math="\angle i = \angle AMC" />.
            </li>
            <li>
              By the law of reflection, the ray reflects through the principal focus <InlineMath math="F" />, so <InlineMath math="\angle CMF = \angle r = \angle i = \theta" />.
            </li>
            <li>
              Since the incident ray <InlineMath math="AM" /> is parallel to the principal axis <InlineMath math="CP" />, alternate interior angles are equal: <InlineMath math="\angle MCP = \theta" />.
            </li>
            <li>
              In triangle <InlineMath math="\Delta CMF" />, the exterior angle is <InlineMath math="\angle MFP = \angle MCP + \angle CMF = \theta + \theta = 2\theta" />.
            </li>
            <li>
              Drop a perpendicular from <InlineMath math="M" /> to the principal axis at <InlineMath math="D" />. Then:
              <BlockMath math="\tan \theta = \frac{MD}{CD}, \quad \tan(2\theta) = \frac{MD}{FD}" />
            </li>
            <li>
              <strong>Paraxial Approximation:</strong> If the aperture of the mirror is small compared to <InlineMath math="R" />, the angle <InlineMath math="\theta" /> is very small (<InlineMath math="\theta \ll 1\text{ rad}" />), and point <InlineMath math="D" /> essentially coincides with pole <InlineMath math="P" /> (<InlineMath math="CD \approx CP = R" />, <InlineMath math="FD \approx FP = f" />).
              Applying small-angle approximations <InlineMath math="\tan \theta \approx \theta" /> and <InlineMath math="\tan(2\theta) \approx 2\theta" />:
              <BlockMath math="\theta \approx \frac{h}{R}, \quad 2\theta \approx \frac{h}{f}" />
            </li>
            <li>
              Substituting <InlineMath math="\theta = h/R" /> into the second relation:
              <BlockMath math="2\left(\frac{h}{R}\right) = \frac{h}{f} \implies 2f = R \implies \boxed{f = \frac{R}{2}}" />
            </li>
          </ol>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
          <strong>Physical Caveat:</strong> The equation <InlineMath math="f = R/2" /> is <em>not an exact geometrical identity</em>; it is strictly an approximation valid only for <strong>paraxial rays</strong> (rays traveling close to and making small angles with the principal axis). Marginal rays striking near the edge of a deep spherical mirror converge closer to the pole than <InlineMath math="R/2" />, an optical defect known as <strong>spherical aberration</strong>.
        </div>
      </section>

      {/* ── SECTION 05: CARTESIAN SIGN CONVENTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The New Cartesian Sign Convention
        </h2>
        <p>
          To avoid sign ambiguities in competitive exams, NCERT and the IISER Aptitude Test strictly adhere to the <strong>New Cartesian Sign Convention</strong>:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
                Fundamental Coordinate Rules
              </span>
              <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                <li>All optical distances are measured from the <strong>Pole (<InlineMath math="P" />)</strong> as origin.</li>
                <li>The direction of <strong>incident light</strong> is chosen as the <strong>positive <InlineMath math="+x" /> direction</strong> (by convention, incident light travels from left to right).</li>
                <li>Distances measured in the direction of incident light are <strong>positive</strong>; distances measured against incident light are <strong>negative</strong>.</li>
                <li>Heights measured perpendicularly upward above the principal axis are <strong>positive (<InlineMath math="+y" />)</strong>; downward are <strong>negative (<InlineMath math="-y" />)</strong>.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                Sign Table for Mirrors
              </span>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 font-mono text-xs">
                <p>• <strong>Real Object (<InlineMath math="u" />):</strong> Always negative (<InlineMath math="u < 0" />)</p>
                <p>• <strong>Concave Mirror Focal Length:</strong> <InlineMath math="f < 0" />, <InlineMath math="R < 0" /></p>
                <p>• <strong>Convex Mirror Focal Length:</strong> <InlineMath math="f > 0" />, <InlineMath math="R > 0" /></p>
                <p>• <strong>Real Image Distance:</strong> <InlineMath math="v < 0" /> (in front of mirror)</p>
                <p>• <strong>Virtual Image Distance:</strong> <InlineMath math="v > 0" /> (behind mirror)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: DERIVATION OF MIRROR FORMULA ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Flame className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Mirror Equation & Transverse Magnification
        </h2>
        <p>
          Consider an object <InlineMath math="AB" /> of height <InlineMath math="h_o" /> placed perpendicular to the principal axis beyond the center of curvature of a concave mirror of focal length <InlineMath math="f" />. An inverted real image <InlineMath math="A'B'" /> of height <InlineMath math="h_i" /> is formed between <InlineMath math="C" /> and <InlineMath math="F" />.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">Geometric Derivation:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Triangles <InlineMath math="\Delta A'B'P" /> and <InlineMath math="\Delta ABP" /> are similar right-angled triangles:
              <BlockMath math="\frac{A'B'}{AB} = \frac{PB'}{PB}" />
            </li>
            <li>
              Applying Cartesian sign conventions: <InlineMath math="A'B' = -h_i" />, <InlineMath math="AB = +h_o" />, <InlineMath math="PB' = -v" />, <InlineMath math="PB = -u" />:
              <BlockMath math="\frac{-h_i}{h_o} = \frac{-v}{-u} \implies \frac{h_i}{h_o} = -\frac{v}{u}" />
              This defines the <strong>transverse magnification</strong>:
              <BlockMath math="\boxed{m = \frac{h_i}{h_o} = -\frac{v}{u}}" />
            </li>
            <li>
              Next, consider triangles <InlineMath math="\Delta A'B'F" /> and <InlineMath math="\Delta MPF" /> (where <InlineMath math="MP" /> is the perpendicular from the aperture point <InlineMath math="M" />, equal in height to <InlineMath math="AB" />):
              <BlockMath math="\frac{A'B'}{MP} = \frac{FB'}{FP} \implies \frac{-h_i}{h_o} = \frac{-v - (-f)}{-f} = \frac{-v + f}{-f} = \frac{v - f}{f}" />
            </li>
            <li>
              Equating the two expressions for magnification:
              <BlockMath math="-\frac{v}{u} = \frac{v - f}{f} \implies -\frac{v}{u} = \frac{v}{f} - 1" />
            </li>
            <li>
              Dividing the entire equation by <InlineMath math="v" />:
              <BlockMath math="-\frac{1}{u} = \frac{1}{f} - \frac{1}{v} \implies \boxed{\frac{1}{f} = \frac{1}{v} + \frac{1}{u}}" />
            </li>
          </ol>
        </div>

        <p>
          Expressing magnification directly in terms of <InlineMath math="f" /> and <InlineMath math="u" /> or <InlineMath math="f" /> and <InlineMath math="v" /> (extremely high-yield for rapid IISER IAT solving):
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{m = -\frac{v}{u} = \frac{f}{f - u} = \frac{f - v}{f}}" />
        </div>
      </section>

      {/* ── SECTION 07: IMAGE FORMATION CASES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Eye className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Comprehensive Image Formation Master Table
        </h2>
        <p>
          Every possible object position produces an unmistakable, mathematically deterministic image signature:
        </p>

        {/* Master Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 border-b border-white/10 text-amber-400 font-mono">
                <th className="p-3">Mirror</th>
                <th className="p-3">Object Position</th>
                <th className="p-3">Image Position</th>
                <th className="p-3">Relative Size</th>
                <th className="p-3">Nature & Orientation</th>
                <th className="p-3">Magnification <InlineMath math="m" /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3 font-bold text-white" rowSpan={6}>Concave</td>
                <td className="p-3">At infinity (<InlineMath math="u = -\infty" />)</td>
                <td className="p-3">At Focus <InlineMath math="F" /> (<InlineMath math="v = f" />)</td>
                <td className="p-3">Highly diminished (point)</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m \to -0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">Beyond <InlineMath math="C" /> (<InlineMath math="|u| > 2|f|" />)</td>
                <td className="p-3">Between <InlineMath math="F" /> and <InlineMath math="C" /></td>
                <td className="p-3">Diminished</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="-1 < m < 0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">At <InlineMath math="C" /> (<InlineMath math="u = -2f" />)</td>
                <td className="p-3">At <InlineMath math="C" /> (<InlineMath math="v = -2f" />)</td>
                <td className="p-3 font-bold text-white">Same size</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono text-emerald-400"><InlineMath math="m = -1" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">Between <InlineMath math="C" /> and <InlineMath math="F" /></td>
                <td className="p-3">Beyond <InlineMath math="C" /></td>
                <td className="p-3">Magnified (enlarged)</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m < -1" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3">At Focus <InlineMath math="F" /> (<InlineMath math="u = f" />)</td>
                <td className="p-3">At infinity (<InlineMath math="v = -\infty" />)</td>
                <td className="p-3">Infinitely enlarged</td>
                <td className="p-3 text-rose-300">Real & Inverted</td>
                <td className="p-3 font-mono"><InlineMath math="m \to -\infty" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-amber-500/5">
                <td className="p-3 font-bold text-amber-300">Between <InlineMath math="F" /> and Pole <InlineMath math="P" /></td>
                <td className="p-3 text-amber-300 font-bold">Behind mirror (<InlineMath math="v > 0" />)</td>
                <td className="p-3">Magnified</td>
                <td className="p-3 text-amber-300 font-bold">Virtual & Erect</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="m > +1" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-cyan-500/5">
                <td className="p-3 font-bold text-cyan-300" rowSpan={2}>Convex</td>
                <td className="p-3">At infinity (<InlineMath math="u = -\infty" />)</td>
                <td className="p-3">At Focus <InlineMath math="F" /> behind mirror</td>
                <td className="p-3">Highly diminished (point)</td>
                <td className="p-3 text-cyan-300">Virtual & Erect</td>
                <td className="p-3 font-mono"><InlineMath math="m \to +0" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-cyan-500/5">
                <td className="p-3">Any finite distance in front</td>
                <td className="p-3">Between <InlineMath math="P" /> and <InlineMath math="F" /> behind mirror</td>
                <td className="p-3">Diminished</td>
                <td className="p-3 text-cyan-300">Virtual & Erect</td>
                <td className="p-3 font-mono"><InlineMath math="0 < m < +1" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 08: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Spherical Mirror Ray-Tracing Engine
        </h2>
        <p className="text-sm text-slate-300">
          Experiment with object distance and focal lengths. Observe the dynamic intersection of paraxial rays, transitions from real inverted to virtual magnified images, and the behavior when crossing the focal point:
        </p>

        {/* Embedded Interactive Lab */}
        <SphericalMirrorLab />
      </section>

      {/* ── SECTION 09: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 1.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 1.1 • Concave Mirror Real Image Sizing
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> An object of height <InlineMath math="4.0\text{ cm}" /> is placed at a distance of <InlineMath math="25.0\text{ cm}" /> in front of a concave mirror having a focal length of <InlineMath math="15.0\text{ cm}" />. Determine the position, nature, and size of the formed image.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Quantities:</span>
              <p>• Object distance: <InlineMath math="u = -25.0\text{ cm}" /></p>
              <p>• Focal length (concave): <InlineMath math="f = -15.0\text{ cm}" /></p>
              <p>• Object height: <InlineMath math="h_o = +4.0\text{ cm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Governing Principle:</strong> The mirror equation relates object distance, focal length, and image distance for paraxial reflection.</p>
              <p><strong>Step 2 — Mathematical Formulation:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{1}{f} - \frac{1}{u}, \quad m = -\frac{v}{u} = \frac{h_i}{h_o}" />
              <p><strong>Step 3 — Substitution with Cartesian Signs:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{1}{-15.0} - \frac{1}{-25.0} = -\frac{1}{15.0} + \frac{1}{25.0}" />
              <p><strong>Step 4 — Evaluate Arithmetic:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{-5 + 3}{75.0} = \frac{-2}{75.0} \implies v = -\frac{75.0}{2} = -37.5\text{ cm}" />
              <p>Now determine magnification and image height:</p>
              <BlockMath math="m = -\frac{v}{u} = -\frac{-37.5}{-25.0} = -1.50" />
              <BlockMath math="h_i = m \times h_o = (-1.50) \times (4.0\text{ cm}) = -6.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="v = -37.5\text{ cm}, \quad h_i = -6.0\text{ cm}, \quad m = -1.50" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The negative sign of <InlineMath math="v" /> confirms the image is formed <InlineMath math="37.5\text{ cm}" /> in front of the mirror (on the same side as the object). It is a <strong>real, inverted</strong> image, enlarged by a factor of <InlineMath math="1.50\times" /> (<InlineMath math="|m| > 1" />), fully consistent with an object situated between <InlineMath math="C" /> (<InlineMath math="30\text{ cm}" />) and <InlineMath math="F" /> (<InlineMath math="15\text{ cm}" />).
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 1.2 • Automotive Convex Rear-View Mirror
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              NCERT Benchmark
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A convex mirror used for rear-view on an automobile has a radius of curvature of <InlineMath math="3.00\text{ m}" />. If a following bus is located at <InlineMath math="5.00\text{ m}" /> from the mirror, find the position, nature, and magnification of its image.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Quantities:</span>
              <p>• Radius of curvature: <InlineMath math="R = +3.00\text{ m} \implies f = +R/2 = +1.50\text{ m}" /></p>
              <p>• Object distance: <InlineMath math="u = -5.00\text{ m}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Governing Principle:</strong> Mirror formula for a convex diverging surface with positive focal length.</p>
              <p><strong>Step 2 — Mathematical Formulation:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{1}{f} - \frac{1}{u}, \quad m = -\frac{v}{u}" />
              <p><strong>Step 3 — Substitution:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{1}{+1.50} - \frac{1}{-5.00} = \frac{1}{1.50} + \frac{1}{5.00} = \frac{2}{3} + \frac{1}{5}" />
              <p><strong>Step 4 — Arithmetic:</strong></p>
              <BlockMath math="\frac{1}{v} = \frac{10 + 3}{15} = \frac{13}{15} \implies v = +\frac{15}{13} \approx +1.15\text{ m}" />
              <BlockMath math="m = -\frac{v}{u} = -\frac{+1.154}{-5.00} = +0.231" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="v = +1.15\text{ m}, \quad m = +0.231" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The positive image distance confirms that the image is formed <InlineMath math="1.15\text{ m}" /> <em>behind</em> the mirror (between pole <InlineMath math="P" /> and focus <InlineMath math="F" />). The positive magnification (<InlineMath math="+0.231" />) indicates that the image is <strong>virtual, upright</strong>, and reduced to approximately <InlineMath math="23\%" /> of the bus's true dimensions. This diminished size enables the convex mirror to provide an exceptionally wide field of view.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
              Example 1.3 • Reverse Diagnostic: Identifying Mirror Type
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono">
              IISER Aptitude Test Trap
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> When a small upright stamp is placed <InlineMath math="10.0\text{ cm}" /> in front of a spherical mirror, an erect virtual image is formed that is twice the size of the stamp (<InlineMath math="m = +2.0" />). Determine: (a) the type of mirror, (b) its focal length, and (c) the radius of curvature.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-purple-400 font-bold block">Given Quantities:</span>
              <p>• Object distance: <InlineMath math="u = -10.0\text{ cm}" /></p>
              <p>• Transverse magnification: <InlineMath math="m = +2.0" /> (erect & virtual)</p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Mirror Type from Magnification:</strong> A convex mirror <em>never</em> produces an enlarged image for a real object; its magnification is strictly bounded by <InlineMath math="0 < m < +1" />. Because <InlineMath math="m = +2.0 > 1" />, the mirror <strong>must be a Concave mirror</strong> operating in its shaving-mirror regime (object placed inside the focal length, <InlineMath math="|u| < |f|" />).</p>
              <p><strong>Step 2 — Mathematical Formulation:</strong></p>
              <BlockMath math="m = \frac{f}{f - u}" />
              <p><strong>Step 3 — Substitution:</strong></p>
              <BlockMath math="+2.0 = \frac{f}{f - (-10.0)} = \frac{f}{f + 10.0}" />
              <p><strong>Step 4 — Solve for <InlineMath math="f" />:</strong></p>
              <BlockMath math="2.0(f + 10.0) = f \implies 2f + 20.0 = f \implies f = -20.0\text{ cm}" />
              <p>Radius of curvature:</p>
              <BlockMath math="R = 2f = 2 \times (-20.0\text{ cm}) = -40.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                Mirror Type: Concave, <InlineMath math="f = -20.0\text{ cm}, \quad R = -40.0\text{ cm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The negative focal length validates our physical deduction that the mirror is concave. Since the stamp was positioned at <InlineMath math="10.0\text{ cm}" />, which is comfortably inside <InlineMath math="|f| = 20.0\text{ cm}" />, diverging reflected rays project backward behind the mirror at <InlineMath math="v = +20.0\text{ cm}" /> to yield an enlarged virtual image.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: IISER IAT TRAP DOORS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 10</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          IISER Aptitude Test Trap Door & Conceptual Pitfalls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 1: Dropping the Minus Sign in <InlineMath math="m = -v/u" />
            </h4>
            <p className="text-xs text-slate-300">
              Students often confuse the mirror magnification formula with the thin-lens magnification formula. In mirrors, <InlineMath math="m = -v/u" />. A real image has <InlineMath math="v < 0" /> and <InlineMath math="u < 0" />, which yields <InlineMath math="m = -(-v)/(-u) = -\text{positive}" /> (inverted). Dropping the initial minus sign falsely indicates an upright real image.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Believing Convex Mirrors Never Produce Real Images
            </h4>
            <p className="text-xs text-slate-300">
              A convex mirror always produces a virtual image <em>for a real object</em> (<InlineMath math="u < 0" />). However, if an incident beam converges toward a point behind the mirror, acting as a <strong>virtual object</strong> (<InlineMath math="u > 0" /> with <InlineMath math="0 < u < f" />), a convex mirror can indeed form a <strong>real image</strong>! Do not overlook virtual objects in competitive exams.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Assuming <InlineMath math="f = R/2" /> Depends on Surrounding Medium
            </h4>
            <p className="text-xs text-slate-300">
              Unlike a glass lens whose focal length quadruples when submerged in water, <strong>the focal length of a spherical mirror does not change at all when placed in water or any dielectric liquid!</strong> Reflection depends strictly on the law <InlineMath math="i = r" />, which is completely independent of the refractive index of the surrounding medium.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Forgetting Spherical Aberration for Deep Mirrors
            </h4>
            <p className="text-xs text-slate-300">
              For wide aperture spherical mirrors, marginal rays reflect to a focus closer to the pole than paraxial rays. To bring all parallel rays to an absolute, aberration-free single point focus (as required in astronomical telescopes and vehicle headlamps), the mirror geometry must be shaped as a <strong>paraboloid of revolution</strong>, not a sphere.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
