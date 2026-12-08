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
  Sparkles,
  Award
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { OpticalInstrumentsLab } from './OpticalInstrumentsLab';

export const OpticalInstrumentsDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-orange-950/40 via-slate-900 to-indigo-950/40 border border-orange-500/30 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-400 mb-2 font-mono">
          <span>Module 06</span>
          <span className="text-slate-600">•</span>
          <span>NCERT Physics Class 12 • Chapter 9</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-heading">
          Optical Instruments — Human Eye, Microscopes & Telescopes
        </h1>
        <p className="mt-3 text-sm md:text-base text-slate-300 leading-relaxed max-w-3xl">
          The ultimate engineering culmination of geometrical optics: understand visual angle and angular magnification, analyze eye defects and corrections, derive microscope and telescope equations, contrast refracting vs. Cassegrain reflectors, and explore resolving power.
        </p>
      </div>

      {/* ── SECTION 01: WHY OPTICAL INSTRUMENTS ARE NEEDED ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Why Optical Instruments Are Needed: The Concept of Visual Angle
        </h2>
        <p>
          The linear size of an image formed on the retina of the human eye is determined not by the actual linear dimensions of an object, but by the <strong>Visual Angle (<InlineMath math="\theta" />)</strong> subtended by the object at the eye's pupil.
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="\theta \approx \frac{h}{d}" />
          <span className="text-xs text-slate-400">
            (<InlineMath math="h" /> is object height, <InlineMath math="d" /> is distance from the eye)
          </span>
        </div>
        <p>
          To inspect fine structural details of a microscopic specimen, one might instinctively bring the object closer to the eye to increase <InlineMath math="\theta" />. However, the human crystalline lens cannot accommodate infinitely; if brought closer than the <strong>Least Distance of Distinct Vision (<InlineMath math="D = 25\text{ cm}" />)</strong>, the image blurs.
        </p>
        <p>
          Conversely, celestial objects (stars, planets, lunar craters) are immense in linear size, but because they are situated at enormous astronomical distances <InlineMath math="d \to \infty" />, their visual angles are vanishingly tiny (<InlineMath math="\theta \ll 1\text{ arcminute}" />).
        </p>
        <p>
          <strong>Optical instruments solve this fundamental biological limitation:</strong> they construct intermediate and virtual images that subtend dramatically larger visual angles <InlineMath math="\beta" /> at the eye than the unassisted object angle <InlineMath math="\alpha" />.
        </p>
      </section>

      {/* ── SECTION 02: THE HUMAN EYE & DEFECTS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Eye className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Human Eye: Accommodation & Vision Defects
        </h2>
        <p>
          Light enters the eye through the transparent <strong>cornea</strong>, passes through the pupil, and is focused by the flexible crystalline lens onto the photosensitive <strong>retina</strong>. The ciliary muscles alter the curvature of the lens:
        </p>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1 list-disc list-inside">
          <li><strong>Relaxed Eye (Viewing Infinity):</strong> Ciliary muscles relax, lens flattens, focal length reaches maximum (<InlineMath math="f \approx 2.5\text{ cm}" />).</li>
          <li><strong>Accommodated Eye (Near Point <InlineMath math="D = 25\text{ cm}" />):</strong> Ciliary muscles contract, lens bulges, focal length decreases to focus on near objects.</li>
        </ul>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3 text-xs sm:text-sm">
          {/* Myopia */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-cyan-500/20 space-y-2">
            <h4 className="font-bold text-cyan-300 font-heading">1. Myopia (Shortsightedness)</h4>
            <p className="text-slate-300">
              The eyeball is elongated or cornea too curved. Parallel rays from distant objects converge <strong>in front of the retina</strong>. Far point is at a finite distance <InlineMath math="d < \infty" /> instead of infinity.
            </p>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-xs text-cyan-400">
              Correction: Diverging (Concave) Lens: <InlineMath math="f = -d_{\text{far}}" />
            </div>
          </div>

          {/* Hypermetropia */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-amber-500/20 space-y-2">
            <h4 className="font-bold text-amber-300 font-heading">2. Hypermetropia (Farsightedness)</h4>
            <p className="text-slate-300">
              The eyeball is too short or lens too flat. Rays from near objects converge <strong>behind the retina</strong>. Near point is receded beyond <InlineMath math="25\text{ cm}" /> (<InlineMath math="d_{\text{near}} > 25\text{ cm}" />).
            </p>
            <div className="p-2.5 rounded bg-black/40 border border-white/5 font-mono text-xs text-amber-400">
              Correction: Converging (Convex) Lens: <InlineMath math="\frac{1}{f} = \frac{1}{25\text{ cm}} - \frac{1}{d_{\text{near}}}" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: SIMPLE MICROSCOPE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Layers className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Simple Microscope (Magnifying Glass)
        </h2>
        <p>
          A simple microscope is simply a single convex lens of short focal length <InlineMath math="f" />. The object is placed within the focal length (<InlineMath math="|u| \le f" />) to form an erect, enlarged virtual image.
        </p>

        <p>
          The <strong>angular magnifying power (<InlineMath math="M" />)</strong> is defined as:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono">
          <BlockMath math="M = \frac{\beta}{\alpha}" />
          <span className="text-xs text-slate-400">
            (<InlineMath math="\beta" />: angle subtended by virtual image; <InlineMath math="\alpha" />: angle subtended by object viewed directly at near point <InlineMath math="D" />: <InlineMath math="\alpha \approx h_o / D" />)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Near Point */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-300 font-heading">Case A: Image at Near Point (<InlineMath math="v = -D" />)</h4>
            <p className="text-slate-300">
              Provides maximum possible angular magnification, but with slight eye strain:
            </p>
            <BlockMath math="m = \frac{v}{u} = 1 - \frac{v}{f} = 1 - \frac{-D}{f} \implies \boxed{M_D = 1 + \frac{D}{f}}" />
          </div>

          {/* Normal Adjustment */}
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <h4 className="font-bold text-emerald-300 font-heading">Case B: Normal Adjustment (<InlineMath math="v = \infty" />)</h4>
            <p className="text-slate-300">
              The object is placed exactly at focus (<InlineMath math="u = f" />). Parallel rays enter a completely relaxed eye:
            </p>
            <BlockMath math="\beta = \frac{h_o}{f} \implies M_\infty = \frac{\beta}{\alpha} = \frac{h_o/f}{h_o/D} \implies \boxed{M_\infty = \frac{D}{f}}" />
          </div>
        </div>
      </section>

      {/* ── SECTION 04: COMPOUND MICROSCOPE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Activity className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Compound Microscope: Two-Stage Magnification
        </h2>
        <p>
          A single lens cannot provide magnifications greater than <InlineMath math="5\times - 9\times" /> without severe spherical and chromatic aberrations. To obtain magnifications of <InlineMath math="100\times - 1000\times" />, a <strong>Compound Microscope</strong> employs two coaxial converging lenses:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-orange-500/20 space-y-3">
          <h4 className="text-sm font-bold text-orange-300 font-heading">Optical Architecture:</h4>
          <ul className="space-y-2 text-xs sm:text-sm list-disc list-inside text-slate-300">
            <li>
              <strong>Objective Lens (<InlineMath math="L_o" />):</strong> Faces the specimen. Has an <em>extremely short focal length (<InlineMath math="f_o" />)</em> and small aperture. The specimen is placed just outside its focal point (<InlineMath math="u_o \gtrsim f_o" />), forming a real, inverted, magnified intermediate image <InlineMath math="A'B'" /> inside the tube.
            </li>
            <li>
              <strong>Eyepiece Lens (<InlineMath math="L_e" />):</strong> Faces the observer. Has a moderate focal length (<InlineMath math="f_e > f_o" />). It acts as a simple magnifier, viewing the intermediate image <InlineMath math="A'B'" /> and producing a final, highly enlarged virtual image <InlineMath math="A''B''" />.
            </li>
          </ul>

          <h4 className="text-sm font-bold text-orange-300 font-heading pt-2">Mathematical Formulation:</h4>
          <p className="text-xs sm:text-sm text-slate-300">
            The overall magnifying power is the product of objective linear magnification and eyepiece angular magnification:
          </p>
          <BlockMath math="M = m_o \times M_e = \left(\frac{v_o}{u_o}\right) \times M_e" />
          <p className="text-xs text-slate-300">
            In normal adjustment (<InlineMath math="v = \infty" />), let <InlineMath math="L" /> be the distance between the secondary focus of the objective and primary focus of the eyepiece (the <strong>optical tube length</strong>). Then <InlineMath math="v_o \approx L" /> and <InlineMath math="u_o \approx f_o" />:
          </p>
          <div className="text-center font-mono py-2">
            <BlockMath math="\boxed{|M_\infty| \approx \frac{L}{f_o} \frac{D}{f_e}}" />
          </div>
          <p className="text-xs text-slate-300">
            When focused at the near point (<InlineMath math="v = -D" />):
          </p>
          <div className="text-center font-mono py-2">
            <BlockMath math="\boxed{M_D \approx -\frac{L}{f_o} \left(1 + \frac{D}{f_e}\right)}" />
          </div>
          <p className="text-xs text-amber-300">
            <strong>Key Design Rule:</strong> To achieve enormous magnifying power, <strong>both <InlineMath math="f_o" /> and <InlineMath math="f_e" /> must be as small as possible</strong>, with <InlineMath math="f_o < f_e" />.
          </p>
        </div>
      </section>

      {/* ── SECTION 05: ASTRONOMICAL TELESCOPE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Compass className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          The Astronomical Refracting Telescope
        </h2>
        <p>
          An <strong>Astronomical Telescope</strong> is designed to view distant celestial bodies (stars, planets). Unlike the microscope, parallel rays from the distant object enter the objective:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-orange-500/20 space-y-3">
          <h4 className="text-sm font-bold text-orange-300 font-heading">Optical Architecture:</h4>
          <ul className="space-y-2 text-xs sm:text-sm list-disc list-inside text-slate-300">
            <li>
              <strong>Objective Lens (<InlineMath math="L_o" />):</strong> Faces the cosmos. Possesses a <em>very large focal length (<InlineMath math="f_o" />)</em> and a <em>large aperture</em> to collect as much starlight as possible. Forms a real, inverted intermediate image exactly in its focal plane (<InlineMath math="v_o = f_o" />).
            </li>
            <li>
              <strong>Eyepiece Lens (<InlineMath math="L_e" />):</strong> Possesses a <em>small focal length (<InlineMath math="f_e \ll f_o" />)</em> to maximize angular magnification.
            </li>
          </ul>

          <h4 className="text-sm font-bold text-orange-300 font-heading pt-2">Normal Adjustment (<InlineMath math="v = \infty" />, Relaxed Eye):</h4>
          <p className="text-xs sm:text-sm text-slate-300">
            The intermediate focal-plane image coincides exactly with the focal point of the eyepiece (<InlineMath math="u_e = f_e" />). The emergent rays are parallel:
          </p>
          <div className="text-center font-mono py-2">
            <BlockMath math="\boxed{|M_\infty| = \frac{f_o}{f_e}}" />
            <BlockMath math="\boxed{\text{Telescope Tube Length } L = f_o + f_e}" />
          </div>

          <h4 className="text-sm font-bold text-orange-300 font-heading pt-2">Image at Near Point (<InlineMath math="v = -D" />):</h4>
          <div className="text-center font-mono py-2">
            <BlockMath math="\boxed{M_D = \frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right)}" />
            <BlockMath math="\boxed{L_D = f_o + |u_e| = f_o + \frac{f_e D}{f_e + D}}" />
          </div>
          <p className="text-xs text-rose-300">
            <strong>Orientation:</strong> The final image in a standard Keplerian astronomical telescope is <strong>inverted</strong>. (For celestial viewing, inverted orientation is harmless; for terrestrial viewing, a third erecting lens or Porro prism doublet is added).
          </p>
        </div>
      </section>

      {/* ── SECTION 06: REFLECTING TELESCOPES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Reflecting Telescopes: Cassegrain & Newtonian
        </h2>
        <p>
          All modern flagship research observatories (such as the Keck, VLT, and James Webb Space Telescope) use <strong>reflecting telescope designs</strong> rather than large refracting lenses.
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-orange-500/20 space-y-3">
          <h4 className="text-sm font-bold text-orange-300 font-heading">The Four Decisive Advantages of Reflectors:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              <strong>Zero Chromatic Aberration:</strong> Lenses suffer from chromatic dispersion because <InlineMath math="n(\lambda)" /> varies with wavelength. Mirrors reflect all wavelengths identically (<InlineMath math="i = r" />), rendering mirror reflections 100% achromatic.
            </li>
            <li>
              <strong>Elimination of Spherical Aberration:</strong> By shaping the primary mirror into a <strong>paraboloid of revolution</strong>, all parallel incident rays converge to an exact single mathematical point focus regardless of aperture diameter.
            </li>
            <li>
              <strong>Mechanical Structural Support:</strong> A massive glass lens can only be supported along its narrow circular rim; under gravity, large lenses sag and deform their optical surfaces. In contrast, a primary mirror can be fully supported mechanically across its entire rear base.
            </li>
            <li>
              <strong>Optical Homogeneity & Cost:</strong> A lens requires two flawless, bubble-free optical surfaces and perfectly homogeneous interior glass. A mirror requires grinding and polishing on only its single front reflective surface.
            </li>
          </ol>
        </div>

        <p className="text-xs text-slate-300">
          In a <strong>Cassegrain reflecting telescope</strong>, light strikes a large concave parabolic primary mirror, reflects toward a small convex hyperbolic secondary mirror, which redirects the beam back through a central hole in the primary mirror directly into the eyepiece observer station.
        </p>
      </section>

      {/* ── SECTION 07: MAGNIFICATION VS RESOLUTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Flame className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Magnification vs. Resolving Power: The Diffraction Barrier
        </h2>
        <p>
          Students often ask: <em>"Can we build a telescope with infinite magnification simply by choosing <InlineMath math="f_o = 100\text{ m}" /> and <InlineMath math="f_e = 1\text{ mm}" />?"</em>
        </p>
        <p>
          The answer is an emphatic <strong>NO</strong>. Increasing magnification without increasing aperture diameter produces <strong>"empty magnification"</strong>: the image becomes huge and blurry, revealing zero new structural details.
        </p>

        <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center font-mono space-y-1.5">
          <span className="text-xs text-cyan-400 font-bold block uppercase">Rayleigh’s Criterion of Angular Resolution</span>
          <BlockMath math="\theta_{\min} \approx 1.22 \frac{\lambda}{D}" />
          <BlockMath math="\text{Resolving Power} = \frac{1}{\theta_{\min}} = \frac{D}{1.22 \lambda}" />
          <span className="text-xs text-slate-400">
            (<InlineMath math="D" />: circular aperture diameter of objective; <InlineMath math="\lambda" />: optical wavelength)
          </span>
        </div>
        <p className="text-xs text-slate-300">
          The ability to separate two closely spaced stars depends solely on the objective aperture diameter <InlineMath math="D" />. This is why astronomical observatories invest hundreds of millions of dollars building 10-metre aperture mirrors—not for higher magnification, but for <strong>superior resolving power and massive light-gathering ability</strong> (<InlineMath math="\propto D^2" />).
        </p>
      </section>

      {/* ── SECTION 08: INTERACTIVE LABORATORY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <Sliders className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Optical Instruments Engine
        </h2>
        <p className="text-sm text-slate-300">
          Toggle between simple magnifiers, compound microscopes, and astronomical telescopes. Adjust focal lengths and switch between relaxed normal adjustment and near-point viewing:
        </p>

        {/* Embedded Interactive Lab */}
        <OpticalInstrumentsLab />
      </section>

      {/* ── SECTION 09: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-orange-400 font-mono text-xs uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Examples
        </h2>

        {/* Example 6.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-orange-400 uppercase tracking-wider">
              Example 6.1 • Simple Magnifier Near Point vs Relaxed Eye
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A jeweler uses a small converging lens of focal length <InlineMath math="f = +5.00\text{ cm}" /> as a simple magnifying glass. Take the near point of distinct vision as <InlineMath math="D = 25.0\text{ cm}" />. Calculate: (a) the magnifying power when the image is formed at the near point, and (b) the magnifying power when viewing with a relaxed eye in normal adjustment.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Case (a): Image at Near Point (<InlineMath math="v = -D = -25\text{ cm}" />):</strong></p>
              <BlockMath math="M_D = 1 + \frac{D}{f} = 1 + \frac{25.0\text{ cm}}{5.00\text{ cm}} = 1 + 5.00 = 6.00\times" />
              <p><strong>Step 2 — Case (b): Normal Adjustment (Relaxed Eye, <InlineMath math="v = \infty" />):</strong></p>
              <BlockMath math="M_\infty = \frac{D}{f} = \frac{25.0\text{ cm}}{5.00\text{ cm}} = 5.00\times" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="M_D = 6.00\times \quad (\text{Near Point}), \quad M_\infty = 5.00\times \quad (\text{Relaxed Eye})" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Focusing at the near point yields a <InlineMath math="20\%" /> higher magnifying power (<InlineMath math="6\times" /> vs <InlineMath math="5\times" />), but causes ciliary eye strain. In normal adjustment, the eye muscles are completely relaxed.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 6.2 • Compound Microscope Magnification & Tube Length
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              NCERT Classic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A compound microscope has an objective of focal length <InlineMath math="f_o = 1.00\text{ cm}" /> and an eyepiece of focal length <InlineMath math="f_e = 2.50\text{ cm}" />. An object is placed at a distance of <InlineMath math="u_o = 1.20\text{ cm}" /> from the objective. If the final virtual image is formed at the near point (<InlineMath math="D = 25.0\text{ cm}" />), find: (a) the magnifying power of the microscope, and (b) the separation between the objective and the eyepiece.
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Objective Image Distance (<InlineMath math="v_o" />):</strong></p>
              <BlockMath math="\frac{1}{v_o} = \frac{1}{f_o} + \frac{1}{u_o} = \frac{1}{1.00} + \frac{1}{-1.20} = 1 - \frac{5}{6} = \frac{1}{6.00} \implies v_o = +6.00\text{ cm}" />
              <p><strong>Step 2 — Objective Linear Magnification (<InlineMath math="m_o" />):</strong></p>
              <BlockMath math="m_o = \frac{v_o}{u_o} = \frac{+6.00}{-1.20} = -5.00" />
              <p><strong>Step 3 — Eyepiece Object Distance (<InlineMath math="u_e" />) and Magnification (<InlineMath math="M_e" />):</strong></p>
              <BlockMath math="M_e = 1 + \frac{D}{f_e} = 1 + \frac{25.0}{2.50} = 1 + 10.0 = 11.0" />
              <BlockMath math="\frac{1}{u_e} = \frac{1}{v_e} - \frac{1}{f_e} = \frac{1}{-25.0} - \frac{1}{2.50} = -\frac{1}{25.0} - \frac{10}{25.0} = -\frac{11}{25.0} \implies |u_e| = \frac{25.0}{11} \approx 2.27\text{ cm}" />
              <p><strong>Step 4 — Overall Magnifying Power & Separation:</strong></p>
              <BlockMath math="M = m_o \times M_e = (-5.00) \times 11.0 = -55.0" />
              <BlockMath math="L = v_o + |u_e| = 6.00\text{ cm} + 2.27\text{ cm} = 8.27\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="M = -55.0\times, \quad L = 8.27\text{ cm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The specimen appears enlarged by a factor of <InlineMath math="55\times" />, completely inverted with respect to the original object. The distance between the lenses is exactly <InlineMath math="8.27\text{ cm}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 6.3 • Large Astronomical Refracting Telescope
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Celestial Optics
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> An astronomical telescope has an objective lens of focal length <InlineMath math="f_o = 15.0\text{ m} = 1500\text{ cm}" /> and an eyepiece of focal length <InlineMath math="f_e = 1.00\text{ cm}" />. (a) What is the angular magnification of the telescope in normal adjustment? (b) If this telescope is used to view the Moon (diameter <InlineMath math="3.48 \times 10^6\text{ m}" />, lunar orbit radius <InlineMath math="3.80 \times 10^8\text{ m}" />), what is the diameter of the real intermediate image of the Moon formed by the objective lens?
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Angular Magnification in Normal Adjustment:</strong></p>
              <BlockMath math="|M_\infty| = \frac{f_o}{f_e} = \frac{1500\text{ cm}}{1.00\text{ cm}} = 1500\times" />
              <p><strong>Step 2 — Angular Diameter of Moon (<InlineMath math="\theta" />):</strong></p>
              <BlockMath math="\theta = \frac{\text{Diameter of Moon}}{\text{Distance to Moon}} = \frac{3.48 \times 10^6\text{ m}}{3.80 \times 10^8\text{ m}} \approx 9.158 \times 10^{-3}\text{ radians} \quad (\approx 0.525^\circ)" />
              <p><strong>Step 3 — Diameter of Image Formed by Objective (<InlineMath math="d_{\text{image}}" />):</strong></p>
              <BlockMath math="d_{\text{image}} = f_o \times \theta = (15.0\text{ m}) \times (9.158 \times 10^{-3}\text{ rad}) \approx 0.1374\text{ m} = 13.74\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="|M| = 1500\times, \quad d_{\text{image}} \approx 13.7\text{ cm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The telescope magnifies visual angles by <InlineMath math="1500\times" />. The objective forms a massive <InlineMath math="13.7\text{ cm}" /> wide physical image of the Moon in its focal plane, which the eyepiece subsequently magnifies for visual inspection.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.4 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider">
              Example 6.4 • Corrective Lens Power for Myopia & Hypermetropia
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono">
              Clinical Optometry
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> (a) A myopic student has a far point of only <InlineMath math="80.0\text{ cm}" />. Find the focal length and optical power of the spectacle lens required to see distant stars clearly. (b) A hypermetropic adult has a near point of <InlineMath math="75.0\text{ cm}" />. What power spectacles are needed to read a book comfortably at <InlineMath math="25.0\text{ cm}" />?
            </p>

            <div className="space-y-2 pt-2">
              <p><strong>Part (a): Myopic Correction (Distant Object <InlineMath math="u = -\infty" /> to Far Point <InlineMath math="v = -80\text{ cm}" />):</strong></p>
              <BlockMath math="\frac{1}{f_a} = \frac{1}{v} - \frac{1}{u} = \frac{1}{-0.800\text{ m}} - \frac{1}{-\infty} = -\frac{1}{0.800} \implies f_a = -0.800\text{ m} = -80.0\text{ cm}" />
              <BlockMath math="P_a = \frac{1}{f_a} = \frac{1}{-0.800\text{ m}} = -1.25\text{ D} \quad (\text{Concave Lens})" />

              <p><strong>Part (b): Hypermetropic Correction (Near Object <InlineMath math="u = -25\text{ cm}" /> to Near Point <InlineMath math="v = -75\text{ cm}" />):</strong></p>
              <BlockMath math="\frac{1}{f_b} = \frac{1}{v} - \frac{1}{u} = \frac{1}{-0.750\text{ m}} - \frac{1}{-0.250\text{ m}} = -\frac{4}{3} + 4 = +\frac{8}{3}\text{ m}^{-1}" />
              <BlockMath math="P_b = +\frac{8}{3}\text{ D} \approx +2.67\text{ D} \implies f_b = +\frac{3}{8}\text{ m} = +37.5\text{ cm} \quad (\text{Convex Lens})" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                Myopia: <InlineMath math="P = -1.25\text{ D}" /> (Concave) • Hypermetropia: <InlineMath math="P = +2.67\text{ D}" /> (Convex)
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The concave lens diverges incoming parallel rays so they appear to originate from the student’s defective far point (<InlineMath math="80\text{ cm}" />). The convex lens converges divergent book rays so they appear to emerge from the adult’s receded near point (<InlineMath math="75\text{ cm}" />).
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
              Trap 1: Microscope vs Telescope Focal Length Rules
            </h4>
            <p className="text-xs text-slate-300">
              Students frequently invert focal length requirements in exams:
              <br />• <strong>Compound Microscope:</strong> <InlineMath math="f_o < f_e" />, both very small (<InlineMath math="f_o \sim 5\text{ mm}, f_e \sim 25\text{ mm}" />).
              <br />• <strong>Astronomical Telescope:</strong> <InlineMath math="f_o \gg f_e" /> (<InlineMath math="f_o \sim 100\text{ cm}, f_e \sim 2\text{ cm}" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 2: Tube Length in Telescopes
            </h4>
            <p className="text-xs text-slate-300">
              In normal adjustment, the tube length of an astronomical telescope is strictly <InlineMath math="L = f_o + f_e" />. When focused at the near point (<InlineMath math="v = -D" />), the eyepiece is shifted closer to the objective: <InlineMath math="L_D = f_o + \frac{f_e D}{f_e + D} < f_o + f_e" />. The telescope tube is <strong>shorter</strong> when adjusted for near-point viewing!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 3: Inverting a Telescope vs Inverting a Microscope
            </h4>
            <p className="text-xs text-slate-300">
              What happens if you look through a telescope from the objective end? Because <InlineMath math="|M| = f_{\text{eye}} / f_{\text{obj}} = f_e / f_o \ll 1" />, distant objects appear <strong>extremely tiny (diminished)</strong>! Looking backwards through a compound microscope also produces severe demagnification.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <h4 className="text-rose-300 font-bold text-sm flex items-center gap-1.5 font-heading">
              Trap 4: Missing the Distinction Between Magnification and Resolution
            </h4>
            <p className="text-xs text-slate-300">
              Magnification is merely visual scale expansion (<InlineMath math="\beta / \alpha" />). Resolving power is the physical ability to distinguish two separate point sources. Without increasing objective aperture <InlineMath math="D" />, excessive magnification magnifies the diffraction Airy discs, turning a pair of stars into an overlapping blur.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: CHAPTER 23 GRAND SYNTHESIS ── */}
      <section className="space-y-4">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-indigo-500/10 border border-amber-500/30 space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
            <Award className="w-5 h-5" />
            <span>Chapter 23 Grand Epistemological Synthesis</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
            The Complete Architectural Symphony of Geometrical Optics
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Geometrical optics represents the short-wavelength limit (<InlineMath math="\lambda \to 0" />) of electromagnetic wave theory. Across this chapter, we have traced light rays across all fundamental interactions:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs font-mono pt-2">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-amber-400 font-bold block">1. Spherical Mirrors</span>
              <p className="text-slate-400"><InlineMath math="\frac{1}{f} = \frac{1}{v} + \frac{1}{u}, \quad m = -\frac{v}{u}" /></p>
              <p className="text-[11px] text-slate-500">Paraxial focus <InlineMath math="f = R/2" /></p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-cyan-400 font-bold block">2. Refraction & Slabs</span>
              <p className="text-slate-400"><InlineMath math="n_1 \sin i = n_2 \sin r" /></p>
              <p className="text-[11px] text-slate-500">Lateral shift <InlineMath math="d = t\frac{\sin(i-r)}{\cos r}" /></p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-emerald-400 font-bold block">3. Total Internal Refl.</span>
              <p className="text-slate-400"><InlineMath math="\sin C = \frac{n_2}{n_1}" /></p>
              <p className="text-[11px] text-slate-500">Fibre NA <InlineMath math="\sqrt{n_1^2 - n_2^2}" /></p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-purple-400 font-bold block">4. Lenses & Power</span>
              <p className="text-slate-400"><InlineMath math="\frac{1}{v} - \frac{1}{u} = \frac{1}{f}, \quad P = \frac{1}{f}" /></p>
              <p className="text-[11px] text-slate-500">Lens Maker: <InlineMath math="(n_{\text{rel}}-1)\Delta(1/R)" /></p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-pink-400 font-bold block">5. Prisms & Dispersion</span>
              <p className="text-slate-400"><InlineMath math="n = \frac{\sin((A+\delta_m)/2)}{\sin(A/2)}" /></p>
              <p className="text-[11px] text-slate-500">Thin prism <InlineMath math="\delta \approx (n-1)A" /></p>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <span className="text-orange-400 font-bold block">6. Optical Instruments</span>
              <p className="text-slate-400"><InlineMath math="M_{\text{micro}} \approx \frac{L}{f_o}\frac{D}{f_e}, \quad M_{\text{tele}} = \frac{f_o}{f_e}" /></p>
              <p className="text-[11px] text-slate-500">Resolution <InlineMath math="\theta_{\min} \approx 1.22 \lambda/D" /></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
