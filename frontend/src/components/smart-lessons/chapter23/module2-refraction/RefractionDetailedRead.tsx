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
import { RefractionLab } from './RefractionLab';

export const RefractionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2 font-mono">
          <span>Module 02</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Refraction of Light — Snell’s Law, Wavefront Geometry & Apparent Depth
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          Understand why light bends at transparent interfaces: derive Snell’s law from wave propagation and Fermat’s principle, master absolute and relative refractive indices, calculate parallel glass slab lateral shifts, and determine apparent depth across composite media.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL MOTIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Motivation: Why Does Light Bend?
        </h2>
        <p>
          A straight pencil immersed partially in a tumbler of water appears sharply bent or broken at the water-air interface. A swimming pool appears noticeably shallower than its true geometric depth. A thick glass paperweight makes letters on a printed page appear elevated toward the reader.
        </p>
        <p>
          All of these visual phenomena stem from a single fundamental physical truth: <strong>the phase velocity of electromagnetic waves changes when transitioning between media of differing electromagnetic permitivities (<InlineMath math="\varepsilon" />) and permeabilities (<InlineMath math="\mu" />)</strong>:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="v = \frac{1}{\sqrt{\mu \varepsilon}} = \frac{c}{n}" />
        </div>
        <p>
          When an optical wavefront strikes a boundary obliquely, one edge of the wavefront enters the new medium and alters its speed before the other edge does. This asymmetric deceleration (or acceleration) across the wavefront pivots the direction of wave propagation, causing the ray (the trajectory orthogonal to the wavefront) to bend.
        </p>
      </section>

      {/* ── SECTION 02: LAWS OF REFRACTION & FREQUENCY INVARIANCE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Laws of Refraction & Frequency Invariance
        </h2>
        <p>
          Refraction across an optically smooth interface obeys two fundamental laws:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3 text-xs sm:text-sm">
          <ol className="space-y-2 list-decimal list-inside text-slate-300">
            <li>
              <strong>Coplanarity:</strong> The incident ray, the refracted ray, and the normal to the interface at the point of incidence all lie strictly in the same plane.
            </li>
            <li>
              <strong>Snell’s Law of Refraction:</strong> The ratio of the sine of the angle of incidence to the sine of the angle of refraction is a constant equal to the relative refractive index of the second medium with respect to the first:
              <BlockMath math="\boxed{n_1 \sin i = n_2 \sin r} \implies \frac{\sin i}{\sin r} = \frac{n_2}{n_1} = n_{21}" />
            </li>
          </ol>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-cyan-200 space-y-2">
          <div className="flex items-center gap-2 font-bold font-mono text-cyan-400 uppercase">
            <Lightbulb className="w-4 h-4" /> The Law of Frequency Invariance
          </div>
          <p>
            When light crosses a stationary dielectric interface, <strong>its frequency (<InlineMath math="\nu" /> or <InlineMath math="f" />) remains strictly unchanged</strong>:
            <BlockMath math="\nu_1 = \nu_2 = \nu_{\text{source}}" />
            Frequency is determined exclusively by the temporal oscillation rate of the emitting atomic charge source. At the boundary, boundary continuity requires that the electric and magnetic field oscillations in Medium 2 remain synchronized with Medium 1. Consequently:
            <BlockMath math="v = \nu \lambda \implies \frac{c}{n} = \nu \lambda \implies \lambda = \frac{\lambda_0}{n}" />
            <em>Speed and wavelength scale down in an optically denser medium by exactly <InlineMath math="1/n" />, while frequency and photon color remain invariant.</em>
          </p>
        </div>
      </section>

      {/* ── SECTION 03: ABSOLUTE AND RELATIVE REFRACTIVE INDEX ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Absolute and Relative Refractive Index
        </h2>
        <p>
          The <strong>absolute refractive index</strong> of a medium is defined as the ratio of the speed of light in vacuum (<InlineMath math="c \approx 3 \times 10^8\text{ m/s}" />) to its phase speed in that medium:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{n = \frac{c}{v} = \sqrt{\frac{\varepsilon \mu}{\varepsilon_0 \mu_0}} \approx \sqrt{\varepsilon_r}}" />
          <span className="text-xs text-slate-400">(for non-magnetic dielectric media where <InlineMath math="\mu_r \approx 1" />)</span>
        </div>

        <p>
          The <strong>relative refractive index</strong> of medium 2 with respect to medium 1 is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{n_{21} = \frac{n_2}{n_1} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}}" />
        </div>

        {/* Principle of Reversibility & Chain Rule */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="font-bold font-mono text-amber-400 uppercase">Principle of Reversibility</span>
            <p className="text-slate-300">
              If the direction of a ray of light is reversed, it retraces its entire path identically:
            </p>
            <BlockMath math="n_{12} = \frac{1}{n_{21}}" />
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1">
            <span className="font-bold font-mono text-cyan-400 uppercase">Chain Rule for Multi-Layer Slabs</span>
            <p className="text-slate-300">
              For consecutive parallel boundaries across media 1, 2, and 3:
            </p>
            <BlockMath math="n_{31} = n_{32} \times n_{21} \implies n_{32} = \frac{n_3}{n_2}" />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PHYSICAL ORIGIN OF REFRACTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Wavefront Geometry & Fermat’s Principle of Least Time
        </h2>
        <p>
          In 1662, Pierre de Fermat articulated the foundational variational principle of geometrical optics:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <span className="text-sm text-cyan-300 font-bold block mb-1">Fermat’s Principle:</span>
          <span className="text-xs text-slate-300">
            A ray of light traveling between two points takes a path such that the optical path length (and hence transit time) is stationary with respect to small variations.
          </span>
          <BlockMath math="\delta \int_{A}^{B} n \, ds = 0 \iff \delta t = 0" />
        </div>

        <p>
          Consider a point <InlineMath math="A(0, a)" /> in Medium 1 and a point <InlineMath math="B(d, -b)" /> in Medium 2, separated by an interface at <InlineMath math="y = 0" />. Let the ray cross the interface at <InlineMath math="(x, 0)" />. The total travel time is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="t(x) = \frac{\sqrt{x^2 + a^2}}{v_1} + \frac{\sqrt{(d - x)^2 + b^2}}{v_2}" />
        </div>
        <p>
          To minimize <InlineMath math="t(x)" />, take <InlineMath math="\frac{dt}{dx} = 0" />:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\frac{x}{v_1 \sqrt{x^2 + a^2}} - \frac{d - x}{v_2 \sqrt{(d - x)^2 + b^2}} = 0" />
          <BlockMath math="\implies \frac{\sin i}{v_1} = \frac{\sin r}{v_2} \implies \boxed{n_1 \sin i = n_2 \sin r}" />
        </div>
        <p>
          Snell's law is revealed not as an empirical rule, but as the mathematical condition that minimizes physical transit time!
        </p>
      </section>

      {/* ── SECTION 05: REFRACTION THROUGH A PARALLEL GLASS SLAB ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Refraction Through a Glass Slab & Lateral Displacement
        </h2>
        <p>
          When a light ray passes through a transparent parallel-sided rectangular slab of thickness <InlineMath math="t" /> and refractive index <InlineMath math="n" /> surrounded by air:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3">
          <h4 className="text-sm font-bold text-cyan-300 font-heading">Mathematical Proof of Parallel Emergence:</h4>
          <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>At surface 1 (Air <InlineMath math="\to" /> Glass): <InlineMath math="1 \cdot \sin i = n \cdot \sin r_1" />.</li>
            <li>Since both slab faces are parallel, the internal angle of incidence at the second face is <InlineMath math="r_2 = r_1 = r" /> (alternate interior angles).</li>
            <li>At surface 2 (Glass <InlineMath math="\to" /> Air): <InlineMath math="n \cdot \sin r = 1 \cdot \sin e" />.</li>
            <li>Equating: <InlineMath math="\sin e = n \sin r = \sin i \implies \boxed{e = i}" />.</li>
          </ol>
          <p className="text-xs text-emerald-400 font-mono pt-1">
            <strong>Conclusion:</strong> The emergent ray is <em>strictly parallel</em> to the incident ray. The net angular deviation is zero (<InlineMath math="\delta = 0" />).
          </p>
        </div>

        <p>
          However, the ray experiences a perpendicular sideways shift known as <strong>lateral displacement (<InlineMath math="d" />)</strong>:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{d = t \frac{\sin(i - r)}{\cos r}}" />
        </div>
        <p>
          For small angles of incidence (<InlineMath math="i \ll 1\text{ rad}" />), using approximations <InlineMath math="\sin(i - r) \approx i - r" />, <InlineMath math="\cos r \approx 1" />, and <InlineMath math="r \approx i/n" />:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{d \approx t \cdot i \left(1 - \frac{1}{n}\right)}" />
        </div>
      </section>

      {/* ── SECTION 06: APPARENT DEPTH & APPARENT SHIFT ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Flame className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Apparent Depth & Normal Shift of Submerged Objects
        </h2>
        <p>
          Consider an object <InlineMath math="O" /> submerged at real depth <InlineMath math="h_{\text{real}}" /> inside a denser medium of refractive index <InlineMath math="\mu" />, viewed by an observer in air along a near-normal paraxial sightline:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-3">
          <h4 className="text-sm font-bold text-cyan-300 font-heading">Paraxial Derivation:</h4>
          <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>A normal ray emerges undeviated along the vertical.</li>
            <li>An adjacent ray strikes the surface at distance <InlineMath math="x" /> with incidence angle <InlineMath math="i" /> and refracts into air at angle <InlineMath math="r" />.</li>
            <li>By Snell’s law: <InlineMath math="\mu \sin i = 1 \cdot \sin r \implies \mu \approx \frac{\sin r}{\sin i}" />.</li>
            <li>For paraxial rays viewed close to the normal (<InlineMath math="i, r \ll 1" />): <InlineMath math="\sin i \approx \tan i = \frac{x}{h_{\text{real}}}" /> and <InlineMath math="\sin r \approx \tan r = \frac{x}{h_{\text{app}}}" />.</li>
            <li>Substituting: <InlineMath math="\mu = \frac{x / h_{\text{app}}}{x / h_{\text{real}}} = \frac{h_{\text{real}}}{h_{\text{app}}}" />.</li>
          </ol>
          <div className="pt-2 text-center font-mono">
            <BlockMath math="\boxed{h_{\text{app}} = \frac{h_{\text{real}}}{\mu}}" />
          </div>
        </div>

        <p>
          The <strong>apparent upward shift (<InlineMath math="\Delta s" />)</strong> of the object toward the surface is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{\Delta s = h_{\text{real}} - h_{\text{app}} = h_{\text{real}}\left(1 - \frac{1}{\mu}\right)}" />
        </div>

        <p>
          For a composite container containing <InlineMath math="k" /> immiscible liquid layers of thicknesses <InlineMath math="t_1, t_2, \dots, t_k" /> and refractive indices <InlineMath math="\mu_1, \mu_2, \dots, \mu_k" />:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\boxed{h_{\text{app, total}} = \sum_{j=1}^{k} \frac{t_j}{\mu_j}, \quad \Delta s_{\text{total}} = \sum_{j=1}^{k} t_j\left(1 - \frac{1}{\mu_j}\right)}" />
        </div>
      </section>

      {/* ── SECTION 07: INTERACTIVE LABORATORY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Snell’s Law & Apparent Depth
        </h2>
        <p className="text-sm text-slate-300">
          Switch between single interface refraction, glass slab lateral shift, and apparent depth modes. Observe how changing <InlineMath math="n_1" /> and <InlineMath math="n_2" /> modifies ray trajectories and lateral offsets in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <RefractionLab />
      </section>

      {/* ── SECTION 08: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 2.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 2.1 • Multi-Layer Interface Refraction
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A laser beam traveling in air (<InlineMath math="n_1 = 1.00" />) strikes a horizontal water surface (<InlineMath math="n_2 = 1.33" />) at an incident angle of <InlineMath math="60.0^\circ" />. Beneath the water lies a glass plate (<InlineMath math="n_3 = 1.50" />). Find: (a) the angle of refraction in water, and (b) the angle of refraction in the glass.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Quantities:</span>
              <p>• <InlineMath math="n_1 = 1.00" />, <InlineMath math="i_1 = 60.0^\circ" /></p>
              <p>• <InlineMath math="n_2 = 1.333 = 4/3" /></p>
              <p>• <InlineMath math="n_3 = 1.50 = 3/2" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Principle:</strong> Snell’s invariant across parallel horizontal layers: <InlineMath math="n_1 \sin i_1 = n_2 \sin r_1 = n_3 \sin r_2" />.</p>
              <p><strong>Step 2 — Mathematical Formulation:</strong></p>
              <BlockMath math="\sin r_1 = \frac{n_1}{n_2}\sin i_1, \quad \sin r_2 = \frac{n_1}{n_3}\sin i_1" />
              <p><strong>Step 3 — Substitution for Water:</strong></p>
              <BlockMath math="\sin r_1 = \frac{1.00}{1.333} \sin(60.0^\circ) = \frac{3}{4} \times \frac{\sqrt{3}}{2} = \frac{3\sqrt{3}}{8} \approx 0.6495" />
              <p><strong>Step 4 — Evaluate:</strong></p>
              <BlockMath math="r_1 = \arcsin(0.6495) \approx 40.5^\circ" />
              <p>For Glass (direct invariant from air to glass):</p>
              <BlockMath math="\sin r_2 = \frac{n_1}{n_3}\sin i_1 = \frac{1.00}{1.50} \sin(60.0^\circ) = \frac{2}{3} \times \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{3} = \frac{1}{\sqrt{3}} \approx 0.5774" />
              <BlockMath math="r_2 = \arcsin(0.5774) \approx 35.3^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="r_{\text{water}} \approx 40.5^\circ, \quad r_{\text{glass}} \approx 35.3^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Notice that <InlineMath math="r_2" /> can be computed directly from the air incidence angle without knowing the water properties! As optical density increases (<InlineMath math="1.00 \to 1.33 \to 1.50" />), the wave progressively bends closer to the normal (<InlineMath math="60.0^\circ \to 40.5^\circ \to 35.3^\circ" />).
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 2.2 • Lateral Displacement in Thick Glass Slab
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Quantitative Derivation
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A ray of light is incident at an angle of <InlineMath math="45.0^\circ" /> on a parallel-sided glass slab of thickness <InlineMath math="5.00\text{ cm}" /> and refractive index <InlineMath math="n = 1.50" />. Compute the exact lateral displacement of the emergent beam.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Quantities:</span>
              <p>• Slab thickness: <InlineMath math="t = 5.00\text{ cm} = 0.0500\text{ m}" /></p>
              <p>• Incident angle: <InlineMath math="i = 45.0^\circ" /></p>
              <p>• Glass refractive index: <InlineMath math="n = 1.50" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Refraction Angle <InlineMath math="r" />:</strong></p>
              <BlockMath math="\sin r = \frac{\sin i}{n} = \frac{\sin(45.0^\circ)}{1.50} = \frac{1}{\sqrt{2} \times 1.50} = \frac{0.7071}{1.50} \approx 0.4714" />
              <BlockMath math="r = \arcsin(0.4714) \approx 28.13^\circ" />
              <p><strong>Step 2 — Compute Angular Difference and Cosine:</strong></p>
              <BlockMath math="i - r = 45.0^\circ - 28.13^\circ = 16.87^\circ" />
              <BlockMath math="\sin(i - r) = \sin(16.87^\circ) \approx 0.2902, \quad \cos r = \cos(28.13^\circ) \approx 0.8819" />
              <p><strong>Step 3 — Substitute into Lateral Shift Equation:</strong></p>
              <BlockMath math="d = t \frac{\sin(i - r)}{\cos r} = (5.00\text{ cm}) \times \frac{0.2902}{0.8819} = 5.00 \times 0.3291 \approx 1.65\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="d = 1.65\text{ cm} \quad (16.5\text{ mm})" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The beam emerges traveling in the exact same direction as the incident ray (<InlineMath math="e = 45.0^\circ" />), but shifted laterally sideways by <InlineMath math="1.65\text{ cm}" />. This shift is directly proportional to slab thickness <InlineMath math="t" /> and increases monotonically with angle of incidence.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 2.3 • Apparent Depth in Composite Two-Liquid Vessel
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              IISER IAT Classic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A glass tank contains water (<InlineMath math="n_1 = 4/3" />) up to a height of <InlineMath math="12.0\text{ cm}" />. An immiscible transparent oil of refractive index <InlineMath math="n_2 = 1.40" /> is poured on top of the water to a depth of <InlineMath math="7.00\text{ cm}" />. A coin lies at the bottom of the tank. To an observer viewing vertically from above in air, at what apparent depth does the coin appear, and what is its apparent upward shift?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Quantities:</span>
              <p>• Water layer: <InlineMath math="t_1 = 12.0\text{ cm}, \quad n_1 = 4/3 \approx 1.333" /></p>
              <p>• Oil layer: <InlineMath math="t_2 = 7.00\text{ cm}, \quad n_2 = 1.40" /></p>
              <p>• Total real depth: <InlineMath math="H_{\text{real}} = 12.0 + 7.00 = 19.0\text{ cm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Principle:</strong> Total apparent depth is the linear sum of the individual apparent depths of each layer:</p>
              <BlockMath math="h_{\text{app, total}} = \frac{t_1}{n_1} + \frac{t_2}{n_2}" />
              <p><strong>Step 2 — Evaluate Layer 1 (Water):</strong></p>
              <BlockMath math="h_{\text{app, 1}} = \frac{12.0\text{ cm}}{4/3} = 12.0 \times \frac{3}{4} = 9.00\text{ cm}" />
              <p><strong>Step 3 — Evaluate Layer 2 (Oil):</strong></p>
              <BlockMath math="h_{\text{app, 2}} = \frac{7.00\text{ cm}}{1.40} = 5.00\text{ cm}" />
              <p><strong>Step 4 — Total Apparent Depth & Shift:</strong></p>
              <BlockMath math="h_{\text{app, total}} = 9.00\text{ cm} + 5.00\text{ cm} = 14.0\text{ cm}" />
              <BlockMath math="\Delta s = H_{\text{real}} - h_{\text{app, total}} = 19.0\text{ cm} - 14.0\text{ cm} = 5.00\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="h_{\text{app}} = 14.0\text{ cm}, \quad \text{Apparent Shift } \Delta s = 5.00\text{ cm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The coin appears to be only <InlineMath math="14.0\text{ cm}" /> below the top oil surface, raised upward by exactly <InlineMath math="5.00\text{ cm}" />. Each dielectric slab contributes an upward shift of <InlineMath math="t(1 - 1/n)" /> independently.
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
              Trap 1: Confusing Optical Density with Mass Density
            </h4>
            <p className="text-xs text-slate-300">
              Optical density is measured purely by <strong>refractive index</strong> (speed of light reduction), whereas mass density is mass per unit volume. For instance, turpentine oil has a lower mass density than water (<InlineMath math="0.87\text{ g/cm}^3 < 1.00\text{ g/cm}^3" />), causing it to float on water, yet it has a <strong>higher optical density</strong> (<InlineMath math="n \approx 1.47 > 1.33" />). Light travels slower in turpentine than in water!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Believing Apparent Depth Equation Holds at Glancing Angles
            </h4>
            <p className="text-xs text-slate-300">
              The formula <InlineMath math="h_{\text{app}} = h_{\text{real}} / \mu" /> relies strictly on paraxial small-angle approximations (<InlineMath math="\sin \theta \approx \tan \theta \approx \theta" />). When viewing an underwater coin obliquely at a large angle <InlineMath math="i" />, the true apparent depth is <InlineMath math="h_{\text{app}} = h_{\text{real}} \frac{\cos^3 r}{\mu \cos^3 i}" />. The object appears significantly more elevated at glancing angles.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Wavelength vs Frequency in Dielectric Media
            </h4>
            <p className="text-xs text-slate-300">
              When asked "What is the color of green laser light (<InlineMath math="\lambda = 532\text{ nm}" /> in air) inside water?", many students calculate <InlineMath math="\lambda = 532 / 1.33 \approx 400\text{ nm}" /> and answer "Violet". <strong>This is wrong!</strong> The human eye senses light according to photon energy / frequency, which does not change. Inside water, the light remains unmistakably green.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Normal Incidence Case (<InlineMath math="i = 0^\circ" />)
            </h4>
            <p className="text-xs text-slate-300">
              Does light refract when <InlineMath math="i = 0^\circ" />? Yes! By Snell's law, <InlineMath math="\sin r = (n_1/n_2)\sin(0^\circ) = 0 \implies r = 0^\circ" />. The ray does not bend, but it <strong>undergoes refraction</strong> because its phase velocity and wavelength change abruptly across the interface. Refraction is defined as the change in wave velocity across an interface, not necessarily angular deflection.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
