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
  Sliders,
  Sparkles
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { PrismLab } from './PrismLab';

export const PrismDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-pink-950/40 via-slate-900 to-indigo-950/40 border border-pink-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-pink-400 mb-2 font-mono">
          <span>Module 05</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Refraction Through a Prism — Minimum Deviation & Chromatic Dispersion
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          Explore angular deviation across non-parallel interfaces: derive the fundamental prism relations, prove the condition of minimum deviation, determine refractive indices with spectrometer precision, and investigate wavelength-dependent dispersion.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL INTUITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Intuition: Parallel Slabs vs. Triangular Prisms
        </h2>
        <p>
          In Module 02, we proved that when a ray of light passes through a rectangular glass slab with <strong>parallel faces</strong>, the refraction at the first face is exactly undone by the equal-and-opposite refraction at the second face. The emergent ray exits in the exact same direction as the incident ray (<InlineMath math="e = i" />), yielding <em>zero angular deviation (<InlineMath math="\delta = 0" />)</em>.
        </p>
        <p>
          What happens when the two refracting interfaces are deliberately inclined at an angle to each other, forming a <strong>triangular prism</strong>? Because the surface normals at the two faces are no longer parallel, the bending at the second face <strong>compounds</strong> the bending at the first face instead of canceling it. Light experiences a permanent angular change in direction called the <strong>Angle of Deviation (<InlineMath math="\delta" />)</strong>, bending decisively toward the thicker base of the prism.
        </p>
      </section>

      {/* ── SECTION 02: GEOMETRY OF A PRISM ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Geometry of a Triangular Prism: Deriving <InlineMath math="r_1 + r_2 = A" /> and <InlineMath math="\delta = i + e - A" />
        </h2>
        <p>
          Consider a principal cross-section of a triangular glass prism <InlineMath math="ABC" /> with refracting apex angle <InlineMath math="A" />. A monochromatic ray <InlineMath math="PQ" /> enters face <InlineMath math="AB" /> at angle of incidence <InlineMath math="i" />, refracts along <InlineMath math="QR" /> at angle <InlineMath math="r_1" />, strikes face <InlineMath math="AC" /> at internal angle of incidence <InlineMath math="r_2" />, and emerges into air along <InlineMath math="RS" /> at angle of emergence <InlineMath math="e" />.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-pink-500/20 space-y-3">
          <h4 className="text-sm font-bold text-pink-300 font-heading">Geometric Proof:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Let the surface normals drawn at <InlineMath math="Q" /> and <InlineMath math="R" /> intersect at point <InlineMath math="N" />.
            </li>
            <li>
              In quadrilateral <InlineMath math="AQNR" />, since the angles at <InlineMath math="Q" /> and <InlineMath math="R" /> with the normals are right angles (<InlineMath math="90^\circ" />):
              <BlockMath math="\angle AQNR = 360^\circ \implies \angle A + \angle QNR = 180^\circ \quad \text{--- (Eq. 1)}" />
            </li>
            <li>
              In triangle <InlineMath math="\Delta QNR" />, the sum of internal angles equals <InlineMath math="180^\circ" />:
              <BlockMath math="r_1 + r_2 + \angle QNR = 180^\circ \quad \text{--- (Eq. 2)}" />
            </li>
            <li>
              Comparing Eq. 1 and Eq. 2 directly yields the first fundamental prism relation:
              <BlockMath math="\boxed{r_1 + r_2 = A}" />
            </li>
            <li>
              Now consider the total angular deviation <InlineMath math="\delta" />. The deviation at the first face is <InlineMath math="\delta_1 = i - r_1" />, and the deviation at the second face is <InlineMath math="\delta_2 = e - r_2" />.
            </li>
            <li>
              By exterior angle theorem, the total deviation is the sum of deviations at both faces:
              <BlockMath math="\delta = \delta_1 + \delta_2 = (i - r_1) + (e - r_2) = i + e - (r_1 + r_2)" />
            </li>
            <li>
              Substituting <InlineMath math="r_1 + r_2 = A" />:
              <BlockMath math="\boxed{\delta = i + e - A}" />
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 03: MINIMUM DEVIATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Condition of Minimum Deviation & The Prism Formula
        </h2>
        <p>
          If we plot deviation <InlineMath math="\delta" /> as a function of incidence angle <InlineMath math="i" />, we observe a distinctive U-shaped curve. As <InlineMath math="i" /> increases from small values, <InlineMath math="\delta" /> first decreases, reaches a unique minimum value <InlineMath math="\delta_m" />, and thereafter increases.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-pink-500/20 space-y-3">
          <h4 className="text-sm font-bold text-pink-300 font-heading">Physical Symmetry at Minimum Deviation:</h4>
          <p className="text-xs sm:text-sm text-slate-300">
            By the Principle of Reversibility, a ray incident at <InlineMath math="i" /> that emerges at <InlineMath math="e" /> undergoes the exact same deviation <InlineMath math="\delta" /> if reversed (incident at <InlineMath math="e" />, emerging at <InlineMath math="i" />). For any general deviation <InlineMath math="\delta > \delta_m" />, there are two distinct angles of incidence that produce it.
          </p>
          <p className="text-xs sm:text-sm text-slate-300">
            At the unique minimum point <InlineMath math="\delta = \delta_m" />, the two angles must merge into one identical value by symmetry:
          </p>
          <div className="text-center font-mono py-1">
            <BlockMath math="\boxed{i = e} \quad \text{and} \quad \boxed{r_1 = r_2 = r}" />
          </div>
          <p className="text-xs text-slate-300">
            Substituting these into our two fundamental relations:
          </p>
          <BlockMath math="r_1 + r_2 = A \implies 2r = A \implies \boxed{r = \frac{A}{2}}" />
          <BlockMath math="\delta_m = i + e - A \implies \delta_m = 2i - A \implies \boxed{i = \frac{A + \delta_m}{2}}" />
          <p className="text-xs text-slate-300">
            Substituting <InlineMath math="i" /> and <InlineMath math="r" /> into Snell’s Law (<InlineMath math="n = \frac{\sin i}{\sin r}" />) yields the celebrated <strong>Prism Formula</strong>:
          </p>
          <div className="text-center font-mono py-2">
            <BlockMath math="\boxed{n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}}" />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: THIN PRISM APPROXIMATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Thin Prism Small-Angle Approximation
        </h2>
        <p>
          A <strong>thin prism</strong> (or small-angled prism) is one whose refracting angle is small, typically <InlineMath math="A \le 10^\circ" />. When light strikes a thin prism at small incidence angles, the angles <InlineMath math="i, r_1, r_2, e" /> are all small.
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono space-y-2">
          <p className="text-xs text-slate-300">Applying small-angle approximations <InlineMath math="\sin \theta \approx \theta" /> (in radians):</p>
          <BlockMath math="i \approx n r_1, \quad e \approx n r_2" />
          <BlockMath math="\delta = i + e - A \approx n r_1 + n r_2 - A = n(r_1 + r_2) - A" />
          <p className="text-xs text-slate-300">Since <InlineMath math="r_1 + r_2 = A" />:</p>
          <BlockMath math="\boxed{\delta \approx (n - 1)A}" />
        </div>
        <p className="text-xs text-amber-300/90">
          <strong>Key Insight:</strong> For a thin prism, the deviation is approximately independent of the angle of incidence, depending solely on the refractive index <InlineMath math="n" /> and the prism angle <InlineMath math="A" />!
        </p>
      </section>

      {/* ── SECTION 05 & 06: DISPERSION & DISPERSIVE POWER ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Section 05 & 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Chromatic Dispersion, Angular Dispersion & Dispersive Power
        </h2>
        <p>
          Why does a glass prism separate a beam of white sunlight into a spectrum of colors (VIBGYOR)?
        </p>
        <p>
          In a vacuum, all electromagnetic waves travel at the exact same speed <InlineMath math="c" /> regardless of frequency. However, inside a material dielectric (like glass), the electronic polarization of bound atomic electrons depends on wave frequency. This is described empirically by <strong>Cauchy’s Dispersion Formula</strong>:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="n(\lambda) = A_c + \frac{B_c}{\lambda^2} + \frac{C_c}{\lambda^4} + \dots" />
        </div>
        <p>
          Because violet light has a much shorter wavelength than red light (<InlineMath math="\lambda_{\text{violet}} \approx 400\text{ nm} < \lambda_{\text{red}} \approx 700\text{ nm}" />):
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="n_{\text{violet}} > n_{\text{red}} \implies \boxed{\delta_{\text{violet}} > \delta_{\text{red}}}" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-pink-300 font-heading">Angular Dispersion (<InlineMath math="\theta" />)</h4>
            <p className="text-slate-300">
              The angular separation between the extreme violet and red rays emerging from a thin prism:
            </p>
            <BlockMath math="\theta = \delta_V - \delta_R \approx (n_V - n_R)A" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-cyan-300 font-heading">Dispersive Power (<InlineMath math="\omega" />)</h4>
            <p className="text-slate-300">
              The ratio of angular dispersion to mean deviation (<InlineMath math="\delta_Y" /> of yellow light):
            </p>
            <BlockMath math="\omega = \frac{\theta}{\delta_Y} = \frac{n_V - n_R}{n_Y - 1}" />
            <p className="text-[10px] text-slate-400 font-mono">Characteristic property of the glass material alone (independent of prism angle <InlineMath math="A" />).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: INTERACTIVE LABORATORY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Prism Deviation & Dispersion
        </h2>
        <p className="text-sm text-slate-300">
          Adjust the prism angle <InlineMath math="A" />, refractive index <InlineMath math="n" />, and angle of incidence <InlineMath math="i" />. Observe how the net deviation <InlineMath math="\delta" /> varies and pinpoint the exact minimum deviation condition. Switch to white light mode to observe rainbow dispersion:
        </p>

        {/* Embedded Interactive Lab */}
        <PrismLab />
      </section>

      {/* ── SECTION 08: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-pink-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 5.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-pink-400 uppercase tracking-wider">
              Example 5.1 • Deviation Through a 60° Equilateral Prism
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A ray of light is incident at an angle of <InlineMath math="45.0^\circ" /> on one face of an equilateral triangular glass prism (<InlineMath math="A = 60.0^\circ" />) having a refractive index of <InlineMath math="n = 1.50" />. Determine: (a) the angle of emergence <InlineMath math="e" />, and (b) the total angle of deviation <InlineMath math="\delta" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-pink-400 font-bold block">Given Quantities:</span>
              <p>• Prism angle: <InlineMath math="A = 60.0^\circ" /></p>
              <p>• Refractive index: <InlineMath math="n = 1.50" /></p>
              <p>• Incident angle: <InlineMath math="i = 45.0^\circ" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — First Surface Refraction (<InlineMath math="r_1" />):</strong></p>
              <BlockMath math="\sin r_1 = \frac{\sin i}{n} = \frac{\sin(45.0^\circ)}{1.50} = \frac{0.7071}{1.50} \approx 0.4714 \implies r_1 = \arcsin(0.4714) \approx 28.13^\circ" />
              <p><strong>Step 2 — Internal Incidence at Second Face (<InlineMath math="r_2" />):</strong></p>
              <BlockMath math="r_1 + r_2 = A \implies r_2 = A - r_1 = 60.0^\circ - 28.13^\circ = 31.87^\circ" />
              <p><strong>Step 3 — Angle of Emergence (<InlineMath math="e" />):</strong></p>
              <BlockMath math="\sin e = n \sin r_2 = 1.50 \times \sin(31.87^\circ) = 1.50 \times 0.5280 = 0.7920" />
              <BlockMath math="e = \arcsin(0.7920) \approx 52.37^\circ" />
              <p><strong>Step 4 — Calculate Total Angular Deviation:</strong></p>
              <BlockMath math="\delta = i + e - A = 45.0^\circ + 52.37^\circ - 60.0^\circ = 37.37^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="e \approx 52.4^\circ, \quad \delta \approx 37.4^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The beam emerges from the opposite face turned downward by <InlineMath math="37.4^\circ" /> relative to its original propagation vector.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 5.2 • Spectrometer Minimum Deviation Precision Formula
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Laboratory Physics
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> In a precision laboratory spectrometer experiment, an equilateral triangular prism (<InlineMath math="A = 60.0^\circ" />) is adjusted for minimum deviation. The angle of minimum deviation is measured to be <InlineMath math="\delta_m = 38.0^\circ" />. Calculate the refractive index of the glass material.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Principle:</strong> At minimum deviation, the ray passes symmetrically through the prism, satisfying the exact Prism Formula:</p>
              <BlockMath math="n = \frac{\sin\left(\frac{A + \delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}" />
              <p><strong>Step 2 — Evaluate Angles:</strong></p>
              <BlockMath math="\frac{A + \delta_m}{2} = \frac{60.0^\circ + 38.0^\circ}{2} = \frac{98.0^\circ}{2} = 49.0^\circ, \quad \frac{A}{2} = \frac{60.0^\circ}{2} = 30.0^\circ" />
              <p><strong>Step 3 — Substitute and Calculate <InlineMath math="n" />:</strong></p>
              <BlockMath math="n = \frac{\sin(49.0^\circ)}{\sin(30.0^\circ)} = \frac{0.7547}{0.5000} \approx 1.509" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="n = 1.509 \quad (\text{Precision Index of Glass})" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> This is the exact analytical procedure used in physical laboratories and optical metrology to determine unknown refractive indices to 4 decimal places.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 5.3 • Thin Prism Angular Dispersion & Dispersive Power
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Chromatic Optics
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A thin crown glass prism of angle <InlineMath math="A = 6.00^\circ" /> has refractive indices for violet, red, and yellow light of <InlineMath math="n_V = 1.523" />, <InlineMath math="n_R = 1.514" />, and <InlineMath math="n_Y = 1.518" /> respectively. Find: (a) the mean deviation, (b) the angular dispersion between violet and red, and (c) the dispersive power of the crown glass.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Mean Deviation (<InlineMath math="\delta_Y" />):</strong></p>
              <BlockMath math="\delta_Y = (n_Y - 1)A = (1.518 - 1) \times 6.00^\circ = 0.518 \times 6.00^\circ = 3.108^\circ" />
              <p><strong>Step 2 — Calculate Angular Dispersion (<InlineMath math="\theta" />):</strong></p>
              <BlockMath math="\theta = \delta_V - \delta_R = (n_V - n_R)A = (1.523 - 1.514) \times 6.00^\circ = 0.009 \times 6.00^\circ = 0.054^\circ \quad (3.24')" />
              <p><strong>Step 3 — Calculate Dispersive Power (<InlineMath math="\omega" />):</strong></p>
              <BlockMath math="\omega = \frac{\theta}{\delta_Y} = \frac{n_V - n_R}{n_Y - 1} = \frac{1.523 - 1.514}{1.518 - 1} = \frac{0.009}{0.518} \approx 0.01737" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\delta_Y \approx 3.11^\circ, \quad \theta \approx 0.054^\circ \quad (3.24'), \quad \omega \approx 0.0174" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The beam is deviated as a whole by <InlineMath math="3.11^\circ" /> while fanning out into an angular spectrum of <InlineMath math="0.054^\circ" />. The dispersive power <InlineMath math="\omega \approx 0.0174" /> is dimensionless and describes the inherent chromatic spreading efficiency of crown glass.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: IISER IAT TRAP DOORS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          IISER Aptitude Test Trap Door & Conceptual Pitfalls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 1: Applying <InlineMath math="\delta = (n-1)A" /> to an Equilateral Prism
            </h4>
            <p className="text-xs text-slate-300">
              The formula <InlineMath math="\delta \approx (n-1)A" /> is strictly valid only when <InlineMath math="A \le 10^\circ" />. Applying it to an equilateral prism (<InlineMath math="A = 60^\circ, n = 1.5" />) gives <InlineMath math="\delta = (1.5 - 1) \times 60^\circ = 30^\circ" />, whereas the true minimum deviation is <InlineMath math="\delta_m \approx 37.2^\circ" /> (an error of over <InlineMath math="24\%" />!). For large <InlineMath math="A" />, you must use the exact trigonometric formula.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Limiting Angle of a Prism (No Emergence Condition)
            </h4>
            <p className="text-xs text-slate-300">
              If the prism angle <InlineMath math="A > 2C" /> (where <InlineMath math="C" /> is the critical angle), <strong>no ray can emerge from the second face regardless of the angle of incidence!</strong> Even at glancing incidence (<InlineMath math="i = 90^\circ \implies r_1 = C" />), <InlineMath math="r_2 = A - C > C" />, so the ray always suffers total internal reflection at the second face.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Achromatic Combination of Prisms
            </h4>
            <p className="text-xs text-slate-300">
              Can we produce deviation without dispersion? Yes, by combining two prisms of crown and flint glasses placed in opposition: <InlineMath math="\theta_{\text{net}} = (n_V - n_R)A - (n_V' - n_R')A' = 0 \implies \frac{A'}{A} = \frac{n_V - n_R}{n_V' - n_R'}" />. This is an <strong>achromatic prism doublet</strong>, the foundational principle behind chromatic aberration correction in telescope objectives.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Direction of Ray at Minimum Deviation
            </h4>
            <p className="text-xs text-slate-300">
              Inside an isosceles or equilateral prism at minimum deviation, the internal refracted ray travels <strong>strictly parallel to the base of the prism</strong>. If the ray is not parallel to the base, the prism is not at minimum deviation!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
