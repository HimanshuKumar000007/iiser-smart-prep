import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { HuygensWavefrontLab } from './HuygensWavefrontLab';

export const HuygensWavefrontDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-cyan-950/40 via-slate-900 to-indigo-950/40 border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 01 • Wave Optics Foundation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Huygens' Principle — Wavefront Propagation and the Wave Nature of Light
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Transition from the rectilinear ray approximation of geometrical optics to the profound physical reality of light as a propagating electromagnetic wavefront. Discover how Christiaan Huygens' secondary wavelet construction provides the geometrical mechanism behind wave propagation, reflection, and refraction.
        </p>
      </div>

      {/* ── SECTION 01: WHY LIGHT MUST BE UNDERSTOOD AS A WAVE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Why Light Must Be Understood as a Wave
        </h2>
        <p>
          In geometrical optics, light is modeled as rays traveling along straight-line paths in homogeneous media. This rectilinear ray approximation successfully explains shadow formation, pinhole cameras, mirror reflection, and lens refraction whenever the apertures and obstacles involved are vastly larger than the wavelength of light (<InlineMath math="d \gg \lambda" />).
        </p>
        <p>
          However, when light encounters obstacles or pinholes whose dimensions approach the order of its wavelength (<InlineMath math="d \sim \lambda \approx 400 - 700\text{ nm}" />), rectilinear propagation collapses. Light bends into geometric shadow regions (<strong>diffraction</strong>), combines to produce alternating bright and dark patterns of zero energy and quadrupled energy (<strong>interference</strong>), and exhibits distinct polarization preferences (<strong>transverse oscillations</strong>). Newton's corpuscular (particle) theory could not explain why two intersecting beams of light pass through each other without scattering or why light slows down when entering an optically denser medium.
        </p>
        <div className="p-4 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-cyan-300 font-heading">The Fundamental Wave Relation:</div>
          <p>
            An optical wave oscillates in space and time. Its propagation speed <InlineMath math="v" />, temporal frequency <InlineMath math="f" />, angular frequency <InlineMath math="\omega = 2\pi f" />, wavelength <InlineMath math="\lambda" />, and spatial wavenumber <InlineMath math="k = 2\pi/\lambda" /> satisfy:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
            <BlockMath math="\boxed{v = f\lambda = \frac{\omega}{k}}" />
          </div>
          <p className="text-slate-300">
            In vacuum, <InlineMath math="v = c \approx 3.00 \times 10^8\text{ m/s}" />. In any dielectric medium of absolute refractive index <InlineMath math="n" />, the speed slows to <InlineMath math="v = c/n" />. The oscillation frequency <InlineMath math="f" /> is an invariant fingerprint of the emitting atomic source and never changes across interfaces.
          </p>
        </div>
      </section>

      {/* ── SECTION 02: MEANING AND GEOMETRY OF A WAVEFRONT ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Meaning and Geometry of a Wavefront
        </h2>
        <p>
          When a disturbance propagates away from an oscillating source, it sets adjacent particles or electromagnetic field vectors into harmonic oscillation. A <strong>wavefront</strong> is defined as:
        </p>
        <div className="p-4 rounded-xl bg-cyan-950/20 border-l-4 border-cyan-400 text-sm text-cyan-100 font-medium">
          <strong>Rigorous Definition:</strong> A wavefront is the locus of all adjacent points in a medium that oscillate with the exact same phase at any given instant of time.
        </div>
        <p>
          Because every point on a wavefront has identical phase, the phase difference between any two points lying on the same wavefront is zero (<InlineMath math="\Delta \phi = 0" />).
        </p>

        {/* 3 Wavefront Geometries Visual Diagram */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <h3 className="text-base font-bold text-white font-heading">
            Three Canonical Wavefront Geometries
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {/* Spherical */}
            <div className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-2 text-center">
              <span className="font-bold text-cyan-400 uppercase tracking-wider block">1. Spherical Wavefront</span>
              <svg viewBox="0 0 120 100" className="w-full max-h-24 mx-auto">
                <circle cx="60" cy="50" r="4" fill="#f43f5e" />
                <circle cx="60" cy="50" r="20" fill="none" stroke="#06b6d4" strokeWidth="1" strokeOpacity="0.4" />
                <circle cx="60" cy="50" r="35" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeOpacity="0.7" />
                <circle cx="60" cy="50" r="46" fill="none" stroke="#06b6d4" strokeWidth="2" />
                <line x1="60" y1="50" x2="95" y2="15" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="2,2" />
                <polygon points="95,15 88,17 91,22" fill="#f59e0b" />
                <line x1="60" y1="50" x2="95" y2="85" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="2,2" />
                <polygon points="95,85 91,78 88,83" fill="#f59e0b" />
              </svg>
              <p className="text-slate-300">
                <strong>Origin:</strong> Point source radiating isotropically in 3D.
              </p>
              <p className="text-slate-400">
                Amplitude <InlineMath math="A \propto 1/r" /> and intensity <InlineMath math="I \propto 1/r^2" />.
              </p>
            </div>

            {/* Cylindrical */}
            <div className="p-4 rounded-xl bg-black/40 border border-violet-500/20 space-y-2 text-center">
              <span className="font-bold text-violet-400 uppercase tracking-wider block">2. Cylindrical Wavefront</span>
              <svg viewBox="0 0 120 100" className="w-full max-h-24 mx-auto">
                <line x1="60" y1="15" x2="60" y2="85" stroke="#f43f5e" strokeWidth="3" />
                <ellipse cx="60" cy="20" rx="20" ry="7" fill="none" stroke="#a78bfa" strokeWidth="1.2" />
                <ellipse cx="60" cy="80" rx="20" ry="7" fill="none" stroke="#a78bfa" strokeWidth="1.2" />
                <line x1="40" y1="20" x2="40" y2="80" stroke="#a78bfa" strokeWidth="1.2" />
                <line x1="80" y1="20" x2="80" y2="80" stroke="#a78bfa" strokeWidth="1.2" />
                <ellipse cx="60" cy="20" rx="35" ry="11" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.7" />
                <ellipse cx="60" cy="80" rx="35" ry="11" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.7" />
                <line x1="25" y1="20" x2="25" y2="80" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.7" />
                <line x1="95" y1="20" x2="95" y2="80" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.7" />
              </svg>
              <p className="text-slate-300">
                <strong>Origin:</strong> Extended linear slit or straight filament.
              </p>
              <p className="text-slate-400">
                Amplitude <InlineMath math="A \propto 1/\sqrt{r}" /> and intensity <InlineMath math="I \propto 1/r" />.
              </p>
            </div>

            {/* Plane */}
            <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 space-y-2 text-center">
              <span className="font-bold text-emerald-400 uppercase tracking-wider block">3. Plane Wavefront</span>
              <svg viewBox="0 0 120 100" className="w-full max-h-24 mx-auto">
                <line x1="30" y1="15" x2="30" y2="85" stroke="#10b981" strokeWidth="1.5" />
                <line x1="60" y1="15" x2="60" y2="85" stroke="#10b981" strokeWidth="1.5" />
                <line x1="90" y1="15" x2="90" y2="85" stroke="#10b981" strokeWidth="2" />
                <line x1="20" y1="35" x2="105" y2="35" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" />
                <polygon points="105,35 98,32 98,38" fill="#f59e0b" />
                <line x1="20" y1="65" x2="105" y2="65" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2" />
                <polygon points="105,65 98,62 98,68" fill="#f59e0b" />
              </svg>
              <p className="text-slate-300">
                <strong>Origin:</strong> Distant source (<InlineMath math="r \to \infty" />) or collimated parallel beam.
              </p>
              <p className="text-slate-400">
                Amplitude <InlineMath math="A = \text{const}" /> and intensity <InlineMath math="I = \text{const}" />.
              </p>
            </div>
          </div>
        </div>

        <p>
          <strong>The Ray-Wavefront Orthogonality Principle:</strong> In an isotropic medium (where light velocity is identical in all spatial directions), <strong>rays of light are everywhere strictly normal (perpendicular) to the wavefront</strong>. The ray arrow indicates the local direction of energy flow (Poynting vector <InlineMath math="\vec{S} = \frac{1}{\mu_0}\vec{E}\times\vec{B}" />).
        </p>
      </section>

      {/* ── SECTION 03: HUYGENS' PRINCIPLE ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Huygens' Principle — The Secondary Wavelet Postulate
        </h2>
        <p>
          In 1678, Dutch physicist Christiaan Huygens formulated a revolutionary geometrical technique to predict the future position and shape of any propagating wave:
        </p>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-3">
          <h4 className="text-sm font-bold text-cyan-300 font-heading">The Dual Postulates of Huygens' Principle:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              <strong>Secondary Sources:</strong> Every point on a primary wavefront acts as a fresh source of secondary spherical wavelets, spreading out in all forward directions with the speed of light in that medium (<InlineMath math="v" />).
            </li>
            <li>
              <strong>Envelope Construction:</strong> If a primary wavefront <InlineMath math="W_1" /> exists at time <InlineMath math="t = 0" />, then after an elapsed time interval <InlineMath math="\Delta t" />, each secondary source emits a spherical wavelet of radius:
              <div className="p-2.5 my-2 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
                <BlockMath math="\boxed{r = v\Delta t}" />
              </div>
              The <strong>forward envelope</strong> (the surface tangent to all these expanding secondary wavelets) gives the exact new position and shape of the wavefront <InlineMath math="W_2" /> at time <InlineMath math="t + \Delta t" />.
            </li>
          </ol>
        </div>

        <p>
          <strong>Why is there no backward wave?</strong> Huygens' original postulate had a theoretical deficiency: the secondary wavelets are spherical, so an envelope could also be drawn backwards toward the source! French physicist Augustin-Jean Fresnel and later Gustav Kirchhoff resolved this by introducing an <strong>obliquity factor</strong> (direction factor):
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono text-xs sm:text-sm">
          <InlineMath math="K(\theta) = \frac{1 + \cos\theta}{2}" />
        </div>
        <p className="text-xs text-slate-400">
          In the forward direction (<InlineMath math="\theta = 0^\circ" />), <InlineMath math="K(0) = (1+1)/2 = 1" /> (maximum amplitude). In the backward direction (<InlineMath math="\theta = 180^\circ" />), <InlineMath math="K(180^\circ) = (1-1)/2 = 0" />, rigorously proving that no physical wave propagates backwards.
        </p>
      </section>

      {/* ── SECTION 04: PROPAGATION OF PLANE AND SPHERICAL WAVEFRONTS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Propagation of Plane and Spherical Wavefronts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="font-bold text-cyan-400 uppercase tracking-wider block">Propagation of a Plane Wavefront</span>
            <p className="text-slate-300">
              Consider a plane wavefront <InlineMath math="AB" /> translating through a homogeneous medium. Select points <InlineMath math="1, 2, 3, \dots" /> along <InlineMath math="AB" />. After time <InlineMath math="\Delta t" />, each emits a wavelet of radius <InlineMath math="r = v\Delta t" />.
            </p>
            <p className="text-slate-300">
              Drawing spheres of radius <InlineMath math="r" /> centered at each point, the forward plane tangent to all spheres is a new plane surface <InlineMath math="A'B'" /> parallel to <InlineMath math="AB" /> at perpendicular distance <InlineMath math="v\Delta t" />. Thus, a plane wavefront remains plane as it propagates through a uniform medium.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <span className="font-bold text-emerald-400 uppercase tracking-wider block">Propagation of a Spherical Wavefront</span>
            <p className="text-slate-300">
              Consider a spherical wavefront <InlineMath math="S_1" /> of radius <InlineMath math="R_1" /> centered at point source <InlineMath math="O" />. Each point on <InlineMath math="S_1" /> acts as a secondary source emitting wavelets of radius <InlineMath math="r = v\Delta t" />.
            </p>
            <p className="text-slate-300">
              The forward envelope tangent to all wavelets is a concentric sphere <InlineMath math="S_2" /> of radius <InlineMath math="R_2 = R_1 + v\Delta t" /> centered at <InlineMath math="O" />. Thus, spherical waves expand radially outwards with the rays radiating uniformly along radii of the spheres.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Huygens' Wavefront Simulator
        </h2>
        <p className="text-sm text-slate-300">
          Interact with time elapsed, wave speed, and wavelet density. Switch between plane, spherical, and cylindrical wavefronts to observe secondary wavelet synthesis in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <HuygensWavefrontLab />
      </section>

      {/* ── SECTION 06: IMPORTANT SCIENTIFIC CONNECTIONS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Lightbulb className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Foundational Scientific Connections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-amber-400 block font-heading">1. Wavefronts and Lens Refraction</span>
            <p className="text-slate-300">
              When a plane wavefront strikes a convex lens, the center is thicker than the edges. Because light travels slower in glass than air (<InlineMath math="v = c/n" />), the central portion is delayed relative to the periphery. The emerging wavefront becomes <strong>spherical converging</strong> towards the real focus.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-cyan-400 block font-heading">2. Wavefronts and Mirror Reflection</span>
            <p className="text-slate-300">
              When a plane wavefront strikes a concave mirror, the outer edges reflect first while the center continues to travel until it hits the vertex. The reflected wavefront becomes <strong>spherical converging</strong> toward the focus.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-emerald-400 block font-heading">3. Origin of Diffraction</span>
            <p className="text-slate-300">
              When a wavefront is partially blocked by an obstacle or slit, only exposed secondary wavelets can propagate forward. Without neighbor wavelets to cancel them laterally, they spread into the geometric shadow, giving birth to diffraction.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <span className="font-bold text-violet-400 block font-heading">4. Wavefront Aberrations</span>
            <p className="text-slate-300">
              In real astronomical telescopes and camera lenses, deviation of the transmitted wavefront from an ideal spherical or plane geometry is called a <strong>wavefront aberration</strong>, quantified by Zernike polynomials.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples
        </h2>

        {/* Example 1.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 1.1 • Calculating Wavefront Expansion & Position
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A point source emitting light of wavelength <InlineMath math="\lambda_0 = 600\text{ nm}" /> in vacuum is switched on inside a block of dense crown glass (<InlineMath math="n = 1.60" />). Using Huygens' principle, calculate the radius of the spherical wavefront <InlineMath math="4.0\text{ ns}" /> after emission.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Speed of light in vacuum: <InlineMath math="c = 3.00 \times 10^8\text{ m/s}" /></p>
              <p>• Refractive index of glass: <InlineMath math="n = 1.60" /></p>
              <p>• Elapsed time: <InlineMath math="\Delta t = 4.0\text{ ns} = 4.0 \times 10^{-9}\text{ s}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Wave Speed in Medium:</strong> According to wave theory, the speed of light inside the dielectric medium is reduced by refractive index <InlineMath math="n" />:</p>
              <BlockMath math="v = \frac{c}{n} = \frac{3.00 \times 10^8\text{ m/s}}{1.60} = 1.875 \times 10^8\text{ m/s}" />

              <p><strong>Step 2 — Huygens Wavelet Radius:</strong> Every secondary wavelet expands radially at speed <InlineMath math="v" />. The radius of the envelope spherical wavefront is:</p>
              <BlockMath math="r = v\Delta t = (1.875 \times 10^8\text{ m/s}) \times (4.0 \times 10^{-9}\text{ s}) = 0.750\text{ m} = 75.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="r = 0.750\text{ m} = 75.0\text{ cm}, \quad v = 1.875 \times 10^8\text{ m/s}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The spherical wavefront forms a sphere of radius <InlineMath math="75.0\text{ cm}" /> centered on the source. In vacuum, the wavefront would have reached <InlineMath math="r_0 = c\Delta t = 1.20\text{ m}" />. The ratio <InlineMath math="r_0 / r = 1.20 / 0.75 = 1.60 = n" />, directly demonstrating optical path length dilation.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 1.2 • Wavelength from Wave Speed & Frequency
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              IISER Diagnostic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> An argon-ion laser produces green light of frequency <InlineMath math="f = 5.83 \times 10^{14}\text{ Hz}" />. The beam enters water (<InlineMath math="n_w = 4/3 \approx 1.333" />). Find the wavelength of the wavefronts in vacuum and in water.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Data:</span>
              <p>• Frequency: <InlineMath math="f = 5.83 \times 10^{14}\text{ Hz}" /> (strictly invariant)</p>
              <p>• Water index: <InlineMath math="n_w = 4/3" /></p>
              <p>• Speed in vacuum: <InlineMath math="c = 3.00 \times 10^8\text{ m/s}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Vacuum Wavelength:</strong></p>
              <BlockMath math="\lambda_0 = \frac{c}{f} = \frac{3.00 \times 10^8\text{ m/s}}{5.83 \times 10^{14}\text{ s}^{-1}} = 5.146 \times 10^{-7}\text{ m} \approx 514.6\text{ nm}" />

              <p><strong>Step 2 — Wavelength in Water:</strong> Because frequency <InlineMath math="f" /> is preserved across the water boundary, the wave speed reduces to <InlineMath math="v = c/n_w" /> and wavelength contracts to:</p>
              <BlockMath math="\lambda_w = \frac{\lambda_0}{n_w} = \frac{514.6\text{ nm}}{4/3} = 514.6 \times \frac{3}{4} = 385.9\text{ nm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\lambda_0 = 514.6\text{ nm}, \quad \lambda_w = 385.9\text{ nm}, \quad f = 5.83 \times 10^{14}\text{ Hz}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Notice that in water, the wavelength (<InlineMath math="385.9\text{ nm}" />) would fall into the near-ultraviolet range if measured in vacuum. However, human retinal color perception is governed by photon energy <InlineMath math="E = hf" /> (or frequency <InlineMath math="f" />), so a swimmer underwater still perceives the laser beam as green.
              </p>
            </div>
          </div>
        </div>

        {/* Example 1.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-violet-400 uppercase tracking-wider">
              Example 1.3 • Propagation Comparison Across Two Media
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-mono">
              Advanced Wavefront Geometry
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Two point sources <InlineMath math="S_1" /> and <InlineMath math="S_2" /> emit identical light pulses simultaneously at <InlineMath math="t = 0" />. <InlineMath math="S_1" /> is placed in medium 1 (<InlineMath math="n_1 = 1.25" />) and <InlineMath math="S_2" /> is placed in medium 2 (<InlineMath math="n_2 = 1.75" />). When the spherical wavefront from <InlineMath math="S_1" /> has expanded to a radius of <InlineMath math="35.0\text{ cm}" />, what is the radius of the wavefront from <InlineMath math="S_2" />?
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-violet-400 font-bold block">Given Data:</span>
              <p>• Medium 1 index: <InlineMath math="n_1 = 1.25" /></p>
              <p>• Medium 2 index: <InlineMath math="n_2 = 1.75" /></p>
              <p>• Radius in medium 1: <InlineMath math="r_1 = 35.0\text{ cm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Relate Radius to Refractive Index:</strong> By Huygens' principle, the radius of a spherical wavefront after elapsed time <InlineMath math="t" /> is <InlineMath math="r = v t = \frac{c}{n} t" />.</p>
              <p>Since both sources oscillate for the identical time interval <InlineMath math="t" />:</p>
              <BlockMath math="r_1 \cdot n_1 = c \cdot t = r_2 \cdot n_2" />

              <p><strong>Step 2 — Solve for <InlineMath math="r_2" />:</strong></p>
              <BlockMath math="r_2 = r_1 \left(\frac{n_1}{n_2}\right) = 35.0\text{ cm} \times \left(\frac{1.25}{1.75}\right) = 35.0 \times \frac{5}{7} = 25.0\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="r_2 = 25.0\text{ cm}, \quad \frac{r_1}{r_2} = \frac{n_2}{n_1} = 1.40" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The optical path length <InlineMath math="L = n \cdot r" /> traversed in both media is identical: <InlineMath math="L = (1.25)(35.0\text{ cm}) = (1.75)(25.0\text{ cm}) = 43.75\text{ cm}" />. In an optically denser medium, wavefronts expand slower in direct inverse proportion to the refractive index.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON MISCONCEPTIONS & TRAPS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Common Conceptual Traps & IISER IAT Pitfalls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Trap 1 */}
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: The "Material Sheet" Fallacy
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Imagining that a wavefront is a physical membrane or tangible sheet traveling through space.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> A wavefront is purely a mathematical surface connecting points having the same phase of oscillation. It possesses no mass, momentum, or material boundary.
            </p>
          </div>

          {/* Trap 2 */}
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Assuming Rays and Wavefronts Are Independent
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Treating light rays and wavefronts as two competing physical entities.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Rays and wavefronts are dual mathematical descriptions of the same wave. A ray is simply the orthogonal trajectory (normal) to the wavefront family, indicating the local direction of energy propagation.
            </p>
          </div>

          {/* Trap 3 */}
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Believing Frequency Changes in Medium
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Calculating new frequency inside water as <InlineMath math="f' = f/n" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Frequency <InlineMath math="f" /> is set strictly by the source oscillator and represents cycles per second across the boundary. It is <strong>strictly invariant</strong> (<InlineMath math="f_1 = f_2" />). Only speed <InlineMath math="v" /> and wavelength <InlineMath math="\lambda" /> scale as <InlineMath math="1/n" />.
            </p>
          </div>

          {/* Trap 4 */}
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Ignoring the Backward Wave Problem
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming simple spheres naturally explain forward propagation without Fresnel's correction.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> Huygens' basic theory predicts an identical backward-traveling wave. Fresnel and Kirchhoff eliminated the backward wave by proving the secondary wave amplitude has direction factor <InlineMath math="K(\theta) = \frac{1+\cos\theta}{2}" />, which strictly equals zero at <InlineMath math="\theta = 180^\circ" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: MODULE SUMMARY ── */}
      <section className="p-6 rounded-2xl bg-[#080C1F] border border-cyan-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Module 01 Synthesis & Key Takeaways
        </h3>
        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc list-inside">
          <li>A <strong>wavefront</strong> is a surface of constant phase (<InlineMath math="\Delta \phi = 0" />). Point sources produce spherical wavefronts, linear sources produce cylindrical wavefronts, and distant sources produce plane wavefronts.</li>
          <li>In isotropic media, energy rays are everywhere <strong>locally perpendicular</strong> to the wavefront.</li>
          <li><strong>Huygens' Principle:</strong> Every wavefront point acts as a source of secondary wavelets expanding at speed <InlineMath math="v" /> with radius <InlineMath math="r = v\Delta t" />. The forward envelope forms the new wavefront.</li>
          <li>The frequency <InlineMath math="f" /> of light is strictly constant across all media; wavelength <InlineMath math="\lambda = \lambda_0/n" /> and speed <InlineMath math="v = c/n" /> scale inversely with refractive index.</li>
        </ul>
      </section>
    </div>
  );
};
