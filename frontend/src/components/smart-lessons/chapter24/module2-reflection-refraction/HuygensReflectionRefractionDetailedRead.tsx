import React from 'react';
import { Sparkles, Compass, Lightbulb, BookOpen, Flame, Sliders, CheckCircle2, AlertTriangle, Layers, Info } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { HuygensReflectionRefractionLab } from './HuygensReflectionRefractionLab';

export const HuygensReflectionRefractionDetailedRead: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto pb-16">
      {/* ── MODULE HEADER ── */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/20 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider mb-2 font-bold">
          <span>Module 02 • Core Wave Derivations</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
          Reflection and Refraction of Plane Waves — Geometrical Derivation from Huygens' Principle
        </h1>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
          Unlock the rigorous mathematical proof of the law of reflection (<InlineMath math="i = r" />) and Snell's law (<InlineMath math="n_1\sin i = n_2\sin r" />) strictly using wavefront geometry. Discover why frequency remains invariant while wavelength contracts in optically denser media.
        </p>
      </div>

      {/* ── SECTION 01: PHYSICAL MOTIVATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Compass className="w-4 h-4" />
          <span>Section 01</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Physical Motivation — Why Do Light Waves Obey Geometric Laws?
        </h2>
        <p>
          In geometrical optics, we accept as empirical postulates that:
        </p>
        <ul className="list-disc list-inside space-y-1 text-sm text-slate-300">
          <li>The angle of reflection equals the angle of incidence (<InlineMath math="i = r" />).</li>
          <li>The ratio of sines of the angles of incidence and refraction equals a constant (<InlineMath math="\sin i / \sin r = \text{const}" />).</li>
        </ul>
        <p>
          However, these are not independent arbitrary rules. When light is recognized as a continuous electromagnetic wave possessing a definite propagation speed <InlineMath math="v = c/n" />, these laws emerge naturally from the geometry of secondary wavelets traversing a planar boundary.
        </p>
        <div className="p-4 rounded-xl bg-amber-950/20 border-l-4 border-amber-400 text-sm text-amber-100 font-medium">
          <strong>The Central Question:</strong> If different portions of an oblique plane wavefront strike an interface at different moments in time, how does the envelope of the emitted secondary wavelets re-assemble into a coherent, planar reflected or transmitted wavefront?
        </div>
      </section>

      {/* ── SECTION 02: REFLECTION OF PLANE WAVES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 02</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Reflection of a Plane Wavefront by a Plane Surface
        </h2>
        <p>
          Consider a plane wavefront <InlineMath math="AB" /> incident obliquely at angle <InlineMath math="i" /> upon a smooth reflecting plane surface <InlineMath math="MN" />. The speed of the wave in the medium is <InlineMath math="v" />.
        </p>
        <p>
          At time <InlineMath math="t = 0" />, the edge <InlineMath math="A" /> of the wavefront just touches the reflecting surface. The other edge <InlineMath math="B" /> has not yet reached the mirror; it is at a distance <InlineMath math="BC" /> from point <InlineMath math="C" /> on the surface.
        </p>
        <p>
          Let <InlineMath math="\tau" /> be the time taken by the wave disturbance to travel from <InlineMath math="B" /> to <InlineMath math="C" />. Then:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\boxed{BC = v\tau}" />
        </div>
        <p>
          During this same time interval <InlineMath math="\tau" />, point <InlineMath math="A" /> acts as a secondary source emitting a hemispherical wavelet back into the first medium. By time <InlineMath math="\tau" />, this wavelet has grown to a radius:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\boxed{AD = v\tau}" />
        </div>
        <p>
          From point <InlineMath math="C" />, we draw a tangent plane <InlineMath math="CD" /> touching the wavelet sphere centered at <InlineMath math="A" /> at point <InlineMath math="D" />. The surface <InlineMath math="CD" /> represents the <strong>reflected wavefront</strong> at time <InlineMath math="\tau" />.
        </p>
      </section>

      {/* ── SECTION 03: DERIVATION OF LAW OF REFLECTION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 03</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Mathematical Derivation of the Law of Reflection
        </h2>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">Geometric Triangle Congruence Proof:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              Examine the two right-angled triangles sharing the hypotenuse <InlineMath math="AC" /> on the reflecting interface:
              <br />• In right triangle <InlineMath math="\Delta ABC" />, the angle <InlineMath math="\angle ABC = 90^\circ" /> (since ray <InlineMath math="BC" /> is perpendicular to wavefront <InlineMath math="AB" />).
              <br />• In right triangle <InlineMath math="\Delta ADC" />, the angle <InlineMath math="\angle ADC = 90^\circ" /> (since tangent <InlineMath math="CD" /> is perpendicular to radius <InlineMath math="AD" />).
            </li>
            <li>
              Compare the corresponding sides of <InlineMath math="\Delta ABC" /> and <InlineMath math="\Delta ADC" />:
              <BlockMath math="AD = BC = v\tau \quad (\text{equal travel distance in same medium})" />
              <BlockMath math="AC = AC \quad (\text{common shared hypotenuse})" />
            </li>
            <li>
              By the <strong>RHS (Right-angle Hypotenuse Side) congruence criterion</strong>:
              <BlockMath math="\Delta ABC \cong \Delta ADC" />
            </li>
            <li>
              Therefore, the corresponding angles must be equal:
              <BlockMath math="\angle BAC = \angle DCA" />
            </li>
            <li>
              From the incident ray and surface normal geometry:
              <br />• The incident angle <InlineMath math="i" /> between incident ray and normal equals <InlineMath math="\angle BAC" /> (angle between incident wavefront and surface).
              <br />• The reflected angle <InlineMath math="r" /> between reflected ray and normal equals <InlineMath math="\angle DCA" /> (angle between reflected wavefront and surface).
              <br />Hence:
              <BlockMath math="\boxed{i = r}" />
            </li>
          </ol>
        </div>

        <p>
          <strong>Coplanarity Condition:</strong> Furthermore, since the incident wavefront <InlineMath math="AB" />, the reflecting boundary <InlineMath math="AC" />, and the secondary wavelet <InlineMath math="AD" /> are all perpendicular to the plane of the diagram, the incident ray, the reflected ray, and the normal at the point of incidence all lie strictly in the same plane.
        </p>
      </section>

      {/* ── SECTION 04: REFRACTION OF PLANE WAVES ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <BookOpen className="w-4 h-4" />
          <span>Section 04</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Refraction of a Plane Wavefront across an Optical Boundary
        </h2>
        <p>
          Now consider a plane wave propagating in Medium 1 with wave speed <InlineMath math="v_1" /> incident at angle <InlineMath math="i" /> on a planar interface separating it from Medium 2, where the speed of light is <InlineMath math="v_2" />.
        </p>
        <p>
          Let Medium 1 have absolute refractive index <InlineMath math="n_1 = c/v_1" /> and Medium 2 have <InlineMath math="n_2 = c/v_2" />.
        </p>
        <p>
          At <InlineMath math="t = 0" />, edge <InlineMath math="A" /> of the incident wavefront reaches the interface. Edge <InlineMath math="B" /> must still travel a distance <InlineMath math="BC" /> in Medium 1 at speed <InlineMath math="v_1" /> to reach point <InlineMath math="C" /> on the boundary. The time elapsed is:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\tau = \frac{BC}{v_1} \implies \boxed{BC = v_1\tau}" />
        </div>
        <p>
          During this identical time interval <InlineMath math="\tau" />, point <InlineMath math="A" /> acts as a secondary source emitting a spherical wavelet into <strong>Medium 2</strong> at speed <InlineMath math="v_2" />. The radius of this transmitted wavelet is:
        </p>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
          <BlockMath math="\boxed{AE = v_2\tau}" />
        </div>
        <p>
          Drawing a tangent plane from point <InlineMath math="C" /> to the wavelet sphere centered at <InlineMath math="A" /> gives contact point <InlineMath math="E" />. The line <InlineMath math="CE" /> represents the <strong>refracted wavefront</strong> in Medium 2.
        </p>
      </section>

      {/* ── SECTION 05: DERIVATION OF SNELL'S LAW ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Flame className="w-4 h-4" />
          <span>Section 05</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Step-by-Step Derivation of Snell's Law
        </h2>

        <div className="p-5 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
          <h4 className="text-sm font-bold text-amber-300 font-heading">Rigorous Geometrical Wave Derivation:</h4>
          <ol className="space-y-2.5 text-xs sm:text-sm list-decimal list-inside text-slate-300">
            <li>
              In right-angled triangle <InlineMath math="\Delta ABC" /> (located in Medium 1):
              <BlockMath math="\sin i = \frac{BC}{AC} = \frac{v_1 \tau}{AC}" />
            </li>
            <li>
              In right-angled triangle <InlineMath math="\Delta AEC" /> (located in Medium 2):
              <BlockMath math="\sin r = \frac{AE}{AC} = \frac{v_2 \tau}{AC}" />
            </li>
            <li>
              Divide the first equation by the second equation:
              <BlockMath math="\frac{\sin i}{\sin r} = \frac{\frac{v_1 \tau}{AC}}{\frac{v_2 \tau}{AC}} = \frac{v_1}{v_2}" />
            </li>
            <li>
              Recall that the absolute refractive indices satisfy <InlineMath math="v_1 = c/n_1" /> and <InlineMath math="v_2 = c/n_2" />:
              <BlockMath math="\frac{v_1}{v_2} = \frac{c/n_1}{c/n_2} = \frac{n_2}{n_1}" />
            </li>
            <li>
              Substituting this refractive-index ratio yields the celebrated <strong>Snell's Law of Refraction</strong>:
              <BlockMath math="\frac{\sin i}{\sin r} = \frac{n_2}{n_1} \iff \boxed{n_1 \sin i = n_2 \sin r}" />
            </li>
          </ol>
        </div>

        <p>
          <strong>Physical Significance:</strong> When light enters a denser medium (<InlineMath math="n_2 > n_1 \implies v_2 < v_1" />), the wavelet expands slower (<InlineMath math="AE < BC" />). Consequently, the wavefront pivots toward the interface, bending the ray toward the normal (<InlineMath math="r < i" />). This proved conclusively that light travels slower in denser media, refuting Newton's corpuscular prediction that light sped up!
        </p>
      </section>

      {/* ── SECTION 06: FREQUENCY, SPEED & WAVELENGTH ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Layers className="w-4 h-4" />
          <span>Section 06</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Frequency Invariance and Wavelength Contraction
        </h2>
        <div className="p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-3 text-xs sm:text-sm">
          <p>
            When a continuous wave strikes a boundary, the number of crests arriving at the interface per second must precisely equal the number of crests leaving into the second medium per second (conservation of wavefront continuity).
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
            <BlockMath math="\boxed{f_1 = f_2 = f = \text{constant}}" />
          </div>
          <p>
            Because <InlineMath math="v = f\lambda" />, when speed drops from <InlineMath math="v_1" /> to <InlineMath math="v_2" />, wavelength must contract in exact proportion:
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
            <BlockMath math="\frac{v_1}{v_2} = \frac{f \lambda_1}{f \lambda_2} = \frac{\lambda_1}{\lambda_2} = \frac{n_2}{n_1} \implies \boxed{\lambda_2 = \lambda_1 \left(\frac{n_1}{n_2}\right)}" />
          </div>
          <p className="text-slate-300">
            For light entering a medium of refractive index <InlineMath math="n" /> from vacuum (<InlineMath math="n_1 = 1" />):
          </p>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-center font-mono">
            <BlockMath math="\boxed{\lambda_n = \frac{\lambda_0}{n}}" />
          </div>
        </div>
      </section>

      {/* ── SECTION 07: INTERACTIVE SIMULATION ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <Sliders className="w-4 h-4" />
          <span>Section 07</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Interactive Laboratory: Reflection & Refraction Wavefront Bench
        </h2>
        <p className="text-sm text-slate-300">
          Switch between Reflection and Refraction modes. Adjust incidence angles and refractive indices to observe how secondary wavelets establish <InlineMath math="i = r" /> and Snell's law in real time:
        </p>

        {/* Embedded Interactive Lab */}
        <HuygensReflectionRefractionLab />
      </section>

      {/* ── SECTION 08: SOLVED TEACHING EXAMPLES ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Fully Solved Instructional Teaching Examples
        </h2>

        {/* Example 2.1 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
              Example 2.1 • Reflection Wavelet Geometry
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono">
              Core Standard
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A plane wavefront of light is incident on a plane mirror at an angle of <InlineMath math="30.0^\circ" />. The distance between the point where the leading edge of the wavefront first touches the mirror and where the trailing edge touches it is <InlineMath math="AC = 10.0\text{ cm}" />. Calculate the distance traveled by the trailing edge to reach the mirror and the radius of the secondary reflected wavelet at that instant.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-amber-400 font-bold block">Given Data:</span>
              <p>• Angle of incidence: <InlineMath math="i = 30.0^\circ" /></p>
              <p>• Interface contact baseline: <InlineMath math="AC = 10.0\text{ cm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Identify Right-Triangle Geometry:</strong> In right-angled triangle <InlineMath math="\Delta ABC" />, <InlineMath math="\angle BAC = 90^\circ - i = 60^\circ" /> and <InlineMath math="\angle BCA = i = 30.0^\circ" />.</p>
              <p>The distance traveled by the trailing edge is side <InlineMath math="BC" />:</p>
              <BlockMath math="BC = AC \sin i = (10.0\text{ cm}) \sin(30.0^\circ) = 10.0 \times 0.500 = 5.00\text{ cm}" />

              <p><strong>Step 2 — Wavelet Radius:</strong> According to Huygens' construction for reflection in the same medium, the radius of the wavelet emitted from <InlineMath math="A" /> in the time taken by <InlineMath math="B" /> to reach <InlineMath math="C" /> is identical:</p>
              <BlockMath math="r = AD = BC = 5.00\text{ cm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="BC = 5.00\text{ cm}, \quad r_{\text{wavelet}} = 5.00\text{ cm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> The equality <InlineMath math="AD = BC" /> ensures the congruence of triangles <InlineMath math="\Delta ABC" /> and <InlineMath math="\Delta ADC" />, which enforces <InlineMath math="i = r = 30.0^\circ" /> without exception.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.2 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
              Example 2.2 • Snell's Law & Wavefront Dimensions
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-mono">
              IISER Diagnostic
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> A parallel beam of monochromatic light of width <InlineMath math="w_1 = 4.0\text{ mm}" /> traveling in air (<InlineMath math="n_1 = 1.00" />) is incident on a plane glass surface (<InlineMath math="n_2 = 1.50" />) at an angle of incidence <InlineMath math="i = 60.0^\circ" />. Calculate the angle of refraction <InlineMath math="r" /> and the width <InlineMath math="w_2" /> of the refracted beam in glass.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-cyan-400 font-bold block">Given Data:</span>
              <p>• Angle of incidence: <InlineMath math="i = 60.0^\circ" /></p>
              <p>• Refractive indices: <InlineMath math="n_1 = 1.00" />, <InlineMath math="n_2 = 1.50" /></p>
              <p>• Incident beam width: <InlineMath math="w_1 = 4.0\text{ mm}" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Angle of Refraction via Snell's Law:</strong></p>
              <BlockMath math="n_1 \sin i = n_2 \sin r \implies \sin r = \frac{n_1}{n_2}\sin i = \frac{1.00}{1.50} \sin(60.0^\circ) = \frac{\sqrt{3}/2}{1.50} = \frac{0.8660}{1.50} \approx 0.5774" />
              <BlockMath math="r = \arcsin(0.5774) \approx 35.26^\circ" />

              <p><strong>Step 2 — Geometric Beam Width Relation:</strong></p>
              <p>The incident wavefront width <InlineMath math="w_1 = AC \cos i" /> and the refracted wavefront width <InlineMath math="w_2 = AC \cos r" />. Dividing gives:</p>
              <BlockMath math="w_2 = w_1 \frac{\cos r}{\cos i} = (4.0\text{ mm}) \frac{\cos(35.26^\circ)}{\cos(60.0^\circ)} = 4.0 \times \frac{0.8165}{0.500} = 4.0 \times 1.633 = 6.53\text{ mm}" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="r = 35.26^\circ, \quad w_2 = 6.53\text{ mm}" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> Notice that upon refraction into a denser medium, the beam width <strong>widens</strong> (<InlineMath math="w_2 > w_1" />) because <InlineMath math="\cos r > \cos i" />. The energy flux per unit cross-sectional area (intensity) adjusts accordingly to satisfy optical energy conservation.
              </p>
            </div>
          </div>
        </div>

        {/* Example 2.3 */}
        <div className="p-6 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
              Example 2.3 • Wavelength Contraction Across Media
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-mono">
              Composite Boundary
            </span>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-300">
            <p className="text-white font-semibold">
              <strong>Physical Situation:</strong> Yellow sodium light (<InlineMath math="\lambda_0 = 589\text{ nm}" /> in air) passes from water (<InlineMath math="n_1 = 4/3" />) into diamond (<InlineMath math="n_2 = 2.42" />). Determine:
              <br />(a) The wavelength of the light in water.
              <br />(b) The wavelength of the light in diamond.
              <br />(c) The ratio of the secondary wavelet radii emitted in diamond versus water for the same time interval.
            </p>

            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1 font-mono text-xs text-slate-300">
              <span className="text-emerald-400 font-bold block">Given Data:</span>
              <p>• Vacuum wavelength: <InlineMath math="\lambda_0 = 589\text{ nm}" /></p>
              <p>• Water index: <InlineMath math="n_1 = 4/3 \approx 1.333" /></p>
              <p>• Diamond index: <InlineMath math="n_2 = 2.42" /></p>
            </div>

            <div className="space-y-2 pt-2">
              <p><strong>Step 1 — Wavelengths in Water and Diamond:</strong></p>
              <BlockMath math="\lambda_{\text{water}} = \frac{\lambda_0}{n_1} = \frac{589\text{ nm}}{4/3} = 441.8\text{ nm}" />
              <BlockMath math="\lambda_{\text{diamond}} = \frac{\lambda_0}{n_2} = \frac{589\text{ nm}}{2.42} = 243.4\text{ nm}" />

              <p><strong>Step 2 — Wavelet Radius Ratio:</strong> Huygens' wavelet radius in time <InlineMath math="\tau" /> is <InlineMath math="r = v\tau" />:</p>
              <BlockMath math="\frac{r_{\text{diamond}}}{r_{\text{water}}} = \frac{v_2 \tau}{v_1 \tau} = \frac{v_2}{v_1} = \frac{n_1}{n_2} = \frac{1.333}{2.42} = 0.551" />
            </div>

            {/* Emerald Result Card */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 text-emerald-200 space-y-1">
              <div className="font-bold font-mono text-xs uppercase tracking-wider text-emerald-400">
                Final Result
              </div>
              <div className="font-mono text-sm sm:text-base font-bold">
                <InlineMath math="\lambda_{\text{water}} = 441.8\text{ nm}, \quad \lambda_{\text{diamond}} = 243.4\text{ nm}, \quad \frac{r_{\text{diamond}}}{r_{\text{water}}} = 0.551" />
              </div>
              <p className="text-xs text-emerald-300/90 pt-1">
                <strong>Physical Interpretation:</strong> In diamond, secondary wavelets expand at only <InlineMath math="55.1\%" /> the speed they do in water. This drastic optical slowing produces diamond's extremely high optical density and tiny critical angle (<InlineMath math="\theta_c \approx 24.4^\circ" />).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: COMMON TRAPS ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>Section 09</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading">
          Common Conceptual Traps & Pitfalls in Wave Derivations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 1: Confusing Wavefront Angle with Ray Angle
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming the angle the wavefront makes with the interface is <InlineMath math="90^\circ - i" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> The angle between the <strong>ray and normal</strong> is <InlineMath math="i" />. By elementary perpendicular geometry, the angle between the <strong>wavefront and the interface</strong> is also strictly <InlineMath math="i" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 2: Inverting the Velocity Ratio
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Writing <InlineMath math="\frac{\sin i}{\sin r} = \frac{v_2}{v_1}" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> <InlineMath math="\sin i = v_1\tau/AC" /> and <InlineMath math="\sin r = v_2\tau/AC" />, so <InlineMath math="\frac{\sin i}{\sin r} = \frac{v_1}{v_2} = \frac{n_2}{n_1}" />. Speed is directly proportional to sine of angle; refractive index is inversely proportional.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 3: Applying Snell's Law Beyond Critical Angle
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Calculating a real angle of refraction when <InlineMath math="\sin r > 1" />.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> When light travels from denser to rarer (<InlineMath math="n_1 > n_2" />) and <InlineMath math="i > \arcsin(n_2/n_1)" />, no real tangent envelope can be constructed in the second medium. Total internal reflection occurs, returning 100% of wave energy.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#080C1F] border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 block font-heading">
              Trap 4: Forgetting Beam Width Variation
            </span>
            <p className="text-slate-300">
              <strong>Mistake:</strong> Assuming beam width is unchanged after refraction.
            </p>
            <p className="text-slate-400">
              <strong>Reality:</strong> The beam width changes according to <InlineMath math="w_2 = w_1 \frac{\cos r}{\cos i}" />. Only at normal incidence (<InlineMath math="i = r = 0^\circ" />) is beam width preserved.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: COMPARATIVE SYNTHESIS ── */}
      <section className="p-6 rounded-2xl bg-[#080C1F] border border-amber-500/30 space-y-3">
        <h3 className="text-lg font-bold text-white font-heading">
          Module 02 Synthesis: Reflection vs. Refraction
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-amber-400">
                <th className="py-2 pr-4">Property</th>
                <th className="py-2 pr-4">Reflection (Plane Wave)</th>
                <th className="py-2">Refraction (Plane Wave)</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 divide-y divide-white/5">
              <tr>
                <td className="py-2 font-bold text-white">Governing Formula</td>
                <td className="py-2"><InlineMath math="i = r" /></td>
                <td className="py-2"><InlineMath math="n_1 \sin i = n_2 \sin r" /></td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Wave Speed</td>
                <td className="py-2">Invariant (<InlineMath math="v_1 = v_2" />)</td>
                <td className="py-2">Changes (<InlineMath math="v_2 = v_1(n_1/n_2)" />)</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Wavelength</td>
                <td className="py-2">Invariant (<InlineMath math="\lambda_1 = \lambda_2" />)</td>
                <td className="py-2">Contracts/Dilates (<InlineMath math="\lambda_2 = \lambda_1(n_1/n_2)" />)</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Frequency</td>
                <td className="py-2">Strictly Invariant (<InlineMath math="f" />)</td>
                <td className="py-2">Strictly Invariant (<InlineMath math="f" />)</td>
              </tr>
              <tr>
                <td className="py-2 font-bold text-white">Wavelet Traversal</td>
                <td className="py-2"><InlineMath math="AD = BC = v\tau" /></td>
                <td className="py-2"><InlineMath math="AE = v_2\tau \neq BC = v_1\tau" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
