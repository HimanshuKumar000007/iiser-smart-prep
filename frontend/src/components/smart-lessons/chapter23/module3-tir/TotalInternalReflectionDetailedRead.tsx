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
import { TotalInternalReflectionLab } from './TotalInternalReflectionLab';

export const TotalInternalReflectionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 font-mono">
          <span>Module 03</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Total Internal Reflection — Critical Angle, Optical Fibres & Waveguides
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          Discover nature's perfect mirror: understand the physical conditions for total internal reflection, derive the critical angle equation, explore diamond brilliance, totally reflecting prisms, and calculate numerical apertures in optical fiber waveguides.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL INTUITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Intuition: What Happens When Light Speeds Up?
        </h2>
        <p>
          When a light ray travels from an optically denser medium (refractive index <InlineMath math="n_1" />) into an optically rarer medium (refractive index <InlineMath math="n_2 < n_1" />), it accelerates upon crossing the interface. By Snell's law:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\sin r = \left(\frac{n_1}{n_2}\right) \sin i > \sin i \implies r > i" />
        </div>
        <p>
          Because <InlineMath math="r > i" />, the refracted ray bends <strong>away from the surface normal</strong>.
        </p>
        <p>
          As the angle of incidence <InlineMath math="i" /> is progressively increased, the angle of refraction <InlineMath math="r" /> increases even faster. Eventually, at a specific threshold angle of incidence, the angle of refraction reaches its maximum possible physical value in real geometry: <InlineMath math="r = 90^\circ" />. The refracted ray now skims along the boundary interface.
        </p>
        <p>
          What occurs if the angle of incidence is increased even further (<InlineMath math="i > C" />)? Since <InlineMath math="\sin r" /> cannot exceed <InlineMath math="1.0" />, <em>no real refracted ray can propagate into the second medium</em>. Instead, <strong>100% of the incident optical energy reflects entirely back into the denser medium</strong>. This phenomenon is known as <strong>Total Internal Reflection (TIR)</strong>.
        </p>
      </section>

      {/* ── SECTION 02: TWO NECESSARY CONDITIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Two Absolute Conditions for Total Internal Reflection
        </h2>
        <p>
          For Total Internal Reflection to occur, two physical criteria must be satisfied simultaneously without exception:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/30 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase">
              <CheckCircle2 className="w-4 h-4" /> Condition 1: Denser to Rarer
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              The light beam must originate and propagate inside the <strong>optically denser medium</strong> and strike the boundary separating it from an <strong>optically rarer medium</strong> (<InlineMath math="n_1 > n_2" />). TIR is mathematically and physically impossible when light travels from rarer to denser medium.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/30 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase">
              <CheckCircle2 className="w-4 h-4" /> Condition 2: Incidence Exceeds Critical Angle
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              The angle of incidence <InlineMath math="i" /> in the denser medium must <strong>strictly exceed the critical angle <InlineMath math="C" /></strong> for that specific pair of media (<InlineMath math="i > C" />). At <InlineMath math="i = C" />, grazing emergence occurs; for <InlineMath math="i < C" />, ordinary refraction occurs.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: CRITICAL ANGLE DERIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Critical Angle Equation
        </h2>
        <p>
          By definition, the <strong>Critical Angle (<InlineMath math="C" />)</strong> is the angle of incidence in the optically denser medium for which the corresponding angle of refraction in the rarer medium equals exactly <InlineMath math="90^\circ" /> (<InlineMath math="r = 90^\circ" />).
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-3">
          <h4 className="text-sm font-bold text-emerald-300 font-heading">Mathematical Derivation:</h4>
          <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Apply Snell’s Law at the boundary:
              <BlockMath math="n_1 \sin i = n_2 \sin r" />
            </li>
            <li>
              Substitute the boundary critical values: <InlineMath math="i = C" /> and <InlineMath math="r = 90^\circ" />:
              <BlockMath math="n_1 \sin C = n_2 \sin(90^\circ)" />
            </li>
            <li>
              Since <InlineMath math="\sin(90^\circ) = 1" />:
              <BlockMath math="n_1 \sin C = n_2 \implies \boxed{\sin C = \frac{n_2}{n_1}}" />
            </li>
            <li>
              If the rarer medium is vacuum or air (<InlineMath math="n_2 \approx 1.000" />), setting <InlineMath math="n_1 = \mu" />:
              <BlockMath math="\boxed{\sin C = \frac{1}{\mu} \iff C = \arcsin\left(\frac{1}{\mu}\right)}" />
            </li>
          </ol>
        </div>

        {/* Standard Critical Angles Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 my-3">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 border-b border-white/10 text-emerald-400 font-mono">
                <th className="p-3">Denser Medium</th>
                <th className="p-3">Refractive Index (<InlineMath math="\mu" />)</th>
                <th className="p-3">Rarer Medium</th>
                <th className="p-3">Critical Angle (<InlineMath math="C" />)</th>
                <th className="p-3">Physical Consequence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3 font-semibold text-white">Water</td>
                <td className="p-3 font-mono">1.333 (4/3)</td>
                <td className="p-3">Air</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">48.6° (≈ 48° 36')</td>
                <td className="p-3 text-xs">Underwater cone of vision (Snell's window)</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3 font-semibold text-white">Crown Glass</td>
                <td className="p-3 font-mono">1.500 (3/2)</td>
                <td className="p-3">Air</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">41.8° (≈ 42°)</td>
                <td className="p-3 text-xs">Enables 45°-45°-90° totally reflecting prisms</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-3 font-semibold text-white">Dense Flint Glass</td>
                <td className="p-3 font-mono">1.650</td>
                <td className="p-3">Air</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">37.3°</td>
                <td className="p-3 text-xs">High-dispersion optical components</td>
              </tr>
              <tr className="hover:bg-white/[0.02] bg-emerald-500/5">
                <td className="p-3 font-bold text-amber-300">Diamond</td>
                <td className="p-3 font-mono text-amber-300 font-bold">2.417</td>
                <td className="p-3">Air</td>
                <td className="p-3 font-mono text-amber-300 font-bold">24.4°</td>
                <td className="p-3 text-xs text-amber-200">Exceptionally small critical angle creates internal sparkle</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 04: PARTIAL VS 100% TOTAL INTERNAL REFLECTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Partial Reflection vs. 100% Lossless Reflectance & The Evanescent Wave
        </h2>
        <p>
          Why is Total Internal Reflection so technologically revolutionary compared to reflection by polished silver or aluminum mirrors?
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm">
          <ul className="space-y-2 list-disc list-inside text-slate-300">
            <li>
              <strong>Ordinary Metallic Mirrors:</strong> Even the highest-grade silvered mirrors absorb between <InlineMath math="4\%" /> to <InlineMath math="10\%" /> of incident light per bounce due to ohmic resistance in the conduction electron skin depth (<InlineMath math="R \approx 92\% - 96\%" />). After 100 bounces down a tube, the surviving intensity is <InlineMath math="(0.95)^{100} \approx 0.0059" /> (over <InlineMath math="99.4\%" /> of the signal is destroyed!).
            </li>
            <li>
              <strong>Total Internal Reflection:</strong> Reflectance is <strong>strictly 100.000%</strong> (<InlineMath math="R = 1.0" />). Zero light energy is converted into Joule heat. Light signals can travel dozens of kilometers through low-loss silica glass fibres across thousands of internal reflections with negligible loss.
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-white/10 text-xs text-slate-300 space-y-1.5">
          <div className="flex items-center gap-2 font-bold font-mono text-cyan-400 uppercase">
            <Lightbulb className="w-4 h-4" /> Advanced Epistemological Insight: Does Field Vanish in Medium 2?
          </div>
          <p>
            Electromagnetic boundary conditions require that the tangential electric and magnetic fields be continuous across the boundary. Therefore, the field does <strong>not drop to zero discontinuously</strong> at the boundary. Instead, an <strong>evanescent wave</strong> penetrates into the rarer medium, decaying exponentially with distance <InlineMath math="z" /> perpendicular to the interface:
            <BlockMath math="E(z) = E_0 e^{-\kappa z} \quad \text{where } \kappa = \frac{2\pi}{\lambda_0}\sqrt{n_1^2 \sin^2 i - n_2^2}" />
            Crucially, the time-averaged Poynting vector perpendicular to the boundary is strictly zero (<InlineMath math="\langle S_z \rangle = 0" />). <em>No net optical power flows across the interface into Medium 2; all energy flows parallel to the boundary and returns back into Medium 1.</em>
          </p>
        </div>
      </section>

      {/* ── SECTION 05: PRACTICAL APPLICATIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Natural & Technological Applications of TIR
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Diamond */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-300 font-heading flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> 1. Brilliance of Diamond
            </h4>
            <p className="text-slate-300">
              Diamond possesses an exceptionally high refractive index (<InlineMath math="n \approx 2.42" />), resulting in an extremely small critical angle (<InlineMath math="C \approx 24.4^\circ" />). Master jewelers cut diamond facets so that light entering the stone strikes multiple interior faces at angles exceeding <InlineMath math="24.4^\circ" />. The light bounces repeatedly inside before emerging from the top crown facets, producing dazzling brilliance and chromatic fire.
            </p>
          </div>

          {/* Totally Reflecting Prisms */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-cyan-300 font-heading flex items-center gap-1.5">
              <Compass className="w-4 h-4" /> 2. Totally Reflecting Prisms (Porro Prisms)
            </h4>
            <p className="text-slate-300">
              Right-angled isosceles prisms (<InlineMath math="45^\circ-90^\circ-45^\circ" />) made of crown glass (<InlineMath math="C \approx 42^\circ" />) can turn light rays by exactly <InlineMath math="90^\circ" /> or invert images by <InlineMath math="180^\circ" /> via TIR at an incidence angle of <InlineMath math="45^\circ > 42^\circ" />. They replace silvered mirrors in binoculars, cameras, and periscopes because they never tarnish or lose reflectance over decades of use.
            </p>
          </div>

          {/* Optical Fibres */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-emerald-300 font-heading flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> 3. Optical Fibres & Endoscopy
            </h4>
            <p className="text-slate-300">
              An optical fibre consists of an inner core of high refractive index (<InlineMath math="n_1" />) surrounded by an outer cladding of slightly lower refractive index (<InlineMath math="n_2" />). Light injected into the core strikes the core-cladding boundary at <InlineMath math="i > C" />, undergoing thousands of internal reflections even when the fibre is bent around sharp corners. Used in global high-speed telecommunications and medical endoscopes.
            </p>
          </div>

          {/* Mirages */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-purple-300 font-heading flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> 4. Desert & Roadway Mirages
            </h4>
            <p className="text-slate-300">
              On hot sunny days, ground heating creates a continuous temperature gradient: air closest to the tarmac is hottest and least dense (lower <InlineMath math="n" />), while higher air is cooler (higher <InlineMath math="n" />). Light rays from the sky descending toward the ground travel from denser to rarer air layers, continually bending away from the vertical. Eventually <InlineMath math="i > C" />, and the rays bend upward toward the observer's eye, creating the illusion of a shimmering pool of water reflecting the sky.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 06: OPTICAL FIBRE NUMERICAL APERTURE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Step-Index Optical Fibre: Numerical Aperture & Acceptance Angle
        </h2>
        <p>
          Consider a cylindrical optical fibre consisting of a core of refractive index <InlineMath math="n_1" /> and a cladding of index <InlineMath math="n_2" /> (<InlineMath math="n_1 > n_2" />), immersed in an external medium of index <InlineMath math="n_0" /> (usually air, <InlineMath math="n_0 = 1" />).
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-emerald-500/20 space-y-3">
          <h4 className="text-sm font-bold text-emerald-300 font-heading">Derivation of Acceptance Angle:</h4>
          <ol className="space-y-2 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              A ray enters the flat circular entrance face of the core at angle of incidence <InlineMath math="\theta_i" /> and refracts into the core at angle <InlineMath math="\theta_r" />:
              <BlockMath math="n_0 \sin \theta_i = n_1 \sin \theta_r" />
            </li>
            <li>
              The ray travels to the core-cladding boundary, striking it at internal angle <InlineMath math="\phi = 90^\circ - \theta_r" />.
            </li>
            <li>
              For total internal reflection to occur at the core-cladding boundary:
              <BlockMath math="\phi \ge C \implies \sin \phi \ge \sin C \implies \cos \theta_r \ge \frac{n_2}{n_1}" />
            </li>
            <li>
              Using the identity <InlineMath math="\sin \theta_r = \sqrt{1 - \cos^2 \theta_r}" />:
              <BlockMath math="\sin \theta_r \le \sqrt{1 - \left(\frac{n_2}{n_1}\right)^2} = \frac{\sqrt{n_1^2 - n_2^2}}{n_1}" />
            </li>
            <li>
              Substituting back into Snell’s law at the entrance face:
              <BlockMath math="n_0 \sin \theta_{i,\max} = n_1 \sin \theta_r = \sqrt{n_1^2 - n_2^2}" />
            </li>
          </ol>
          <div className="pt-2 text-center font-mono">
            <BlockMath math="\boxed{\text{Numerical Aperture (NA)} = n_0 \sin \theta_{\max} = \sqrt{n_1^2 - n_2^2}}" />
          </div>
        </div>

        <p className="text-xs text-slate-300">
          The <strong>Numerical Aperture (NA)</strong> quantifies the light-gathering capacity of the fibre. All rays incident within a cone of semi-vertical angle <InlineMath math="\theta_{\max} = \arcsin\left(\frac{\sqrt{n_1^2 - n_2^2}}{n_0}\right)" /> will undergo total internal reflection and propagate down the fibre waveguide.
        </p>
      </section>

      {/* ── SECTION 07: INTERACTIVE LABORATORY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Total Internal Reflection & Optical Fibre
        </h2>
        <p className="text-sm text-slate-300">
          Vary <InlineMath math="n_1" /> and <InlineMath math="n_2" /> to observe how the critical angle adjusts dynamically. Test angles below, exactly at, and above <InlineMath math="C" />, and switch to optical fibre mode to see waveguide acceptance cone dynamics:
        </p>

        {/* Embedded Interactive Lab */}
        <TotalInternalReflectionLab />
      </section>

      {/* ── SECTION 08: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 3.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 3.1 • Illuminated Circular Patch from Submerged Lamp
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              NCERT Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A small point source of light is placed at the bottom of a water tank of depth <InlineMath math="h = 80.0\text{ cm}" />. The refractive index of water is <InlineMath math="n = 4/3" />. Calculate the area of the circular patch on the water surface through which light can emerge into air.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Quantities:</span>
              <p>• Depth of source: <InlineMath math="h = 80.0\text{ cm} = 0.800\text{ m}" /></p>
              <p>• Refractive index: <InlineMath math="n = 4/3 \approx 1.333" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Boundary Principle:</strong> Light rays striking the surface at angles <InlineMath math="i \le C" /> refract out into air. Rays striking at <InlineMath math="i > C" /> suffer total internal reflection. The emerging light forms an inverted cone of half-apex angle <InlineMath math="C" />.</p>
              <p><strong>Step 2 — Mathematical Formulation for Radius <InlineMath math="R" />:</strong></p>
              <BlockMath math="\sin C = \frac{1}{n} = \frac{3}{4} \implies \tan C = \frac{\sin C}{\cos C} = \frac{\sin C}{\sqrt{1 - \sin^2 C}} = \frac{1/n}{\sqrt{1 - 1/n^2}} = \frac{1}{\sqrt{n^2 - 1}}" />
              <BlockMath math="R = h \tan C = \frac{h}{\sqrt{n^2 - 1}}" />
              <p><strong>Step 3 — Substitute Values:</strong></p>
              <BlockMath math="\sqrt{n^2 - 1} = \sqrt{\left(\frac{4}{3}\right)^2 - 1} = \sqrt{\frac{16}{9} - 1} = \sqrt{\frac{7}{9}} = \frac{\sqrt{7}}{3} \approx \frac{2.6458}{3} \approx 0.8819" />
              <BlockMath math="R = \frac{0.800\text{ m}}{0.8819} \approx 0.9071\text{ m} = 90.7\text{ cm}" />
              <p><strong>Step 4 — Calculate Circular Area:</strong></p>
              <BlockMath math="A = \pi R^2 = \pi \left(\frac{h^2}{n^2 - 1}\right) = \pi \times \frac{0.640}{7/9} = \frac{9 \times 0.640 \times \pi}{7} = \frac{5.76\pi}{7} \approx 2.585\text{ m}^2" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="R \approx 0.907\text{ m} \quad (90.7\text{ cm}), \quad A \approx 2.59\text{ m}^2" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> An observer looking down from outside sees an illuminated circular disc of radius <InlineMath math="90.7\text{ cm}" /> centered directly above the lamp. Beyond this circle, the water surface acts as a perfectly reflecting mirror reflecting the dark bottom of the pool.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 3.2 • Right-Angled Isosceles Prism Ray Steering
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Binocular Optics
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A ray of light is incident normally on one of the shorter legs of a <InlineMath math="45^\circ - 90^\circ - 45^\circ" /> crown glass prism (<InlineMath math="n = 1.52" />). Trace the ray path and determine: (a) whether it undergoes TIR at the hypotenuse, and (b) the total angle of deviation of the emergent ray.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Quantities:</span>
              <p>• Prism angles: <InlineMath math="45^\circ, 90^\circ, 45^\circ" /></p>
              <p>• Glass refractive index: <InlineMath math="n = 1.52" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Critical Angle:</strong></p>
              <BlockMath math="\sin C = \frac{1}{n} = \frac{1}{1.52} \approx 0.6579 \implies C = \arcsin(0.6579) \approx 41.14^\circ" />
              <p><strong>Step 2 — Determine Incidence at Hypotenuse:</strong></p>
              <p>Because the ray enters the first face at normal incidence (<InlineMath math="i_1 = 0^\circ" />), it passes into the glass undeviated along a straight path. It meets the diagonal hypotenuse at an angle of incidence <InlineMath math="i_2 = 45.0^\circ" />.</p>
              <p><strong>Step 3 — Compare with Critical Angle:</strong></p>
              <BlockMath math="i_2 = 45.0^\circ > C = 41.14^\circ" />
              <p>Because <InlineMath math="i_2 > C" />, <strong>Total Internal Reflection occurs with 100% reflectance</strong>.</p>
              <p><strong>Step 4 — Emergence and Deviation:</strong></p>
              <p>The ray reflects by the law of reflection (<InlineMath math="r_2 = 45.0^\circ" />), turning through <InlineMath math="90.0^\circ" />. It then strikes the second leg perpendicularly (<InlineMath math="i_3 = 0^\circ" />) and emerges without further deviation.</p>
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                TIR occurs (<InlineMath math="45^\circ > 41.14^\circ" />), Total Deviation <InlineMath math="\delta = 90.0^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The prism acts as a perfect <InlineMath math="90^\circ" /> optical periscope turn without any silvered coating. If light entered through the hypotenuse face instead, it would undergo two consecutive internal reflections at <InlineMath math="45^\circ" />, emerging inverted after a full <InlineMath math="180^\circ" /> turn (the Porro prism configuration used in terrestrial binoculars).
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 3.3 • Step-Index Fibre Numerical Aperture
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Waveguide Engineering
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> An optical fibre used in communications has a core of refractive index <InlineMath math="n_1 = 1.62" /> and a cladding of refractive index <InlineMath math="n_2 = 1.52" />. If the fibre is placed in air (<InlineMath math="n_0 = 1.00" />), calculate: (a) the critical angle at the core-cladding boundary, (b) the numerical aperture (NA), and (c) the maximum entrance acceptance angle <InlineMath math="\theta_{\max}" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Quantities:</span>
              <p>• Core index: <InlineMath math="n_1 = 1.62" /></p>
              <p>• Cladding index: <InlineMath math="n_2 = 1.52" /></p>
              <p>• External air index: <InlineMath math="n_0 = 1.00" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Core-Cladding Critical Angle:</strong></p>
              <BlockMath math="\sin C = \frac{n_2}{n_1} = \frac{1.52}{1.62} \approx 0.9383 \implies C = \arcsin(0.9383) \approx 69.76^\circ" />
              <p><strong>Step 2 — Calculate Numerical Aperture (NA):</strong></p>
              <BlockMath math="\text{NA} = \sqrt{n_1^2 - n_2^2} = \sqrt{(1.62)^2 - (1.52)^2}" />
              <BlockMath math="\text{NA} = \sqrt{(1.62 - 1.52)(1.62 + 1.52)} = \sqrt{0.10 \times 3.14} = \sqrt{0.314} \approx 0.5604" />
              <p><strong>Step 3 — Calculate Acceptance Angle in Air:</strong></p>
              <BlockMath math="n_0 \sin \theta_{\max} = \text{NA} \implies \sin \theta_{\max} = \frac{0.5604}{1.00} = 0.5604" />
              <BlockMath math="\theta_{\max} = \arcsin(0.5604) \approx 34.08^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="C \approx 69.8^\circ, \quad \text{NA} \approx 0.560, \quad \theta_{\max} \approx 34.1^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The fibre accepts light within a total entrance cone of full-angle <InlineMath math="2\theta_{\max} \approx 68.2^\circ" />. Any light entering at an angle shallower than <InlineMath math="34.1^\circ" /> with the central axis strikes the core-cladding boundary at <InlineMath math="i \ge 69.8^\circ" />, remaining 100% trapped within the core.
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
              Trap 1: Applying <InlineMath math="\sin C = n_2/n_1" /> When <InlineMath math="n_1 < n_2" />
            </h4>
            <p className="text-xs text-slate-300">
              When light travels from air (<InlineMath math="n_1 = 1" />) into glass (<InlineMath math="n_2 = 1.5" />), what is the critical angle? <strong>There is no critical angle!</strong> If a student blind-computes <InlineMath math="\sin C = 1.5/1 = 1.5" />, the sine is undefined. TIR only occurs when light attempts to move into an optically rarer medium.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Wavelength Dependence of the Critical Angle
            </h4>
            <p className="text-xs text-slate-300">
              Does red light or violet light undergo TIR first as <InlineMath math="i" /> increases? By Cauchy’s dispersion relation, <InlineMath math="n_{\text{violet}} > n_{\text{red}}" />. Therefore <InlineMath math="\sin C = 1/n" /> means <InlineMath math="C_{\text{violet}} < C_{\text{red}}" />. <strong>Violet light has a smaller critical angle than red light!</strong> Consequently, as incidence angle increases, violet suffers TIR before red does.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Believing Frustrated TIR Is Impossible
            </h4>
            <p className="text-xs text-slate-300">
              If a second glass block is brought within a fraction of a wavelength (<InlineMath math="d < \lambda" />) of a totally reflecting prism face, light "tunnels" across the air gap via its evanescent wave into the second block. This is <strong>Frustrated Total Internal Reflection (FTIR)</strong>, the exact optical analogue of quantum mechanical barrier tunneling.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Missing the Cladding in Optical Fibres
            </h4>
            <p className="text-xs text-slate-300">
              Students ask: "Why not use a bare glass core in air without cladding, since <InlineMath math="n_{\text{core}} = 1.5" /> and <InlineMath math="n_{\text{air}} = 1.0" /> gives a larger NA?" Without cladding, dust, moisture, or touching fingers create localized higher refractive index spots where <InlineMath math="n_{\text{external}} > n_{\text{core}}" />, destroying TIR and leaking optical power completely. The cladding protects the evanescent field.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
