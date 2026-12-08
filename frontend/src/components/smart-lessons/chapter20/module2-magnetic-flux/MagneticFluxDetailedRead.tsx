import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { MagneticFluxLab } from './MagneticFluxLab';
import { Compass, Lightbulb, AlertTriangle, BookOpen, CheckCircle, Sparkles, Layers, Maximize } from 'lucide-react';

export const MagneticFluxDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto">
      {/* Module Title Banner */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-widest mb-1.5">
          <Compass className="w-4 h-4" />
          <span>Module 02 • Official IISER IAT Syllabus</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
          Magnetic Flux and Flux Linkage
        </h1>
        <p className="text-sm sm:text-base text-slate-400 mt-2">
          Mathematical formulation of magnetic field lines through oriented surfaces, planar area vectors, multi-turn flux linkage, dimensional analysis, and surface integral evaluation in non-uniform fields.
        </p>
      </div>

      {/* Section 01: Physical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h2>Section 01 — Physical Motivation: Piercing an Oriented Surface</h2>
        </div>
        <p>
          To quantify how much magnetic influence enters an electrical circuit, physicists introduce the concept of <strong>magnetic flux</strong>. Consider a simple everyday analogy: imagine catching falling rain with an open picture frame covered by a plastic sheet.
        </p>
        <div className="p-4 rounded-xl bg-slate-900 border-l-4 border-amber-400 text-slate-200 text-sm sm:text-base space-y-1.5">
          <p>
            • If the frame is held horizontally (perpendicular to the vertical rainfall), it intercepts the maximum number of raindrops per second.
          </p>
          <p>
            • If the frame is tilted, fewer raindrops pass through its open aperture.
          </p>
          <p>
            • If the frame is held vertically (parallel to the raindrops), raindrops glide past its edge without piercing its area at all.
          </p>
        </div>
        <p>
          Similarly, magnetic flux measures the total number of magnetic field lines passing perpendicularly through a specified surface area.
        </p>
      </section>

      {/* Section 02: Quantitative Definition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h2>Section 02 — Quantitative Mathematical Definition</h2>
        </div>
        <p>
          Let a flat planar loop of area <InlineMath math="A" /> be immersed in a uniform magnetic field <InlineMath math="\vec{B}" />. We define an <strong>area vector</strong> <InlineMath math="\vec{A} = A\hat{n}" />, where <InlineMath math="\hat{n}" /> is a unit vector pointing perpendicular (normal) to the surface.
        </p>
        <p>
          The magnetic flux <InlineMath math="\Phi_B" /> through the loop is defined mathematically as the scalar dot product:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\Phi_B = \vec{B} \cdot \vec{A} = BA\cos\theta" />
          <p className="text-xs text-slate-400 mt-1">
            where <InlineMath math="B = |\vec{B}|" />, <InlineMath math="A = |\vec{A}|" />, and <InlineMath math="\theta" /> is the angle between the magnetic field vector <InlineMath math="\vec{B}" /> and the area normal vector <InlineMath math="\hat{n}" />.
          </p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          General Surface Integral Formulation
        </h3>
        <p>
          When the magnetic field <InlineMath math="\vec{B}" /> is non-uniform or when the conducting surface <InlineMath math="S" /> is curved, we divide the surface into infinitesimal area elements <InlineMath math="d\vec{A} = \hat{n}\,dA" /> and evaluate the surface integral:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\Phi_B = \iint_S \vec{B} \cdot d\vec{A}" />
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Total Flux Linkage (<InlineMath math="\lambda" />)
        </h3>
        <p>
          When a coil consists of <InlineMath math="N" /> tightly wound planar turns of identical geometry and each turn intercepts the same flux <InlineMath math="\Phi_B" />, the <strong>total flux linkage</strong> <InlineMath math="\lambda" /> (or <InlineMath math="\Phi_{\text{total}}" />) is the sum over all turns:
        </p>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
          <BlockMath math="\lambda = N\Phi_B = NBA\cos\theta" />
          <p className="text-xs text-slate-400 mt-1">
            Unit: <strong>Weber-turns</strong> (dimensionally equivalent to Weber).
          </p>
        </div>
      </section>

      {/* Section 03: Units, Dimensions & Angles */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <h2>Section 03 — Units, Dimensional Analysis &amp; Angle Conventions</h2>
        </div>

        <p>
          The SI unit of magnetic flux is the <strong>Weber (Wb)</strong>, named in honor of Wilhelm Eduard Weber:
        </p>
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl text-xs sm:text-sm text-slate-200 font-mono space-y-1">
          <p>• <InlineMath math="1\text{ Wb} = 1\text{ Tesla} \cdot \text{meter}^2 = 1\text{ T}\cdot\text{m}^2" /></p>
          <p>• In terms of electrical units: <InlineMath math="1\text{ Wb} = 1\text{ Volt} \cdot \text{second} = 1\text{ V}\cdot\text{s}" /></p>
          <p>• In terms of energy and current: <InlineMath math="1\text{ Wb} = 1\text{ Joule / Ampere} = 1\text{ J/A}" /></p>
          <p>• In CGS units: <InlineMath math="1\text{ Wb} = 10^8\text{ Maxwell (Mx)}" /></p>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Dimensional Derivation
        </h3>
        <p className="text-xs sm:text-sm text-slate-300">
          From the Lorentz force equation <InlineMath math="F = qvB \implies [B] = \frac{[F]}{[q][v]} = \frac{[M L T^{-2}]}{[A T][L T^{-1}]} = [M L^0 T^{-2} A^{-1}]" />:
        </p>
        <BlockMath math="[\Phi_B] = [B] \cdot [\text{Area}] = [M T^{-2} A^{-1}] \cdot [L^2] = [M^1 L^2 T^{-2} A^{-1}]" />
        <p className="text-xs text-slate-400">
          Notice that <InlineMath math="[M^1 L^2 T^{-2}]" /> is Energy (<InlineMath math="\text{Joules}" />), confirming that <InlineMath math="[\Phi_B] = [\text{Energy}] / [\text{Current}] = \text{J/A}" />.
        </p>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Angle Conventions: Normal vs. Plane
        </h3>
        <p>
          Pay strict attention to how problem statements phrase the geometry:
        </p>
        <ul className="list-disc list-inside text-xs sm:text-sm space-y-1.5 text-slate-300">
          <li>
            If the problem specifies: <em>"The magnetic field is at an angle <InlineMath math="\alpha" /> to the plane of the coil"</em>, the angle with the area normal is <InlineMath math="\theta = 90^\circ - \alpha" />.
          </li>
          <li>
            The flux formula requires <InlineMath math="\cos\theta = \cos(90^\circ - \alpha) = \sin\alpha" />.
          </li>
          <li>
            If the plane of the coil is <em>perpendicular to <InlineMath math="\vec{B}" /></em>, the area normal <InlineMath math="\hat{n}" /> is <strong>parallel to <InlineMath math="\vec{B}" /></strong> (<InlineMath math="\theta = 0^\circ" />), yielding maximum flux <InlineMath math="\Phi_B = BA" />!
          </li>
        </ul>
      </section>

      {/* Section 04: Orientation Cases & Gauss's Law */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Maximize className="w-5 h-5 text-amber-400" />
          <h2>Section 04 — Orientation Cases &amp; Gauss’s Law for Magnetism</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">CASE 1: θ = 0° (Parallel)</span>
            <p className="text-xs text-slate-300">
              Field aligns with area normal. Maximum positive flux enters the front face:
            </p>
            <div className="font-mono text-xs text-emerald-400">
              <InlineMath math="\Phi_B = +BA" />
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">CASE 2: θ = 90° (In-Plane)</span>
            <p className="text-xs text-slate-300">
              Field runs parallel to the surface. Zero lines pierce through the face:
            </p>
            <div className="font-mono text-xs text-slate-400">
              <InlineMath math="\Phi_B = BA\cos 90^\circ = 0" />
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl space-y-1.5">
            <span className="text-amber-400 font-mono text-xs font-bold block">CASE 3: θ = 180° (Antiparallel)</span>
            <p className="text-xs text-slate-300">
              Field points opposite to chosen normal. Maximum negative flux:
            </p>
            <div className="font-mono text-xs text-rose-400">
              <InlineMath math="\Phi_B = BA\cos 180^\circ = -BA" />
            </div>
          </div>
        </div>

        <h3 className="text-base font-bold text-white font-heading pt-2">
          Open Loops vs. Gauss's Law for Closed Surfaces
        </h3>
        <p>
          Students often ask: <em>"Why does Gauss's law for magnetism state <InlineMath math="\oint \vec{B}\cdot d\vec{A} = 0" />, while electromagnetic induction deals with non-zero flux <InlineMath math="\Phi_B = BA" />?"</em>
        </p>
        <p className="text-xs sm:text-sm text-slate-300 bg-slate-900 p-4 rounded-xl border border-slate-800">
          The resolution lies in the distinction between <strong>closed surfaces</strong> and <strong>open surfaces</strong>. Gauss's law applies to a closed volume (like a balloon or sphere), where every magnetic field line entering must also leave because isolated magnetic monopoles do not exist (<InlineMath math="\nabla \cdot \vec{B} = 0" />). In contrast, electromagnetic induction deals with an <strong>open 2D surface bounded by a 1D conducting perimeter loop</strong>. Magnetic field lines pass through this open window without requiring an enclosed return path, allowing non-zero net flux.
        </p>
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h2>Section 05 — Interactive Laboratory: 3D Magnetic Flux Explorer</h2>
        </div>
        <p className="text-sm text-slate-300">
          Rotate the conducting loop in the 3D-styled projection below. Modify the magnetic field, loop area, and turn count to observe real-time projected areas and the cosine flux curve.
        </p>
        <MagneticFluxLab />
      </section>

      {/* Section 06: Fully Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <CheckCircle className="w-5 h-5 text-amber-400" />
          <h2>Section 06 — Fully Solved Instructional Teaching Examples</h2>
        </div>

        {/* Example 2.1 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 2.1 • Tilted Rectangular Loop
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Foundational • Angle with Plane
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A rectangular conducting coil of dimensions <InlineMath math="20.0\text{ cm} \times 15.0\text{ cm}" /> is positioned in a uniform horizontal magnetic field <InlineMath math="B = 0.60\text{ T}" />. The plane of the coil makes an angle of <InlineMath math="\alpha = 30.0^\circ" /> with the magnetic field lines. Determine the magnetic flux passing through the coil.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Dimensions: <InlineMath math="a = 0.200\text{ m}, \quad b = 0.150\text{ m}" /></p>
            <p>• Area: <InlineMath math="A = a \cdot b = (0.200)(0.150) = 0.0300\text{ m}^2" /></p>
            <p>• Field strength: <InlineMath math="B = 0.60\text{ T}" /></p>
            <p>• Angle of coil's plane with field: <InlineMath math="\alpha = 30.0^\circ" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Identify the governing principle:</strong> The definition of magnetic flux is <InlineMath math="\Phi_B = BA\cos\theta" />, where <InlineMath math="\theta" /> is the angle between the magnetic field vector <InlineMath math="\vec{B}" /> and the area normal <InlineMath math="\hat{n}" />.</p>
            <p><strong>Step 2 — Determine angle with the normal:</strong> Since the area normal is perpendicular to the plane of the coil, <InlineMath math="\theta = 90.0^\circ - \alpha = 90.0^\circ - 30.0^\circ = 60.0^\circ" />.</p>
            <p><strong>Step 3 — Substitute quantities with visible units:</strong></p>
            <BlockMath math="\Phi_B = (0.60\text{ T}) \cdot (0.0300\text{ m}^2) \cdot \cos(60.0^\circ)" />
            <p><strong>Step 4 — Evaluate algebra and arithmetic:</strong></p>
            <BlockMath math="\Phi_B = 0.0180 \cdot 0.500 = 9.00 \times 10^{-3}\text{ Wb} = 9.00\text{ mWb}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The magnetic flux through the tilted coil is <InlineMath math="\Phi_B = 9.00 \times 10^{-3}\text{ Wb}" /> (or <InlineMath math="9.0\text{ mWb}" />).
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Notice that using <InlineMath math="\cos(30^\circ)" /> directly would have incorrectly yielded <InlineMath math="15.6\text{ mWb}" />. Always resolve the angle with respect to the normal vector <InlineMath math="\hat{n}" />!
          </p>
        </div>

        {/* Example 2.2 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 2.2 • Net Flux Change on 180° Flip
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Core • Flux Linkage Inversion
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A flat circular coil with <InlineMath math="N = 50" /> turns and radius <InlineMath math="r = 10.0\text{ cm}" /> is oriented with its area normal parallel to a uniform magnetic field of magnitude <InlineMath math="B = 0.75\text{ T}" />. The coil is suddenly flipped completely upside down by rotating it through <InlineMath math="180.0^\circ" />. Calculate: (a) the initial flux linkage, (b) the final flux linkage, and (c) the magnitude of the net change in total flux linkage.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Number of turns: <InlineMath math="N = 50" /></p>
            <p>• Radius: <InlineMath math="r = 0.100\text{ m}" /></p>
            <p>• Area: <InlineMath math="A = \pi r^2 = \pi (0.100)^2 = 0.0100\pi\text{ m}^2 \approx 0.031416\text{ m}^2" /></p>
            <p>• Field strength: <InlineMath math="B = 0.75\text{ T}" /></p>
            <p>• Initial angle: <InlineMath math="\theta_1 = 0^\circ" />; Final angle: <InlineMath math="\theta_2 = 180^\circ" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Calculate initial flux linkage (<InlineMath math="\lambda_1" />):</strong></p>
            <BlockMath math="\lambda_1 = NBA\cos(0^\circ) = (50)(0.75\text{ T})(0.0100\pi\text{ m}^2)(+1) = +0.375\pi\text{ Wb} \approx +1.1781\text{ Wb}" />
            <p><strong>Step 2 — Calculate final flux linkage (<InlineMath math="\lambda_2" />):</strong></p>
            <BlockMath math="\lambda_2 = NBA\cos(180^\circ) = (50)(0.75\text{ T})(0.0100\pi\text{ m}^2)(-1) = -0.375\pi\text{ Wb} \approx -1.1781\text{ Wb}" />
            <p><strong>Step 3 — Compute net change in flux linkage (<InlineMath math="\Delta\lambda" />):</strong></p>
            <BlockMath math="\Delta\lambda = \lambda_2 - \lambda_1 = (-0.375\pi) - (+0.375\pi) = -0.750\pi\text{ Wb} \approx -2.3562\text{ Wb}" />
            <p><strong>Step 4 — Magnitude of change:</strong> <InlineMath math="|\Delta\lambda| = 2NBA = 2 \times 1.1781 = 2.356\text{ Wb}" />.</p>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The net change in flux linkage is <InlineMath math="|\Delta\lambda| = 2NBA = 0.75\pi\text{ Wb} \approx 2.36\text{ Wb-turns}" />.
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Rotating a coil by <InlineMath math="180^\circ" /> does not merely bring the flux to zero; it completely reverses the polarity, generating twice the flux change of simply withdrawing the coil (<InlineMath math="\Delta\lambda = 2NBA" /> vs <InlineMath math="NBA" />).
          </p>
        </div>

        {/* Example 2.3 */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Instructional Example 2.3 • Flux in a Non-Uniform Field Gradient
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              Advanced • Surface Integral
            </span>
          </div>

          <div className="space-y-2 text-sm text-slate-200">
            <p className="font-semibold text-white">Physical Situation:</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A flat square conducting loop of side length <InlineMath math="L = 0.20\text{ m}" /> lies in the <InlineMath math="xy" />-plane with its edges along the coordinate axes from <InlineMath math="x = 0" /> to <InlineMath math="x = L" /> and <InlineMath math="y = 0" /> to <InlineMath math="y = L" />. A non-uniform perpendicular magnetic field pointing in the <InlineMath math="+z" /> direction varies with position according to <InlineMath math="\vec{B}(x) = B_0 \left(1 + \frac{x}{L}\right) \hat{k}" />, where <InlineMath math="B_0 = 0.50\text{ T}" />. Calculate the total magnetic flux passing through the loop.
            </p>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-850">
            <p className="text-amber-400 font-mono font-bold text-xs uppercase">Given Quantities:</p>
            <p>• Loop side: <InlineMath math="L = 0.20\text{ m}" /></p>
            <p>• Field dependence: <InlineMath math="\vec{B}(x) = B_0 (1 + x/L) \hat{k}" /></p>
            <p>• Constant: <InlineMath math="B_0 = 0.50\text{ T}" /></p>
            <p>• Area element: <InlineMath math="d\vec{A} = dx\,dy\,\hat{k}" /></p>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-300">
            <p><strong>Step 1 — Set up the surface integral:</strong> Since <InlineMath math="\vec{B}" /> depends on <InlineMath math="x" />: <InlineMath math="\Phi_B = \iint_S \vec{B} \cdot d\vec{A} = \int_{y=0}^L \int_{x=0}^L B_0 \left(1 + \frac{x}{L}\right) dx\,dy" />.</p>
            <p><strong>Step 2 — Integrate over <InlineMath math="y" />:</strong> The integrand has no <InlineMath math="y" />-dependence, so <InlineMath math="\int_0^L dy = L" />:</p>
            <BlockMath math="\Phi_B = L \cdot B_0 \int_{0}^L \left(1 + \frac{x}{L}\right) dx" />
            <p><strong>Step 3 — Evaluate the <InlineMath math="x" /> integral:</strong></p>
            <BlockMath math="\int_0^L \left(1 + \frac{x}{L}\right) dx = \left[ x + \frac{x^2}{2L} \right]_0^L = L + \frac{L^2}{2L} = L + \frac{L}{2} = \frac{3}{2}L" />
            <p><strong>Step 4 — Combine and substitute numerical values:</strong></p>
            <BlockMath math="\Phi_B = L \cdot B_0 \cdot \left(\frac{3}{2}L\right) = \frac{3}{2} B_0 L^2 = \frac{3}{2}(0.50\text{ T})(0.20\text{ m})^2 = 0.75 \times 0.040 = 0.030\text{ Wb}" />
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <span className="font-bold block uppercase tracking-wider text-[11px] text-emerald-400">Final Result:</span>
            The total magnetic flux is <InlineMath math="\Phi_B = \frac{3}{2}B_0 L^2 = 0.030\text{ Wb}" /> (or <InlineMath math="30.0\text{ mWb}" />).
          </div>

          <p className="text-xs text-slate-400 italic">
            <strong>Physical Interpretation:</strong> Because the field varies linearly from <InlineMath math="B_0" /> at <InlineMath math="x=0" /> to <InlineMath math="2B_0" /> at <InlineMath math="x=L" />, the average field across the loop is <InlineMath math="B_{\text{avg}} = \frac{B_0 + 2B_0}{2} = 1.5 B_0" />. Multiplying the average field by the area <InlineMath math="L^2" /> yields identical flux (<InlineMath math="1.5 B_0 L^2" />), verifying our calculus result.
          </p>
        </div>
      </section>

      {/* Section 07: Misconceptions and Exam Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-amber-400 font-heading font-bold text-lg sm:text-xl border-b border-slate-800/80 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h2>Section 07 — Common Misconceptions &amp; IISER IAT Conceptual Traps</h2>
        </div>

        <div className="space-y-3">
          <div className="bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-rose-300 font-heading">
              Trap 1: Substituting the angle with the plane instead of the normal
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> The angle <InlineMath math="\theta" /> in <InlineMath math="\Phi_B = BA\cos\theta" /> is between <InlineMath math="\vec{B}" /> and the area normal <InlineMath math="\hat{n}" />. If a problem states: <em>"The plane of the loop is parallel to the magnetic field"</em>, then <InlineMath math="\theta = 90^\circ" />, so <InlineMath math="\Phi_B = 0" />!
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-amber-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-amber-300 font-heading">
              Trap 2: Treating magnetic flux as a vector quantity
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> Magnetic flux <InlineMath math="\Phi_B" /> is a scalar resulting from a dot product. Although it has a sign (<InlineMath math="+" /> or <InlineMath math="-" />) based on orientation relative to the chosen normal, it has no spatial direction.
            </p>
          </div>

          <div className="bg-slate-900 border-l-4 border-cyan-500 p-4 rounded-r-xl space-y-1">
            <h4 className="text-sm font-bold text-cyan-300 font-heading">
              Trap 3: Forgetting the turn multiplier in flux linkage
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Correction:</strong> The flux through a single turn is <InlineMath math="\Phi_B = BA\cos\theta" />, but the total flux linked through an <InlineMath math="N" />-turn coil is <InlineMath math="\lambda = N\Phi_B" />. In Faraday's law, the induced EMF is proportional to <InlineMath math="N" /> because every turn links the magnetic flux.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Synthesis */}
      <section className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Module 02 Master Synthesis
        </h3>
        <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Magnetic flux <InlineMath math="\Phi_B = \vec{B} \cdot \vec{A} = BA\cos\theta" /> measures magnetic field lines penetrating an oriented surface.</li>
          <li>The angle <InlineMath math="\theta" /> is measured from the surface normal <InlineMath math="\hat{n}" />, not the physical plane of the coil.</li>
          <li>For an <InlineMath math="N" />-turn tightly wound coil, total flux linkage is <InlineMath math="\lambda = N\Phi_B = NBA\cos\theta" />.</li>
          <li>The SI unit is the Weber (<InlineMath math="1\text{ Wb} = 1\text{ T}\cdot\text{m}^2 = 1\text{ V}\cdot\text{s}" />), with dimensions <InlineMath math="[M^1 L^2 T^{-2} A^{-1}]" />.</li>
          <li>Flipping a coil by <InlineMath math="180^\circ" /> in a field yields <InlineMath math="|\Delta\Phi_B| = 2BA" /> and <InlineMath math="|\Delta\lambda| = 2NBA" />.</li>
        </ul>
      </section>
    </article>
  );
};
