import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { BiotSavartLab } from './BiotSavartLab';
import {
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const BiotSavartDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          How Electric Currents Produce Magnetic Fields
        </h2>
        <p>
          In electrostatics, Coulomb’s law provides the foundational differential relation: a stationary point charge <InlineMath math="dq" /> produces an electrostatic field <InlineMath math="d\vec{E} = \frac{1}{4\pi\varepsilon_0}\frac{dq}{r^2}\hat{r}" />. Following Oersted’s discovery that electric currents generate magnetic fields, French physicists Jean-Baptiste Biot and Félix Savart (1820) set out to discover the analogous fundamental equation for magnetostatics.
        </p>
        <p>
          Through meticulous experiments with long current-carrying conductors, magnetic needles, and torsion balances, they established how an infinitesimal segment of current—a <strong>current element</strong> <InlineMath math="I\,d\vec{\ell}" />—creates a magnetic field <InlineMath math="d\vec{B}" /> at any point in surrounding space. This relationship, known as the <strong>Biot–Savart Law</strong>, serves as the fundamental differential law of magnetostatics from which the magnetic field of any arbitrary circuit geometry can be calculated.
        </p>
      </section>

      {/* ── Section 02: Fundamental Definitions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Fundamental Definitions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Current Element and the Biot–Savart Equation
        </h2>
        <p>
          Consider an infinitesimal conductor element of length <InlineMath math="d\vec{\ell}" /> carrying a steady electric current <InlineMath math="I" />. The vector quantity <InlineMath math="I\,d\vec{\ell}" /> is defined as a <strong>current element</strong>, pointing in the direction of conventional current flow. Let <InlineMath math="P" /> be an arbitrary field point located at position vector <InlineMath math="\vec{r}" /> relative to the element, and let <InlineMath math="\theta" /> be the angle between <InlineMath math="d\vec{\ell}" /> and <InlineMath math="\vec{r}" />.
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Statement of the Biot–Savart Law
          </h3>
          <p className="text-sm text-slate-300">
            The infinitesimal magnetic field <InlineMath math="d\vec{B}" /> produced at point <InlineMath math="P" /> by current element <InlineMath math="I\,d\vec{\ell}" /> is:
          </p>
          <BlockMath math="d\vec{B} = \frac{\mu_0}{4\pi} \frac{I (d\vec{\ell} \times \hat{r})}{r^2} = \frac{\mu_0}{4\pi} \frac{I (d\vec{\ell} \times \vec{r})}{r^3}" />
          <p className="text-xs text-slate-400">
            The scalar magnitude of this differential magnetic field is:
          </p>
          <BlockMath math="dB = \frac{\mu_0}{4\pi} \frac{I\,d\ell \sin\theta}{r^2}" />
        </div>

        <p>
          In this expression:
        </p>
        <ul className="list-disc pl-6 space-y-1.5 text-xs text-slate-300">
          <li>
            <InlineMath math="\mu_0" /> is the <strong>permeability of free space (vacuum permeability)</strong>, having the exact historical value <InlineMath math="4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}" /> (or <InlineMath math="\text{N/A}^2" />).
          </li>
          <li>
            The factor <InlineMath math="\frac{\mu_0}{4\pi} = 10^{-7}\text{ T}\cdot\text{m/A}" /> is the magnetostatic proportionality constant, analogous to <InlineMath math="\frac{1}{4\pi\varepsilon_0} \approx 9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2" /> in electrostatics.
          </li>
          <li>
            The field magnitude obeys an exact <strong>inverse-square law</strong> (<InlineMath math="dB \propto 1/r^2" />) with respect to distance from the current element.
          </li>
          <li>
            The field direction is strictly perpendicular to the plane containing both <InlineMath math="d\vec{\ell}" /> and <InlineMath math="\vec{r}" />, given by the right-hand screw rule for the cross product <InlineMath math="d\vec{\ell} \times \hat{r}" />.
          </li>
        </ul>
      </section>

      {/* ── Section 03: Comparative Analysis ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Theoretical Comparison</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Biot–Savart Law vs. Coulomb’s Law
        </h2>
        <p>
          A deep comparison between Coulomb’s law and the Biot–Savart law is frequently tested in IISER IAT conceptual questions:
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="text-[11px] font-mono uppercase text-amber-400 border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Property</th>
                <th className="py-2.5 px-3">Coulomb’s Law (Electrostatics)</th>
                <th className="py-2.5 px-3">Biot–Savart Law (Magnetostatics)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Physical Source</td>
                <td className="py-2.5 px-3">Scalar electric charge (<InlineMath math="dq" />)</td>
                <td className="py-2.5 px-3">Vector current element (<InlineMath math="I\,d\vec{\ell}" />)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Distance Dependence</td>
                <td className="py-2.5 px-3">Inverse-square (<InlineMath math="1/r^2" />)</td>
                <td className="py-2.5 px-3">Inverse-square (<InlineMath math="1/r^2" />)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Direction of Field</td>
                <td className="py-2.5 px-3">Radial (parallel or antiparallel to displacement <InlineMath math="\hat{r}" />)</td>
                <td className="py-2.5 px-3">Perpendicular to both <InlineMath math="d\vec{\ell}" /> and <InlineMath math="\hat{r}" /> (<InlineMath math="d\vec{\ell} \times \hat{r}" />)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Angular Dependence</td>
                <td className="py-2.5 px-3">Isotropic (independent of angle <InlineMath math="\theta" />)</td>
                <td className="py-2.5 px-3">Anisotropic (proportional to <InlineMath math="\sin\theta" />; vanishes at <InlineMath math="\theta = 0, \pi" />)</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Medium Constant</td>
                <td className="py-2.5 px-3"><InlineMath math="\varepsilon_0" /> (Permittivity in denominator)</td>
                <td className="py-2.5 px-3"><InlineMath math="\mu_0" /> (Permeability in numerator)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Section 04: Step-by-Step Derivations ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Detailed Step-by-Step Derivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 3.1: Magnetic Field of a Straight Conductor of Finite Length
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <p className="text-sm text-slate-300">
            Consider a straight wire carrying steady current <InlineMath math="I" />. Let <InlineMath math="P" /> be a field point located at a perpendicular distance <InlineMath math="R" /> from the wire. Let the two ends of the wire subtend angles <InlineMath math="\alpha" /> and <InlineMath math="\beta" /> with the perpendicular line at <InlineMath math="P" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Express geometry in terms of variable angle φ.</strong>
              <br />
              Let an infinitesimal element of length <InlineMath math="d\ell = dy" /> be located at coordinate <InlineMath math="y" /> along the wire. Let <InlineMath math="\phi" /> be the angle between the perpendicular line <InlineMath math="R" /> and the displacement vector <InlineMath math="\vec{r}" />. From geometry:
            </p>
            <BlockMath math="y = R \tan\phi \implies dy = R \sec^2\phi\,d\phi" />
            <BlockMath math="r = R \sec\phi" />
            <p>
              The angle between the current element <InlineMath math="d\vec{\ell}" /> (along <InlineMath math="+y" />) and <InlineMath math="\vec{r}" /> is <InlineMath math="\theta = 90^\circ + \phi" />, so:
            </p>
            <BlockMath math="\sin\theta = \sin(90^\circ + \phi) = \cos\phi" />

            <p>
              <strong>Step 2: Substitute into the Biot–Savart formula.</strong>
            </p>
            <BlockMath math="dB = \frac{\mu_0}{4\pi} \frac{I\,dy \sin\theta}{r^2} = \frac{\mu_0}{4\pi} \frac{I (R \sec^2\phi\,d\phi) \cos\phi}{(R \sec\phi)^2}" />
            <p>
              Simplifying the algebraic factors:
            </p>
            <BlockMath math="dB = \frac{\mu_0 I}{4\pi R} \cos\phi\,d\phi" />

            <p>
              <strong>Step 3: Integrate over the angular span of the conductor.</strong>
              <br />
              By the right-hand rule, every element along the wire produces a field <InlineMath math="d\vec{B}" /> in the <em>same</em> direction (into the page). We integrate scalar magnitudes from <InlineMath math="\phi = -\alpha" /> (bottom end) to <InlineMath math="\phi = +\beta" /> (top end):
            </p>
            <BlockMath math="B = \int_{-\alpha}^{\beta} \frac{\mu_0 I}{4\pi R} \cos\phi\,d\phi = \frac{\mu_0 I}{4\pi R} [\sin\phi]_{-\alpha}^{\beta} = \frac{\mu_0 I}{4\pi R} [\sin\beta - \sin(-\alpha)]" />
            <p>
              Since <InlineMath math="\sin(-\alpha) = -\sin\alpha" />, we arrive at the master formula:
            </p>
            <BlockMath math="B = \frac{\mu_0 I}{4\pi R} (\sin\alpha + \sin\beta)" />
          </div>
        </div>

        {/* Special Limiting Cases */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Limit 1: Infinitely Long Wire
            </h4>
            <p className="text-xs text-slate-300">
              When the wire extends to infinity in both directions, both ends recede infinitely far away: <InlineMath math="\alpha \to 90^\circ" /> and <InlineMath math="\beta \to 90^\circ" /> (<InlineMath math="\sin 90^\circ = 1" />):
            </p>
            <BlockMath math="B_{\text{infinite}} = \frac{\mu_0 I}{4\pi R} (1 + 1) = \frac{\mu_0 I}{2\pi R}" />
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              Limit 2: Semi-Infinite Wire
            </h4>
            <p className="text-xs text-slate-300">
              When point <InlineMath math="P" /> lies directly opposite one end of a wire that extends to infinity in only one direction (<InlineMath math="\alpha = 0^\circ, \beta = 90^\circ" />):
            </p>
            <BlockMath math="B_{\text{semi}} = \frac{\mu_0 I}{4\pi R} (0 + 1) = \frac{\mu_0 I}{4\pi R} = \frac{1}{2}B_{\text{infinite}}" />
          </div>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Biot–Savart Field Visualizer
        </h2>
        <p className="text-sm text-slate-300">
          Vary current <InlineMath math="I" />, distance <InlineMath math="r" />, and angle <InlineMath math="\theta" /> in the simulator below. Observe the geometric <InlineMath math="1/r^2" /> falloff for an isolated element compared with the <InlineMath math="1/r" /> decay for an integrated infinite conductor.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <BiotSavartLab />
      </section>

      {/* ── Section 06: Physical Applications ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Technological Applications of Conductor Fields
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              1. High-Voltage Power Line EMI
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Electrical transmission lines carrying <InlineMath math="1000\text{ A}" /> at <InlineMath math="400\text{ kV}" /> generate ambient magnetic fields of <InlineMath math="B = \frac{\mu_0 I}{2\pi R} \approx 20\text{ }\mu\text{T}" /> at a distance of 10 meters. Engineers use Biot–Savart calculations to ensure magnetic field exposure remains safely below international electromagnetic compatibility (EMC) thresholds.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white font-heading flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              2. Magnetic Levitation (Maglev) Tracks
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Superconducting current tracks in Japanese SCMaglev trains generate immense repulsive and guidance magnetic fields precisely configured by integrating Biot–Savart arrays, allowing high-speed trains to float frictionless at over 600 km/h.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps in Field Superposition
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Field at Points on the Axis of a Straight Wire
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              If an observation point <InlineMath math="P" /> lies along the line of a straight current-carrying wire (either ahead of it or behind it), what is the magnetic field at <InlineMath math="P" />?
              <br />
              For any element on the wire, the displacement vector <InlineMath math="\vec{r}" /> is collinear with the current element <InlineMath math="d\vec{\ell}" /> (<InlineMath math="\theta = 0^\circ" /> or <InlineMath math="180^\circ" />). Therefore:
            </p>
            <BlockMath math="d\vec{\ell} \times \hat{r} = 0 \implies \vec{B} \equiv 0" />
            <p className="text-xs text-slate-300">
              A straight wire produces <strong>zero magnetic field</strong> at any point along its own geometric axis!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Isolated Current Elements Cannot Exist
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              While the Biot–Savart law is formulated for an infinitesimal element <InlineMath math="I\,d\vec{\ell}" />, in steady-state magnetostatics (<InlineMath math="\nabla \cdot \vec{J} = 0" />), an isolated current element cannot exist in physical isolation because charge would continuously accumulate at its endpoints. The Biot–Savart law is physically meaningful only when <strong>integrated over complete, closed circuit loops</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 08: Fully Solved Teaching Examples ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>Section 08 • Fully Solved Teaching Examples</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Instructional Demonstrations & Step-by-Step Calculations
        </h2>
        <p className="text-sm text-slate-300">
          Master the integration of the Biot–Savart law across planar loops, straight segments, and composite geometries with full algebraic derivations.
        </p>

        {/* Example 3.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 3.1 — Magnetic Field at the Center of a Square Current Loop
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A square loop of wire with side length <InlineMath math="2a = 20.0\text{ cm}" /> (<InlineMath math="a = 10.0\text{ cm} = 0.100\text{ m}" />) lies in the xy-plane and carries a steady clockwise current <InlineMath math="I = 5.00\text{ A}" />. Calculate the magnitude and spatial direction of the total magnetic field <InlineMath math="\vec{B}" /> at the geometric center of the square.
            </p>
            <p>
              <strong className="text-white">Given:</strong> Side length <InlineMath math="L = 2a = 0.200\text{ m}" />, perpendicular distance to each side <InlineMath math="d = a = 0.100\text{ m}" />, current <InlineMath math="I = 5.00\text{ A}" /> clockwise, <InlineMath math="\mu_0 = 4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                A square consists of 4 identical straight conducting segments. For a finite straight wire at perpendicular distance <InlineMath math="d" />, the field is given by <InlineMath math="B = \frac{\mu_0 I}{4\pi d}(\sin\theta_1 + \sin\theta_2)" />. From the center of the square to the ends of any side, the ray vectors make angles <InlineMath math="\theta_1 = \theta_2 = 45^\circ" /> with the normal. By the right-hand grip rule, each of the four clockwise segments produces a magnetic field directed perpendicularly into the plane (<InlineMath math="-\hat{k}" />).
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="B_{\text{net}} = 4 \times B_1 = 4 \left[ \frac{\mu_0 I}{4\pi a} (\sin 45^\circ + \sin 45^\circ) \right] = 4 \left[ \frac{\mu_0 I}{4\pi a} \left(\frac{2}{\sqrt{2}}\right) \right] = \frac{2\sqrt{2}\mu_0 I}{\pi a}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B_{\text{net}} = \frac{2\sqrt{2}(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(5.00\text{ A})}{\pi (0.100\text{ m})}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Canceling <InlineMath math="\pi" />:
              </p>
              <BlockMath math="B_{\text{net}} = \frac{2\sqrt{2} \times 4 \times 10^{-7} \times 5.00}{0.100} = \frac{40\sqrt{2} \times 10^{-7}}{0.100} = 400\sqrt{2} \times 10^{-7}\text{ T} = 4\sqrt{2} \times 10^{-5}\text{ T} \approx 5.66 \times 10^{-5}\text{ T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Magnitude: <InlineMath math="B_{\text{center}} = \frac{2\sqrt{2}\mu_0 I}{\pi a} \approx 5.66 \times 10^{-5}\text{ T} = 56.6\text{ }\mu\text{T}" /></div>
                <div>• Vector Direction: <InlineMath math="\vec{B} = -56.6\hat{k}\text{ }\mu\text{T}" /> (pointing perpendicularly into the page)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice that an inscribed circular loop of radius <InlineMath math="a" /> carrying the same current would generate <InlineMath math="B_{\text{circ}} = \frac{\mu_0 I}{2a} \approx 3.14 \times 10^{-5}\text{ T}" />. The square loop produces a stronger field (<InlineMath math="\approx 1.80 \times B_{\text{circ}}" />) because the total perimeter is longer (<InlineMath math="8a > 2\pi a" />) and corners enclose current elements that constructively sum along the central normal.
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 3.2 — Field Cancellation along the Bisector of a Right-Angled Wire
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A long wire carrying steady current <InlineMath math="I = 10.0\text{ A}" /> is bent at a sharp <InlineMath math="90^\circ" /> angle at the origin <InlineMath math="(0,0)" />. Segment 1 lies along the negative x-axis from <InlineMath math="(-\infty, 0)" /> to the origin, carrying current in the <InlineMath math="+x" /> direction. Segment 2 runs from the origin along the positive y-axis to <InlineMath math="(0, +\infty)" /> in the <InlineMath math="+y" /> direction. Calculate the total magnetic field <InlineMath math="\vec{B}" /> at point <InlineMath math="P(d, d)" /> where <InlineMath math="d = 5.00\text{ cm} = 0.050\text{ m}" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="I = 10.0\text{ A}" />, <InlineMath math="d = 0.050\text{ m}" />, corner at <InlineMath math="(0,0)" />, observation point at <InlineMath math="(d,d)" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Apply the principle of linear magnetic superposition: <InlineMath math="\vec{B}_{\text{net}} = \vec{B}_1 + \vec{B}_2" />. Each leg is a semi-infinite wire running from infinity to the corner. The perpendicular distance from <InlineMath math="P(d,d)" /> to the line of Segment 1 (the x-axis, <InlineMath math="y=0" />) is <InlineMath math="d_1 = d" />. The perpendicular distance from <InlineMath math="P(d,d)" /> to the line of Segment 2 (the y-axis, <InlineMath math="x=0" />) is <InlineMath math="d_2 = d" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Vector Formulation for Each Segment
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                For Segment 1 (current along <InlineMath math="+x" />), point <InlineMath math="P" /> is at <InlineMath math="y > 0" />. By the right-hand rule, its magnetic field points out of the page (<InlineMath math="+\hat{k}" />). The wire subtends angle <InlineMath math="\theta_1 = 90^\circ" /> at <InlineMath math="x = -\infty" /> and <InlineMath math="\theta_2 = 45^\circ" /> at <InlineMath math="x = 0" />:
              </p>
              <BlockMath math="\vec{B}_1 = +\frac{\mu_0 I}{4\pi d}(\sin 90^\circ + \sin 45^\circ)\hat{k} = \frac{\mu_0 I}{4\pi d}\left(1 + \frac{1}{\sqrt{2}}\right)\hat{k}" />
              <p className="text-xs sm:text-sm text-slate-300">
                For Segment 2 (current along <InlineMath math="+y" />), point <InlineMath math="P" /> is at <InlineMath math="x > 0" />. By the right-hand rule, its magnetic field points into the page (<InlineMath math="-\hat{k}" />). The wire subtends angle <InlineMath math="45^\circ" /> at <InlineMath math="y = 0" /> and <InlineMath math="90^\circ" /> at <InlineMath math="y = +\infty" />:
              </p>
              <BlockMath math="\vec{B}_2 = -\frac{\mu_0 I}{4\pi d}(\sin 45^\circ + \sin 90^\circ)\hat{k} = -\frac{\mu_0 I}{4\pi d}\left(1 + \frac{1}{\sqrt{2}}\right)\hat{k}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities & Sum Vectors
              </p>
              <BlockMath math="\vec{B}_{\text{net}} = \vec{B}_1 + \vec{B}_2 = \frac{\mu_0 I}{4\pi d}\left(1 + \frac{1}{\sqrt{2}}\right)\hat{k} - \frac{\mu_0 I}{4\pi d}\left(1 + \frac{1}{\sqrt{2}}\right)\hat{k} \equiv \vec{0}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="|\vec{B}_{\text{net}}| = 0.000\text{ T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Total Magnetic Field: <InlineMath math="\vec{B}_{\text{net}}(d,d) = \vec{0}\text{ T}" /> (exact algebraic cancellation)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The line <InlineMath math="y = x" /> represents an axis of anti-symmetry for the magnetic fields of these two arms. While the net field vanishes along the bisector in the first quadrant, consider point <InlineMath math="Q(-d, d)" /> in the second quadrant: there, both segments produce fields pointing in the same direction (<InlineMath math="+\hat{k}" />), yielding complete constructive interference!
              </p>
            </div>
          </div>
        </div>

        {/* Example 3.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 3.3 — Circular Arc with Radial Lead Wires
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A planar circuit carries steady current <InlineMath math="I = 6.00\text{ A}" />. It comprises a circular arc of radius <InlineMath math="R = 15.0\text{ cm} = 0.150\text{ m}" /> subtending an angle of <InlineMath math="\phi = 120^\circ = \frac{2\pi}{3}\text{ rad}" />, fed by two long, straight radial lead wires directed precisely toward and away from the center of curvature <InlineMath math="C" />. Calculate the magnitude of the net magnetic field at the center of curvature <InlineMath math="C" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="I = 6.00\text{ A}" />, <InlineMath math="R = 0.150\text{ m}" />, <InlineMath math="\phi = 120^\circ = \frac{2\pi}{3}\text{ rad}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Decompose the circuit into three sections: straight incoming radial wire, circular arc, and straight outgoing radial wire. For any point lying along the line of a straight current element, <InlineMath math="d\vec{\ell} \parallel \hat{r}" /> or <InlineMath math="d\vec{\ell} \parallel -\hat{r}" />. Therefore, <InlineMath math="d\vec{\ell} \times \hat{r} = 0" />, meaning straight radial segments produce strictly zero magnetic field at <InlineMath math="C" />. Only the curved arc contributes to <InlineMath math="\vec{B}_C" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                For a circular arc of radius <InlineMath math="R" /> subtending angle <InlineMath math="\phi" /> (in radians):
              </p>
              <BlockMath math="B_{\text{net}} = B_{\text{arc}} = \frac{\mu_0 I}{4\pi R} \phi" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B_{\text{net}} = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(6.00\text{ A})}{4\pi (0.150\text{ m})} \left(\frac{2\pi}{3}\right)" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B_{\text{net}} = \frac{10^{-7} \times 6.00}{0.150} \times \frac{2\pi}{3} = (40.0 \times 10^{-7}) \times \frac{2\pi}{3} = \frac{80\pi}{3} \times 10^{-7}\text{ T} \approx 8.38 \times 10^{-6}\text{ T} = 8.38\text{ }\mu\text{T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Radial Wires Contribution: <InlineMath math="B_{\text{leads}} \equiv 0.00\text{ T}" /></div>
                <div>• Total Field at Center: <InlineMath math="B_C = \frac{80\pi}{3} \times 10^{-7}\text{ T} \approx 8.38\text{ }\mu\text{T}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                This fundamental result demonstrates why experimental coils use radial twisted-pair feed wires: they contribute zero magnetic field along their line of approach, ensuring that experimental measurements at the center isolate the circular arc alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 09: Common Misconceptions ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <HelpCircle className="w-4 h-4" />
          <span>Section 09 • Misconception Analysis</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Common Student Pitfalls
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "The magnetic field of a long straight wire decreases as 1/r²."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> The field of an <em>infinitesimal element</em> falls off as <InlineMath math="1/r^2" />, but when integrated along the infinite length of the conductor, the contributions from distant elements add up such that the integrated field falls off as <InlineMath math="1/r" />: <InlineMath math="B = \frac{\mu_0 I}{2\pi r}" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "Magnetic field lines originate at positive currents and terminate at negative currents."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> Magnetic field lines have no beginnings or ends. They form continuous, unbroken closed loops around conductors, embodying Gauss's Law for Magnetism (<InlineMath math="\nabla \cdot \vec{B} = 0" />) and the absence of isolated magnetic monopoles.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 10: Module Synthesis & Key Equations ── */}
      <section className="space-y-4 border-t border-white/10 pt-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 10 • Module Synthesis & Key Equations</span>
        </div>
        <h2 className="text-2xl font-bold text-white font-heading tracking-tight">
          Module 03 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Biot–Savart Vector Law
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="d\vec{B} = \frac{\mu_0}{4\pi}\frac{I(d\vec{\ell} \times \hat{r})}{r^2}" />
            </div>
            <p className="text-slate-400 text-[11px]">Fundamental inverse-square differential relation of magnetostatics.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Finite Straight Conductor
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B = \frac{\mu_0 I}{4\pi R}(\sin\alpha + \sin\beta)" />
            </div>
            <p className="text-slate-400 text-[11px]">Angular integration between subtended boundary angles.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Infinitely Long Wire
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{infinite}} = \frac{\mu_0 I}{2\pi R}" />
            </div>
            <p className="text-slate-400 text-[11px]">Cylindrically symmetric 1/R falloff around straight wire.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Semi-Infinite Wire
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{semi}} = \frac{\mu_0 I}{4\pi R} = \frac{1}{2}B_{\text{infinite}}" />
            </div>
            <p className="text-slate-400 text-[11px]">Point aligned with one end of an infinite ray conductor.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
