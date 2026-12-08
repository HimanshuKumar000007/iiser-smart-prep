import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { SingleSlitDiffractionLab } from './SingleSlitDiffractionLab';

export const SingleSlitDiffractionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-indigo-950/40 border border-rose-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 05 • Aperture Optics & Limits</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Diffraction of Light — Single-Slit Fraunhofer Diffraction and Intensity Patterns
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Uncover the physics of light bending around obstacles. Derive the condition for single-slit diffraction minima, calculate the double-width central maximum, understand the rapid decay of sinc² secondary peaks, and compare the fundamental mechanisms of interference and diffraction.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL MOTIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Motivation — Why Does Light Spread into Geometric Shadows?
        </h2>
        <p>
          According to rectilinear propagation in geometrical ray optics, when parallel light passes through a rectangular slit of width <InlineMath math="a" />, it should cast a sharp rectangular patch of light of identical width <InlineMath math="a" /> on a screen placed behind it.
        </p>
        <p>
          In reality, when the slit width <InlineMath math="a" /> is made very small (comparable to the wavelength of light, <InlineMath math="a \sim 0.1\text{ mm}" />), the light spreads out significantly into the region of geometric shadow, illuminating an area much wider than the slit itself.
        </p>
        <div className="p-4 rounded-xl bg-rose-950/20 border-l-4 border-rose-400 text-sm text-rose-100 font-medium">
          <strong>Definition of Diffraction:</strong> The phenomenon of the bending of light waves around the sharp edges of an obstacle or narrow aperture and its subsequent spreading into the region of geometrical shadow is termed <strong>diffraction</strong>.
        </div>
        <p>
          Diffraction is an intrinsic property of all wave phenomena. Sound waves (<InlineMath math="\lambda \sim 1\text{ m}" />) easily bend around doorway corners because door openings are comparable to sound wavelengths. Light waves (<InlineMath math="\lambda \sim 500\text{ nm}" />) require microscopic slits or razor edges to display readily observable diffraction effects.
        </p>
      </section>

      {/* ── SECTION 02: HUYGENS-FRESNEL VIEW ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Diffraction as the Continuous Interference of Secondary Wavelets
        </h2>
        <p>
          How does wave theory explain diffraction? While <strong>interference</strong> in YDSE deals with the superposition of waves originating from two discrete pinhole slits, <strong>diffraction</strong> arises from the <strong>continuous superposition of infinitely many secondary wavelets originating from different portions of the very same aperture</strong>!
        </p>
        <p>
          According to the Huygens-Fresnel principle, when a plane wavefront reaches the slit of width <InlineMath math="a" />, every single point across the exposed wavefront acts as a secondary source emitting spherical wavelets. These wavelets travel toward the screen in various directions and interfere with one another.
        </p>
      </section>

      {/* ── SECTION 03: SINGLE-SLIT FRAUNHOFER GEOMETRY ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fraunhofer Single-Slit Experimental Setup
        </h2>
        <p>
          In <strong>Fraunhofer diffraction</strong>, the source of light and the observation screen are effectively at infinite distances from the diffracting aperture (achieved practically using a parallel collimated laser beam or convex lenses):
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
          <li>A monochromatic plane wave of wavelength <InlineMath math="\lambda" /> illuminates a single rectangular slit <InlineMath math="AB" /> of width <InlineMath math="a" />.</li>
          <li>A lens focuses all parallel diffracted rays inclined at angle <InlineMath math="\theta" /> onto a point <InlineMath math="P" /> on a viewing screen placed at distance <InlineMath math="D" /> in the focal plane.</li>
          <li>For diffracted rays traveling undeviated at <InlineMath math="\theta = 0" />, all wavelets arrive at central point <InlineMath math="O" /> with zero path difference, forming the bright <strong>Central Maximum</strong>.</li>
        </ul>
      </section>

      {/* ── SECTION 04: DERIVATION OF MINIMA CONDITION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Derivation of the Condition for Diffraction Minima
        </h2>
        <p>
          Consider diffracted rays leaving the slit at an angle <InlineMath math="\theta" /> relative to the forward direction. The total optical path difference between the wavelets leaving the extreme top edge <InlineMath math="A" /> and bottom edge <InlineMath math="B" /> of the slit is:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\Delta_{\text{extreme}} = a \sin\theta" />
        </div>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-3">
          <h4 className="text-sm font-bold text-rose-300 font-heading">
            Zone Pairing Proof for the First Minimum (<InlineMath math="m = 1" />):
          </h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Suppose the angle <InlineMath math="\theta" /> is such that the path difference between the extreme edges is exactly one wavelength:
              <BlockMath math="a \sin\theta = \lambda" />
            </li>
            <li>
              Mentally divide the slit of width <InlineMath math="a" /> into <strong>two equal halves</strong>, each of width <InlineMath math="a/2" />: the upper half (<InlineMath math="0 \text{ to } a/2" />) and the lower half (<InlineMath math="a/2 \text{ to } a" />).
            </li>
            <li>
              For every point in the upper half (e.g. point <InlineMath math="A" /> at the top), there exists a corresponding point in the lower half (at <InlineMath math="A + a/2" />) separated by distance <InlineMath math="a/2" />.
            </li>
            <li>
              The path difference between rays from these corresponding paired points is:
              <BlockMath math="\Delta_{\text{pair}} = \frac{a}{2} \sin\theta = \frac{a\sin\theta}{2} = \frac{\lambda}{2}" />
            </li>
            <li>
              A path difference of <InlineMath math="\lambda/2" /> corresponds precisely to a <strong>phase difference of <InlineMath math="\pi" /> radians (<InlineMath math="180^\circ" />)</strong>!
            </li>
            <li>
              Consequently, wavelets from every point in the upper half interfere destructively with the wavelets from the corresponding point in the lower half. The wavelets cancel each other in pairs, resulting in <strong>total zero intensity (First Minimum)</strong>!
            </li>
          </ol>
        </div>

        <p>
          Generalizing this pairing argument: for the <InlineMath math="m" />-th minimum, the slit is divided into <InlineMath math="2m" /> equal strips, each of width <InlineMath math="a/(2m)" />. Adjacent strips cancel each other pairwise. Hence, the general <strong>Condition for Single-Slit Minima</strong> is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-rose-500/40 text-center font-mono text-base font-bold text-rose-300">
          <BlockMath math="\boxed{a \sin\theta = m\lambda \quad (m = \pm 1, \pm 2, \pm 3, \dots)}" />
        </div>
        <p className="text-xs text-rose-300/80 italic text-center">
          Note: <InlineMath math="m = 0" /> is excluded because at <InlineMath math="\theta = 0" />, <InlineMath math="a\sin\theta = 0" />, which is the central bright maximum!
        </p>
      </section>

      {/* ── SECTION 05: CENTRAL MAXIMUM WIDTH ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Angular and Linear Width of the Central Maximum
        </h2>
        <p>
          The central bright maximum extends from the first minimum on one side (<InlineMath math="m = +1" />) to the first minimum on the opposite side (<InlineMath math="m = -1" />).
        </p>
        <p>
          For small angles (<InlineMath math="\sin\theta \approx \theta" /> in radians):
        </p>
        <BlockMath math="a \theta_1 = \lambda \implies \theta_1 \approx \frac{\lambda}{a} \quad (\text{Angular half-width})" />
        <p>
          The total <strong>angular width</strong> of the central maximum is:
        </p>
        <BlockMath math="2\theta_1 \approx \frac{2\lambda}{a}" />
        <p>
          If the screen is at distance <InlineMath math="D" /> from the slit, the linear distance from the center to the first minimum is <InlineMath math="y_1 = D \tan\theta_1 \approx D\theta_1 = \frac{\lambda D}{a}" />.
        </p>
        <p>
          Therefore, the total <strong>linear width of the central maximum</strong> on the screen is:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-rose-500/40 text-center font-mono text-base font-bold text-rose-300">
          <BlockMath math="\boxed{W_{\text{central}} \approx \frac{2\lambda D}{a} = 2\beta_{\text{diff}}}" />
        </div>
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 text-xs sm:text-sm space-y-1.5">
          <span className="font-bold text-amber-400 block font-heading">Key Observations:</span>
          <p>• The central maximum is <strong>twice as wide</strong> as any secondary maximum (<InlineMath math="W_{\text{central}} = 2\beta_{\text{diff}}" /> where <InlineMath math="\beta_{\text{diff}} = \frac{\lambda D}{a}" />).</p>
          <p>• <strong>Inverse Width Law:</strong> As slit width <InlineMath math="a" /> decreases, the central maximum spreads out wider (<InlineMath math="W \propto 1/a" />)!</p>
        </div>
      </section>

      {/* ── SECTION 06: INTENSITY PROFILE SINC² ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Intensity Distribution — The Sinc² Profile
        </h2>
        <p>
          Summing secondary wavelets across the aperture using calculus yields the exact Fraunhofer diffraction intensity profile:
        </p>
        <div className="p-4 rounded-xl bg-black/40 border border-rose-500/40 text-center font-mono">
          <BlockMath math="\boxed{I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2, \quad \alpha = \frac{\pi a \sin\theta}{\lambda}}" />
        </div>
        <p className="text-xs sm:text-sm text-slate-300">
          Here, <InlineMath math="\alpha" /> represents half the total phase difference between wavelets from the extreme edges of the slit.
        </p>
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-2 text-xs sm:text-sm">
          <span className="font-bold text-rose-400 uppercase tracking-wider block font-heading">
            Decay of Secondary Maxima:
          </span>
          <ul className="space-y-1.5 list-disc list-inside text-slate-300">
            <li><strong>Central Maximum (<InlineMath math="\alpha \to 0" />):</strong> By L'Hôpital's rule, <InlineMath math="\lim_{\alpha\to 0}\frac{\sin\alpha}{\alpha} = 1 \implies I = I_0" /> (<InlineMath math="100\%" />).</li>
            <li><strong>1st Secondary Maximum (<InlineMath math="\alpha \approx 1.43\pi \approx 3\pi/2" />):</strong> <InlineMath math="I_1 \approx I_0 \left(\frac{1}{3\pi/2}\right)^2 = I_0 \frac{4}{9\pi^2} \approx \frac{I_0}{22.2} \approx 4.5\%" /> of <InlineMath math="I_0" />.</li>
            <li><strong>2nd Secondary Maximum (<InlineMath math="\alpha \approx 2.46\pi \approx 5\pi/2" />):</strong> <InlineMath math="I_2 \approx I_0 \left(\frac{1}{5\pi/2}\right)^2 = I_0 \frac{4}{25\pi^2} \approx \frac{I_0}{61.7} \approx 1.6\%" /> of <InlineMath math="I_0" />.</li>
          </ul>
        </div>
      </section>

      {/* ── SECTION 07: INTERFERENCE VS DIFFRACTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Comprehensive Comparison: Interference vs. Diffraction
        </h2>
        <div className="overflow-x-auto p-4 rounded-2xl bg-[#080C1F] border border-white/10">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-rose-400">
                <th className="py-2 pr-4">Feature</th>
                <th className="py-2 pr-4">Interference (YDSE)</th>
                <th className="py-2">Diffraction (Single Slit)</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 divide-y divide-white/5">
              <tr>
                <td className="py-2 font-bold text-white">Physical Origin</td>
                <td className="py-2">Superposition of waves from two discrete slits</td>
                <td className="py-2">Superposition of wavelets from different parts of the same aperture</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Fringe Width</td>
                <td className="py-2">All fringes have equal uniform width <InlineMath math="\beta = \lambda D/d" /></td>
                <td className="py-2">Central maximum is double width (<InlineMath math="2\lambda D/a" />); side fringes half width</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Intensity Distribution</td>
                <td className="py-2">All bright fringes are equally intense (<InlineMath math="4I_0" />)</td>
                <td className="py-2">Central peak is intense; secondary peaks decay rapidly (<InlineMath math="4.5\%, 1.6\%" />)</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Dark Regions</td>
                <td className="py-2">Dark fringes are completely black (<InlineMath math="I_{\min} = 0" />)</td>
                <td className="py-2">Minima are zero, but flanked by very dim maxima</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Condition for Minima</td>
                <td className="py-2"><InlineMath math="d\sin\theta = (m + 1/2)\lambda" /></td>
                <td className="py-2"><InlineMath math="a\sin\theta = m\lambda \quad (m \neq 0)" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 08: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Single-Slit Diffraction Engine
        </h2>
        <p className="text-sm text-slate-300">
          Adjust slit width and wavelength. Watch the central maximum expand as the slit narrows and observe the sinc² mathematical profile in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <SingleSlitDiffractionLab />
      </section>

      {/* ── SECTION 09: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples
        </h2>

        {/* Example 5.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">
              Example 5.1 • Angular Half-Width & Linear Width of Central Maximum
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Light of wavelength <InlineMath math="600\text{ nm}" /> is incident normally on a slit of width <InlineMath math="0.20\text{ mm}" />. The diffraction pattern is observed on a screen placed <InlineMath math="2.0\text{ m}" /> away from the slit.
              <br />(a) Find the angular half-width of the central maximum in degrees.
              <br />(b) Calculate the linear width of the central maximum on the screen in millimeters.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-rose-400 font-bold block">Given Data:</span>
              <p>• Wavelength: <InlineMath math="\lambda = 600\text{ nm} = 6.0 \times 10^{-7}\text{ m}" /></p>
              <p>• Slit width: <InlineMath math="a = 0.20\text{ mm} = 2.0 \times 10^{-4}\text{ m}" /></p>
              <p>• Screen distance: <InlineMath math="D = 2.0\text{ m}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Angular Half-Width:</strong> The first minimum occurs where <InlineMath math="a \sin\theta_1 = \lambda \implies \theta_1 \approx \frac{\lambda}{a}" />:</p>
              <BlockMath math="\theta_1 = \frac{6.0 \times 10^{-7}\text{ m}}{2.0 \times 10^{-4}\text{ m}} = 3.0 \times 10^{-3}\text{ radians}" />
              <BlockMath math="\theta_1(\text{deg}) = 3.0 \times 10^{-3} \times \frac{180^\circ}{\pi} \approx 0.172^\circ" />

              <p><strong>Step 2 — Linear Width of Central Maximum:</strong></p>
              <BlockMath math="W_{\text{central}} = \frac{2\lambda D}{a} = 2 \times \theta_1 \times D = 2 \times (3.0 \times 10^{-3}\text{ rad}) \times 2.0\text{ m} = 1.2 \times 10^{-2}\text{ m} = 12.0\text{ mm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\theta_1 = 3.0\text{ mrad} = 0.172^\circ, \quad W_{\text{central}} = 12.0\text{ mm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The central maximum spans <InlineMath math="12.0\text{ mm}" /> across the center of the screen, while each subsequent secondary maximum is exactly half as wide (<InlineMath math="6.0\text{ mm}" />).
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 5.2 • Slit Width Threshold for Geometric Spreading
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Ray vs Wave Boundary
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> For what slit width <InlineMath math="a" /> will the first minimum in Fraunhofer diffraction for light of wavelength <InlineMath math="\lambda = 500\text{ nm}" /> occur at an angle of <InlineMath math="30.0^\circ" />? What would happen if the slit width were made equal to <InlineMath math="500\text{ nm}" />?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Data:</span>
              <p>• Wavelength: <InlineMath math="\lambda = 500\text{ nm} = 5.0 \times 10^{-7}\text{ m}" /></p>
              <p>• Target angle for 1st minimum: <InlineMath math="\theta_1 = 30.0^\circ" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Exact Diffraction Minima Condition:</strong></p>
              <BlockMath math="a \sin\theta_1 = \lambda \implies a = \frac{\lambda}{\sin\theta_1} = \frac{500\text{ nm}}{\sin(30.0^\circ)} = \frac{500\text{ nm}}{0.500} = 1000\text{ nm} = 1.0\text{ }\mu\text{m}" />

              <p><strong>Step 2 — Case where <InlineMath math="a = \lambda = 500\text{ nm}" />:</strong></p>
              <BlockMath math="\sin\theta_1 = \frac{\lambda}{a} = \frac{500\text{ nm}}{500\text{ nm}} = 1.0 \implies \theta_1 = 90^\circ" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="a = 1.0\text{ }\mu\text{m}; \quad \text{When } a = \lambda, \quad \theta_1 = 90^\circ" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> When the slit width equals the wavelength (<InlineMath math="a = \lambda" />), the first minimum occurs at <InlineMath math="90^\circ" />. The central maximum expands to fill the entire forward hemisphere (<InlineMath math="180^\circ" />), turning the slit into an isotropic cylindrical wave source!
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 5.3 • Double Slit Modulated by Single-Slit Diffraction Envelope
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              IISER Level Advanced
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> In a double-slit experiment, each slit has a finite width of <InlineMath math="a = 0.08\text{ mm}" /> and their centers are separated by <InlineMath math="d = 0.40\text{ mm}" />. How many bright interference fringes lie completely within the central maximum of the single-slit diffraction envelope?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Slit separation: <InlineMath math="d = 0.40\text{ mm}" /></p>
              <p>• Slit width: <InlineMath math="a = 0.08\text{ mm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Understand Missing Orders:</strong> The central maximum of the diffraction envelope extends from <InlineMath math="-\theta_1" /> to <InlineMath math="+\theta_1" /> where <InlineMath math="\theta_1 = \lambda/a" />.</p>
              <p>The angular width of one YDSE interference fringe is <InlineMath math="\theta_{\text{int}} = \lambda/d" />.</p>

              <p><strong>Step 2 — Calculate Number of Fringes:</strong></p>
              <BlockMath math="N = \frac{2\theta_1}{\theta_{\text{int}}} = \frac{2(\lambda / a)}{\lambda / d} = 2 \left(\frac{d}{a}\right) = 2 \left(\frac{0.40\text{ mm}}{0.08\text{ mm}}\right) = 2 \times 5 = 10" />
              <p>Specifically, the 5th interference bright fringe occurs at <InlineMath math="\theta = 5\lambda/d = 5\lambda/(5a) = \lambda/a" />, which exactly coincides with the first diffraction minimum (<InlineMath math="I = 0" />). This is a <strong>missing order</strong>. Thus, the fringes within the central maximum are: central bright (<InlineMath math="m=0" />) plus 4 on each side (<InlineMath math="m = \pm 1, \pm 2, \pm 3, \pm 4" />):</p>
              <BlockMath math="N_{\text{observed}} = 1 + 2 \times 4 = 9\text{ bright fringes}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="N = 9\text{ bright fringes observed in central diffraction maximum}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The 5th interference fringe cannot be observed because zero light energy is transmitted at the first diffraction minimum angle. The single-slit diffraction pattern forms an envelope that modulates the amplitude of the double-slit interference fringes!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: COMMON TRAPS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 10</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Common Conceptual Traps & Pitfalls in Diffraction
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: Confusing Minima Conditions with YDSE
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Thinking <InlineMath math="a\sin\theta = m\lambda" /> gives bright maxima because in YDSE <InlineMath math="d\sin\theta = m\lambda" /> is bright.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> In single-slit diffraction, <InlineMath math="a\sin\theta = m\lambda" /> is the condition for <strong>MINIMA (DARKNESS)</strong> due to pairwise zone cancellation!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Slit Width vs. Pattern Width
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming a narrower slit produces a narrower bright spot on the screen.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Diffraction follows an inverse relation: <InlineMath math="W_{\text{central}} \propto 1/a" />. A narrower slit causes light wavelets to spread over a <strong>wider</strong> angle!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Treating Secondary Maxima as Uniform
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming all bright diffraction bands have equal intensity like YDSE fringes.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> In single-slit diffraction, side peaks decay precipitously according to the <InlineMath math="\text{sinc}^2" /> profile: the 1st secondary peak is only <InlineMath math="4.5\%" /> of the central peak.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Missing the Double Central Width
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Writing <InlineMath math="W_{\text{central}} = \lambda D/a" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> The central maximum spans from <InlineMath math="-\lambda/a" /> to <InlineMath math="+\lambda/a" />. Its total width is strictly <InlineMath math="\frac{2\lambda D}{a}" />, exactly twice the width of secondary maxima!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 11: MODULE SUMMARY ── */}
      <section className="p-6 rounded-2xl bg-[#080C1F] border border-rose-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Module 05 Synthesis & Key Takeaways
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside">
          <li><strong>Diffraction</strong> is the bending and spreading of waves around obstacles and aperture boundaries into geometric shadows.</li>
          <li><strong>Minima condition:</strong> <InlineMath math="a\sin\theta = m\lambda" /> for integers <InlineMath math="m = \pm 1, \pm 2, \dots" /> (dividing slit into <InlineMath math="2m" /> pairwise cancelling zones).</li>
          <li><strong>Central maximum:</strong> Has total angular width <InlineMath math="2\lambda/a" /> and linear width on screen <InlineMath math="W_{\text{central}} \approx \frac{2\lambda D}{a}" /> (twice the width of secondary maxima).</li>
          <li><strong>Intensity profile:</strong> <InlineMath math="I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2" /> where <InlineMath math="\alpha = \frac{\pi a\sin\theta}{\lambda}" />. Secondary maxima drop rapidly to <InlineMath math="4.5\%" /> and <InlineMath math="1.6\%" />.</li>
        </ul>
      </section>
    </div>
  );
};
