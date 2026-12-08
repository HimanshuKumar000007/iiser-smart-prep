import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { YdseInterferenceLab } from './YdseInterferenceLab';

export const YdseInterferenceDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-violet-950/40 via-slate-900 to-indigo-950/40 border border-violet-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 04 • Flagship Experimental Physics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Interference of Light — Young's Double-Slit Experiment, Fringe Width and Intensity Distribution
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Explore Thomas Young's landmark 1801 experiment that decisively established the wave theory of light. Master the geometric derivations of path difference, uniform fringe width, the <InlineMath math="\cos^2" /> intensity profile, fringe visibility, and all high-yield exam variations including medium immersion and thin-sheet fringe displacement.
        </p>
      </div>

      {/* ── SECTION 01: YOUNG'S HISTORICAL EXPERIMENT ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Young's Experiment and the Wave Nature of Light
        </h2>
        <p>
          In 1801, British polymath Thomas Young performed the defining experiment of classical wave optics. If light were a stream of classical particles (Newton's corpuscles), passing a beam through two narrow parallel slits would produce two sharp, bright lines on a viewing screen directly opposite the openings.
        </p>
        <p>
          Instead, Young observed an array of numerous alternating bright and dark bands spanning far beyond the geometric shadow of the slits. Most strikingly, at points on the screen where light from both slits arrived, the intensity was not doubled—in certain locations it quadrupled to <InlineMath math="4I_0" /> (bright fringes), while at intermediate locations it dropped to total darkness (<InlineMath math="I = 0" />).
        </p>
        <div className="p-4 rounded-xl bg-violet-950/20 border-l-4 border-violet-400 text-sm text-violet-100 font-medium">
          <strong>The Wavefront Division Principle:</strong> To guarantee permanent mutual coherence between the two interfering beams, Young illuminated a single primary pinhole <InlineMath math="S" />. The spherical wavefront emerging from <InlineMath math="S" /> reached two secondary slits <InlineMath math="S_1" /> and <InlineMath math="S_2" /> at equidistant intervals, producing two perfectly synchronized coherent sources originating from the same wave.
        </div>
      </section>

      {/* ── SECTION 02: GEOMETRY OF YDSE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Experimental Geometry and Coordinate Setup
        </h2>
        <p>
          In the canonical YDSE configuration:
        </p>
        <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-300">
          <li>Two parallel narrow slits <InlineMath math="S_1" /> and <InlineMath math="S_2" /> are separated by a small distance <InlineMath math="d" /> (typically <InlineMath math="0.1\text{ to }1.0\text{ mm}" />).</li>
          <li>A flat viewing screen is placed parallel to the plane of the slits at a large distance <InlineMath math="D" /> (typically <InlineMath math="1.0\text{ to }2.0\text{ m}" />).</li>
          <li>The central line of symmetry perpendicular to the slits intersects the screen at origin <InlineMath math="O" /> (<InlineMath math="y = 0" />).</li>
          <li>A generic observation point <InlineMath math="P" /> on the screen is located at transverse coordinate <InlineMath math="y" /> measured from <InlineMath math="O" />.</li>
        </ul>
        <p>
          Light of wavelength <InlineMath math="\lambda" /> travels from <InlineMath math="S_1" /> and <InlineMath math="S_2" /> to point <InlineMath math="P" /> along paths <InlineMath math="S_1 P" /> and <InlineMath math="S_2 P" />.
        </p>
      </section>

      {/* ── SECTION 03: PATH DIFFERENCE DERIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Mathematical Derivation of the Path Difference
        </h2>
        <p>
          The geometric path difference between the two rays reaching point <InlineMath math="P" /> is:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\Delta = S_2 P - S_1 P" />
        </div>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-violet-500/30 space-y-3">
          <h4 className="text-sm font-bold text-violet-300 font-heading">Algebraic Coordinate Derivation:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Assign coordinates: let the slit plane lie at <InlineMath math="x = 0" /> with <InlineMath math="S_1" /> at <InlineMath math="(0, +d/2)" /> and <InlineMath math="S_2" /> at <InlineMath math="(0, -d/2)" />. Point <InlineMath math="P" /> on the screen lies at <InlineMath math="(D, y)" />.
            </li>
            <li>
              By the Pythagorean theorem:
              <BlockMath math="(S_2 P)^2 = D^2 + \left(y + \frac{d}{2}\right)^2" />
              <BlockMath math="(S_1 P)^2 = D^2 + \left(y - \frac{d}{2}\right)^2" />
            </li>
            <li>
              Subtracting <InlineMath math="(S_1 P)^2" /> from <InlineMath math="(S_2 P)^2" />:
              <BlockMath math="(S_2 P)^2 - (S_1 P)^2 = \left[y^2 + yd + \frac{d^2}{4}\right] - \left[y^2 - yd + \frac{d^2}{4}\right] = 2yd" />
            </li>
            <li>
              Factoring the difference of two squares:
              <BlockMath math="(S_2 P - S_1 P)(S_2 P + S_1 P) = 2yd \implies S_2 P - S_1 P = \frac{2yd}{S_2 P + S_1 P}" />
            </li>
            <li>
              <strong>The Far-Field Paraxial Approximations:</strong> Because in practice <InlineMath math="D \gg d" /> and the observed fringes lie close to the axis (<InlineMath math="y \ll D" />), both path lengths are nearly equal to <InlineMath math="D" />:
              <BlockMath math="S_2 P \approx D, \quad S_1 P \approx D \implies S_2 P + S_1 P \approx 2D" />
            </li>
            <li>
              Substituting <InlineMath math="2D" /> into the denominator gives the canonical path difference:
              <div className="p-3 my-2 rounded-xl bg-black/40 border border-violet-500/30 text-center font-mono text-base font-bold text-violet-300">
                <BlockMath math="\boxed{\Delta = d \sin\theta \approx \frac{dy}{D}}" />
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ── SECTION 04: CONDITIONS FOR BRIGHT & DARK FRINGES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Conditions for Bright and Dark Fringes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Bright Fringes */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 uppercase tracking-wider font-heading block">
              Bright Fringes (Maxima / Constructive)
            </span>
            <p className="text-slate-300">
              Constructive interference occurs when path difference is an integral multiple of wavelength:
            </p>
            <BlockMath math="\Delta = \frac{dy}{D} = m\lambda \quad (m = 0, \pm 1, \pm 2, \dots)" />
            <p className="text-slate-300">
              The position of the <InlineMath math="m" />-th bright fringe on the screen is:
            </p>
            <div className="font-mono text-center text-cyan-300 font-bold">
              <BlockMath math="\boxed{y_m = \frac{m\lambda D}{d}}" />
            </div>
            <p className="text-slate-400 text-xs">
              • <InlineMath math="m = 0" />: Central Bright Fringe at <InlineMath math="y = 0" />.
              <br />• <InlineMath math="m = \pm 1" />: 1st Bright Fringes at <InlineMath math="y = \pm \frac{\lambda D}{d}" />.
            </p>
          </div>

          {/* Dark Fringes */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-2">
            <span className="font-bold text-rose-400 uppercase tracking-wider font-heading block">
              Dark Fringes (Minima / Destructive)
            </span>
            <p className="text-slate-300">
              Destructive interference occurs when path difference is an odd half-integral multiple of wavelength:
            </p>
            <BlockMath math="\Delta = \frac{dy}{D} = \left(m + \frac{1}{2}\right)\lambda \quad (m = 0, 1, 2, \dots)" />
            <p className="text-slate-300">
              The position of the <InlineMath math="m" />-th dark fringe is:
            </p>
            <div className="font-mono text-center text-rose-300 font-bold">
              <BlockMath math="\boxed{y'_m = \left(m + \frac{1}{2}\right)\frac{\lambda D}{d}}" />
            </div>
            <p className="text-slate-400 text-xs">
              • 1st Dark Fringe (<InlineMath math="m = 0" />): <InlineMath math="y = \pm \frac{\lambda D}{2d} = \pm \frac{\beta}{2}" />.
              <br />• 2nd Dark Fringe (<InlineMath math="m = 1" />): <InlineMath math="y = \pm \frac{3\lambda D}{2d} = \pm \frac{3\beta}{2}" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: FRINGE WIDTH DERIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fringe Width Derivation & Parametric Dependencies
        </h2>
        <p>
          The <strong>fringe width (<InlineMath math="\beta" />)</strong> is defined as the separation between any two consecutive bright fringes or between any two consecutive dark fringes.
        </p>
        <p>
          Subtracting the position of the <InlineMath math="m" />-th bright fringe from the <InlineMath math="(m+1)" />-th bright fringe:
        </p>
        <BlockMath math="\beta = y_{m+1} - y_m = \frac{(m+1)\lambda D}{d} - \frac{m\lambda D}{d} = \frac{\lambda D}{d}" />
        <p>
          Similarly, checking consecutive dark fringes:
        </p>
        <BlockMath math="\beta' = y'_{m+1} - y'_m = \left(m + \frac{3}{2}\right)\frac{\lambda D}{d} - \left(m + \frac{1}{2}\right)\frac{\lambda D}{d} = \frac{\lambda D}{d}" />
        <div className="p-4 rounded-xl bg-black/40 border border-violet-500/40 text-center font-mono text-base font-bold text-violet-300">
          <BlockMath math="\boxed{\beta = \frac{\lambda D}{d}}" />
        </div>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 text-xs sm:text-sm">
          <span className="font-bold text-violet-400 uppercase tracking-wider block font-heading">
            Crucial Physical Dependencies of Fringe Width:
          </span>
          <ul className="space-y-1.5 list-disc list-inside text-slate-300">
            <li><strong>Wavelength (<InlineMath math="\lambda" />):</strong> <InlineMath math="\beta \propto \lambda" />. Red light (<InlineMath math="\sim 700\text{ nm}" />) produces significantly wider fringes than blue/violet light (<InlineMath math="\sim 400\text{ nm}" />).</li>
            <li><strong>Screen Distance (<InlineMath math="D" />):</strong> <InlineMath math="\beta \propto D" />. Moving the screen further away magnifies fringe spacing proportionally.</li>
            <li><strong>Slit Separation (<InlineMath math="d" />):</strong> <InlineMath math="\beta \propto 1/d" />. Bringing the slits closer together spreads out the fringes; moving them far apart compresses the fringes until they merge into indistinguishable blur.</li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 06: INTENSITY DISTRIBUTION & VISIBILITY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Intensity Distribution and Fringe Visibility
        </h2>
        <p>
          For two slits of equal intensity <InlineMath math="I_1 = I_2 = I_0" />, the phase difference at coordinate <InlineMath math="y" /> on the screen is:
        </p>
        <BlockMath math="\phi = \frac{2\pi}{\lambda}\Delta = \frac{2\pi d y}{\lambda D}" />
        <p>
          Substituting <InlineMath math="\phi" /> into the general interference intensity formula:
        </p>
        <BlockMath math="I(y) = I_0 + I_0 + 2\sqrt{I_0 I_0}\cos\phi = 2I_0(1 + \cos\phi) = 4I_0 \cos^2\left(\frac{\phi}{2}\right)" />
        <div className="p-4 rounded-xl bg-black/40 border border-violet-500/40 text-center font-mono text-base font-bold text-violet-300">
          <BlockMath math="\boxed{I(y) = 4I_0 \cos^2\left(\frac{\pi d y}{\lambda D}\right)}" />
        </div>

        <p>
          <strong>Fringe Visibility (Michelson Contrast):</strong> To quantify the sharpness and contrast of the fringes when slit widths or intensities are unequal (<InlineMath math="I_1 \neq I_2" />):
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\boxed{V = \frac{I_{\max} - I_{\min}}{I_{\max} + I_{\min}} = \frac{2\sqrt{I_1 I_2}}{I_1 + I_2}}" />
        </div>
        <p className="text-xs text-slate-300">
          When <InlineMath math="I_1 = I_2" />, <InlineMath math="V = 1.0" /> (<InlineMath math="100\%" /> visibility, perfect contrast). When one slit is partially obstructed, <InlineMath math="I_{\min} > 0" />, reducing fringe visibility below <InlineMath math="1.0" /> without changing fringe width <InlineMath math="\beta" />.
        </p>
      </section>

      {/* ── SECTION 07: IMPORTANT YDSE VARIATIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          High-Yield YDSE Variations for IISER IAT
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Immersion in medium */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 uppercase tracking-wider block font-heading">
              1. Immersion in a Liquid Medium (<InlineMath math="n" />)
            </span>
            <p className="text-slate-300">
              When the entire YDSE apparatus is submerged in a transparent fluid of refractive index <InlineMath math="n" />, the wavelength contracts to <InlineMath math="\lambda' = \lambda_0 / n" />.
            </p>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 font-mono text-center">
              <BlockMath math="\boxed{\beta' = \frac{\lambda' D}{d} = \frac{\lambda_0 D}{n d} = \frac{\beta}{n}}" />
            </div>
            <p className="text-slate-400 text-xs">
              <strong>Result:</strong> Fringes compress closer together by factor <InlineMath math="n" />. In water (<InlineMath math="n = 4/3" />), <InlineMath math="\beta' = \frac{3}{4}\beta" />.
            </p>
          </div>

          {/* Thin sheet insertion */}
          <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-400 uppercase tracking-wider block font-heading">
              2. Insertion of a Thin Transparent Sheet
            </span>
            <p className="text-slate-300">
              A thin sheet of thickness <InlineMath math="t" /> and refractive index <InlineMath math="n" /> is placed in front of slit <InlineMath math="S_1" />. The optical path in the sheet is <InlineMath math="nt" /> compared to <InlineMath math="t" /> in air.
            </p>
            <p className="text-slate-300">
              The additional optical path introduced is <InlineMath math="\Delta x = (n - 1)t" />. To find the new central bright fringe where net path difference is zero:
            </p>
            <BlockMath math="\frac{d y}{D} - (n - 1)t = 0 \implies \boxed{\Delta y = \frac{D}{d}(n - 1)t}" />
            <p className="text-slate-400 text-xs">
              <strong>Crucial Takeaway:</strong> The entire fringe pattern shifts rigidly towards the covered slit by <InlineMath math="\Delta y" />. The fringe width <InlineMath math="\beta" /> remains <strong>completely unchanged</strong>!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: WHITE-LIGHT INTERFERENCE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          White-Light Interference — The Central White Fringe
        </h2>
        <p>
          When the monochromatic source in YDSE is replaced by a white-light source:
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li><strong>At the center (<InlineMath math="y = 0" />):</strong> The optical path difference <InlineMath math="\Delta = 0" /> for all wavelengths simultaneously. All colors undergo constructive interference in phase, producing a <strong>pure white central fringe</strong>.</li>
          <li><strong>Near the center:</strong> Because violet light has the shortest wavelength (<InlineMath math="\lambda_V \approx 400\text{ nm}" />), its first dark fringe occurs closest to the center (<InlineMath math="y = \beta_V / 2" />). Therefore, the border of the central white fringe appears reddish.</li>
          <li>Further out, the violet first bright fringe occurs first, followed by blue, green, yellow, and red, producing a colorful rainbow spectrum.</li>
          <li><strong>Far from the center:</strong> Fringes of different orders overlap and wash each other out, blending into uniform white illumination.</li>
        </ul>
      </section>

      {/* ── SECTION 09: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Young's Double-Slit Simulator
        </h2>
        <p className="text-sm text-slate-300">
          Adjust wavelength, slit spacing, and screen distance. Insert a thin mica sheet to observe fringe displacement or immerse the apparatus in water to witness fringe contraction:
        </p>

        {/* Embedded Interactive Lab */}
        <YdseInterferenceLab />
      </section>

      {/* ── SECTION 10: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-violet-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 10</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples (5 Examples)
        </h2>

        {/* Example 4.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider">
              Example 4.1 • Fringe Width & High-Order Fringe Position
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> In a double-slit experiment, the slits are separated by <InlineMath math="0.28\text{ mm}" /> and the screen is placed <InlineMath math="1.4\text{ m}" /> away. The distance between the central bright fringe and the fifth bright fringe is measured to be <InlineMath math="1.5\text{ cm}" />.
              <br />(a) Determine the wavelength of the light used.
              <br />(b) Find the distance of the third dark fringe from the central maximum.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-violet-400 font-bold block">Given Data:</span>
              <p>• Slit separation: <InlineMath math="d = 0.28\text{ mm} = 0.28 \times 10^{-3}\text{ m}" /></p>
              <p>• Screen distance: <InlineMath math="D = 1.4\text{ m}" /></p>
              <p>• 5th bright fringe position: <InlineMath math="y_5 = 1.5\text{ cm} = 1.5 \times 10^{-2}\text{ m}" /> (<InlineMath math="m = 5" />)</p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Calculate Fringe Width <InlineMath math="\beta" />:</strong></p>
              <BlockMath math="y_5 = 5\beta \implies \beta = \frac{y_5}{5} = \frac{1.5\text{ cm}}{5} = 0.30\text{ cm} = 3.0 \times 10^{-3}\text{ m}" />

              <p><strong>Step 2 — Determine Wavelength <InlineMath math="\lambda" />:</strong></p>
              <BlockMath math="\beta = \frac{\lambda D}{d} \implies \lambda = \frac{\beta d}{D} = \frac{(3.0 \times 10^{-3}\text{ m})(0.28 \times 10^{-3}\text{ m})}{1.4\text{ m}} = \frac{0.84 \times 10^{-6}}{1.4} = 6.00 \times 10^{-7}\text{ m} = 600\text{ nm}" />

              <p><strong>Step 3 — Position of the Third Dark Fringe:</strong></p>
              <p>For dark fringes, <InlineMath math="y'_n = \left(n - \frac{1}{2}\right)\beta" /> for <InlineMath math="n = 1, 2, 3" />:</p>
              <BlockMath math="y'_3 = \left(3 - \frac{1}{2}\right)\beta = 2.5 \beta = 2.5 \times 3.0\text{ mm} = 7.5\text{ mm} = 0.75\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\lambda = 600\text{ nm}, \quad \beta = 3.0\text{ mm}, \quad y'_3 = 7.5\text{ mm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The uniform fringe width of <InlineMath math="3.0\text{ mm}" /> means every bright fringe is spaced exactly <InlineMath math="3.0\text{ mm}" /> apart, and the dark fringes lie precisely halfway between them.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 4.2 • Two Wavelengths Coincident Fringe Overlap
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              IISER Classic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A double slit is illuminated simultaneously with two wavelengths <InlineMath math="\lambda_1 = 650\text{ nm}" /> (red) and <InlineMath math="\lambda_2 = 520\text{ nm}" /> (green). Find the minimum non-zero distance from the central maximum where a bright fringe of one wavelength coincides with a bright fringe of the other wavelength. Given <InlineMath math="d = 1.0\text{ mm}" /> and <InlineMath math="D = 1.2\text{ m}" />.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Wavelength 1: <InlineMath math="\lambda_1 = 650\text{ nm} = 650 \times 10^{-9}\text{ m}" /></p>
              <p>• Wavelength 2: <InlineMath math="\lambda_2 = 520\text{ nm} = 520 \times 10^{-9}\text{ m}" /></p>
              <p>• Slit separation: <InlineMath math="d = 1.0 \times 10^{-3}\text{ m}" />, Screen distance: <InlineMath math="D = 1.2\text{ m}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Condition for Coincidence:</strong> At the position of coincidence <InlineMath math="y" />:</p>
              <BlockMath math="y = \frac{m_1 \lambda_1 D}{d} = \frac{m_2 \lambda_2 D}{d} \implies m_1 \lambda_1 = m_2 \lambda_2" />

              <p><strong>Step 2 — Find Smallest Integer Ratio:</strong></p>
              <BlockMath math="\frac{m_1}{m_2} = \frac{\lambda_2}{\lambda_1} = \frac{520\text{ nm}}{650\text{ nm}} = \frac{4}{5}" />
              <p>The smallest non-zero integers are <InlineMath math="m_1 = 4" /> and <InlineMath math="m_2 = 5" />. Thus, the 4th bright fringe of <InlineMath math="650\text{ nm}" /> coincides with the 5th bright fringe of <InlineMath math="520\text{ nm}" />.</p>

              <p><strong>Step 3 — Compute Distance <InlineMath math="y" />:</strong></p>
              <BlockMath math="y = \frac{m_1 \lambda_1 D}{d} = \frac{4 \times (650 \times 10^{-9}\text{ m}) \times 1.2\text{ m}}{1.0 \times 10^{-3}\text{ m}} = \frac{3.12 \times 10^{-6}}{10^{-3}} = 3.12 \times 10^{-3}\text{ m} = 3.12\text{ mm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="y_{\text{coincidence}} = 3.12\text{ mm} \quad (4\text{th bright of } \lambda_1 \text{ matches } 5\text{th bright of } \lambda_2)" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> At <InlineMath math="y = 3.12\text{ mm}" />, both the red and green waves interfere constructively, producing a distinct yellowish-orange composite bright band.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 4.3 • Changing Slit Separation & Fixed Screen Region
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Fringe Count
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> In a YDSE setup, 12 fringes are observed in a certain region of the screen when light of wavelength <InlineMath math="600\text{ nm}" /> is used. How many fringes will be observed in the same region of the screen if the source is replaced by light of wavelength <InlineMath math="400\text{ nm}" />?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Data:</span>
              <p>• Initial count: <InlineMath math="N_1 = 12" /> fringes at <InlineMath math="\lambda_1 = 600\text{ nm}" /></p>
              <p>• New wavelength: <InlineMath math="\lambda_2 = 400\text{ nm}" /></p>
              <p>• Width of screen segment: <InlineMath math="W = \text{constant}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Relate Region Width to Number of Fringes:</strong> The total width of the screen region containing <InlineMath math="N" /> fringes is <InlineMath math="W = N \beta = N \left(\frac{\lambda D}{d}\right)" />.</p>
              <p>Since the physical width <InlineMath math="W" />, screen distance <InlineMath math="D" />, and slit separation <InlineMath math="d" /> remain fixed:</p>
              <BlockMath math="N_1 \lambda_1 = N_2 \lambda_2" />

              <p><strong>Step 2 — Solve for <InlineMath math="N_2" />:</strong></p>
              <BlockMath math="N_2 = N_1 \left(\frac{\lambda_1}{\lambda_2}\right) = 12 \times \left(\frac{600\text{ nm}}{400\text{ nm}}\right) = 12 \times 1.5 = 18\text{ fringes}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="N_2 = 18\text{ fringes}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> When wavelength decreases by a factor of <InlineMath math="1.5" />, individual fringe width contracts to <InlineMath math="\beta_2 = \frac{2}{3}\beta_1" />. Consequently, <InlineMath math="1.5\times" /> as many fringes pack into the identical spatial width.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.4 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 4.4 • YDSE Immersed in Water
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              Medium Immersion
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A Young's double-slit apparatus produces an interference pattern with fringe width <InlineMath math="\beta_{\text{air}} = 0.40\text{ mm}" /> in air. The entire apparatus is then immersed in water (<InlineMath math="n_w = 4/3" />). Find the new fringe width in water.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Data:</span>
              <p>• Air fringe width: <InlineMath math="\beta_{\text{air}} = 0.40\text{ mm}" /></p>
              <p>• Water refractive index: <InlineMath math="n_w = 4/3" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Wavelength in Medium:</strong> Wavelength in water is <InlineMath math="\lambda_w = \lambda_{\text{air}} / n_w" />.</p>
              <p><strong>Step 2 — Calculate New Fringe Width:</strong></p>
              <BlockMath math="\beta_{\text{water}} = \frac{\lambda_w D}{d} = \frac{\lambda_{\text{air}} D}{n_w d} = \frac{\beta_{\text{air}}}{n_w} = \frac{0.40\text{ mm}}{4/3} = 0.40 \times \frac{3}{4} = 0.30\text{ mm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\beta_{\text{water}} = 0.30\text{ mm} \quad (\text{compressing by } 25\%)" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Because light travels slower in water, the spatial period of oscillation is shorter, compressing the interference pattern by exactly <InlineMath math="25\%" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.5 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
              Example 4.5 • Fringe Shift Induced by a Thin Transparent Mica Sheet
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono">
              IISER Benchmark
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> In a double-slit experiment using light of wavelength <InlineMath math="\lambda = 500\text{ nm}" />, a thin mica sheet of refractive index <InlineMath math="n = 1.50" /> is placed across one of the slits. The central bright fringe shifts to the position originally occupied by the 6th bright fringe.
              <br />(a) Calculate the thickness <InlineMath math="t" /> of the mica sheet.
              <br />(b) If <InlineMath math="D = 1.0\text{ m}" /> and <InlineMath math="d = 0.50\text{ mm}" />, determine the linear shift <InlineMath math="\Delta y" /> in millimeters.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-rose-400 font-bold block">Given Data:</span>
              <p>• Wavelength: <InlineMath math="\lambda = 500\text{ nm} = 5.0 \times 10^{-7}\text{ m}" /></p>
              <p>• Mica refractive index: <InlineMath math="n = 1.50" /></p>
              <p>• Fringe shift in fringe counts: <InlineMath math="\Delta y = 6\beta" /></p>
              <p>• Geometry: <InlineMath math="D = 1.0\text{ m}" />, <InlineMath math="d = 0.50\text{ mm} = 0.50 \times 10^{-3}\text{ m}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Relate Optical Path Difference to Fringe Count:</strong> The optical path introduced by the sheet is <InlineMath math="\Delta = (n - 1)t" />. For the central fringe to shift by 6 fringe widths (<InlineMath math="\Delta y = 6\beta" />):</p>
              <BlockMath math="(n - 1)t = 6\lambda \implies t = \frac{6\lambda}{n - 1}" />

              <p><strong>Step 2 — Calculate Thickness <InlineMath math="t" />:</strong></p>
              <BlockMath math="t = \frac{6 \times (500 \times 10^{-9}\text{ m})}{1.50 - 1.00} = \frac{3000 \times 10^{-9}\text{ m}}{0.50} = 6.0 \times 10^{-6}\text{ m} = 6.0\text{ }\mu\text{m}" />

              <p><strong>Step 3 — Calculate Linear Shift <InlineMath math="\Delta y" />:</strong></p>
              <BlockMath math="\beta = \frac{\lambda D}{d} = \frac{(5.0 \times 10^{-7}\text{ m})(1.0\text{ m})}{0.50 \times 10^{-3}\text{ m}} = 1.0 \times 10^{-3}\text{ m} = 1.0\text{ mm}" />
              <BlockMath math="\Delta y = 6 \beta = 6 \times 1.0\text{ mm} = 6.0\text{ mm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="t = 6.0\text{ }\mu\text{m}, \quad \Delta y = 6.0\text{ mm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> An ultra-thin sheet of only <InlineMath math="6.0\text{ microns}" /> (thinner than a red blood cell) introduces an optical delay of 6 full optical cycles, producing a macroscopic <InlineMath math="6.0\text{ mm}" /> shift visible to the naked eye on the screen!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: COMMON TRAPS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 11</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Common Conceptual Traps & Pitfalls in YDSE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: Confusing Slit Spacing <InlineMath math="d" /> with Slit Width <InlineMath math="a" />
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Using slit width <InlineMath math="a" /> in the fringe width equation <InlineMath math="\beta = \lambda D/d" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> <InlineMath math="d" /> is the distance <strong>between the centers of the two slits</strong>. Slit width <InlineMath math="a" /> determines the diffraction envelope, which modulates fringe brightness.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Assuming Sheet Changes Fringe Width
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Calculating a new fringe width after inserting a transparent sheet in front of one slit.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> The transparent sheet introduces a constant path delay <InlineMath math="(n-1)t" /> independent of <InlineMath math="y" />. The entire pattern translates rigidly by <InlineMath math="\Delta y = \frac{D}{d}(n-1)t" />, but the spacing between fringes <InlineMath math="\beta = \lambda D/d" /> is <strong>strictly unaltered</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Wavelength Inside Medium Fallacy
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Using vacuum wavelength when calculating fringe width in water.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> When submerged in a liquid of index <InlineMath math="n" />, the wavelength contracts to <InlineMath math="\lambda_n = \lambda_0/n" />. The fringe width decreases: <InlineMath math="\beta' = \beta/n" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Small-Angle Approximation Breakdown
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Using <InlineMath math="y = m\lambda D/d" /> when <InlineMath math="m" /> is very large (e.g. <InlineMath math="\theta > 20^\circ" />).
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> When angle <InlineMath math="\theta" /> is large, <InlineMath math="\sin\theta \neq \tan\theta \neq y/D" />. One must use the exact condition <InlineMath math="d\sin\theta = m\lambda" /> with <InlineMath math="y = D\tan\theta" />. Maximum possible bright fringe order is <InlineMath math="m_{\max} = \lfloor d/\lambda \rfloor" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 12: MODULE SUMMARY ── */}
      <section className="p-6 rounded-2xl bg-[#080C1F] border border-violet-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Module 04 Synthesis & Key Takeaways
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside">
          <li><strong>Path difference:</strong> Under far-field approximations (<InlineMath math="D \gg d" /> and <InlineMath math="y \ll D" />), <InlineMath math="\Delta \approx \frac{dy}{D}" />.</li>
          <li><strong>Bright fringes:</strong> <InlineMath math="y_m = \frac{m\lambda D}{d}" /> with intensity <InlineMath math="I_{\max} = 4I_0" />.</li>
          <li><strong>Dark fringes:</strong> <InlineMath math="y'_m = \left(m + \frac{1}{2}\right)\frac{\lambda D}{d}" /> with intensity <InlineMath math="I_{\min} = 0" />.</li>
          <li><strong>Fringe width:</strong> <InlineMath math="\beta = \frac{\lambda D}{d}" /> is completely uniform across the paraxial region.</li>
          <li><strong>Transparent sheet:</strong> Shifts pattern rigidly by <InlineMath math="\Delta y = \frac{D}{d}(n-1)t" /> without altering fringe width <InlineMath math="\beta" />.</li>
          <li><strong>Medium immersion:</strong> Fringes compress by <InlineMath math="\beta' = \beta/n" />.</li>
        </ul>
      </section>
    </div>
  );
};
