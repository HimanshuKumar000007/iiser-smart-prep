import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { CircularLoopFieldLab } from './CircularLoopFieldLab';
import {
  CircleDot,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const CircularLoopFieldDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          The Circular Current Loop: The Quantum of Macroscopic Magnetism
        </h2>
        <p>
          While straight wires create concentric circulating magnetic field lines, bending a wire into a closed circle concentrates the magnetic flux through its interior. Inside the loop, the magnetic contributions from every infinitesimal arc segment combine constructively along the central axis, creating an intense, directed magnetic fountain that emerges from one face of the loop and curves around to enter the opposite face.
        </p>
        <p>
          This geometry makes the circular current loop the fundamental building block of modern magnetic technology. From MRI gradient coils and particle-confinement Helmholtz coils to electric motors and superconducting electromagnets, understanding the exact spatial magnetic profile of a circular loop is indispensable. Furthermore, on atomic scales, orbiting electrons behave precisely like microscopic circular current loops, establishing the physical bridge between macroscopic electromagnetism and atomic magnetic moments.
        </p>
      </section>

      {/* ── Section 02: Geometric Formulation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Geometric Setup & Symmetry</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Axial Geometry and Orthogonal Vector Cancellation
        </h2>
        <p>
          Consider a circular conducting loop of radius <InlineMath math="R" /> carrying a steady counterclockwise current <InlineMath math="I" />. Place the loop in the <InlineMath math="y-z" /> plane with its center at the origin <InlineMath math="O(0, 0, 0)" />. The central symmetry axis of the loop coincides with the <InlineMath math="x" />-axis. We wish to compute the magnetic field vector <InlineMath math="\vec{B}" /> at an arbitrary axial field point <InlineMath math="P(x, 0, 0)" /> located at distance <InlineMath math="x" /> from the center.
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Symmetry Analysis of Infinitesimal Contributions
          </h3>
          <p className="text-sm text-slate-300">
            Consider an infinitesimal element <InlineMath math="d\vec{\ell}" /> on the loop perimeter. The straight-line distance from any perimeter element to the axial point <InlineMath math="P" /> is identically constant:
          </p>
          <BlockMath math="r = \sqrt{R^2 + x^2}" />
          <p className="text-xs text-slate-300 leading-relaxed">
            Because <InlineMath math="d\vec{\ell}" /> lies along the tangent to the circle in the <InlineMath math="y-z" /> plane, and the displacement vector <InlineMath math="\vec{r}" /> extends from the perimeter to the <InlineMath math="x" />-axis, the vector <InlineMath math="d\vec{\ell}" /> is <strong>strictly perpendicular</strong> to <InlineMath math="\hat{r}" /> for every point on the loop:
          </p>
          <BlockMath math="|d\vec{\ell} \times \hat{r}| = d\ell \sin(90^\circ) = d\ell" />
        </div>
      </section>

      {/* ── Section 03: Complete Derivation ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Step-by-Step Mathematical Derivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 4.1: The Exact Axial Magnetic Field Formula
        </h2>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Write the magnitude of the differential magnetic field.</strong>
              <br />
              Applying the Biot–Savart law to the current element:
            </p>
            <BlockMath math="dB = \frac{\mu_0}{4\pi} \frac{I\,d\ell}{r^2} = \frac{\mu_0}{4\pi} \frac{I\,d\ell}{R^2 + x^2}" />

            <p>
              <strong>Step 2: Resolve dB into axial and transverse components.</strong>
              <br />
              The vector <InlineMath math="d\vec{B}" /> is perpendicular to <InlineMath math="\vec{r}" /> and tilted at angle <InlineMath math="\alpha" /> to the <InlineMath math="x" />-axis, where <InlineMath math="\cos\alpha = \frac{R}{r} = \frac{R}{\sqrt{R^2 + x^2}}" />:
            </p>
            <BlockMath math="dB_x = dB \cos\alpha = dB \left(\frac{R}{r}\right), \qquad dB_\perp = dB \sin\alpha" />

            <p>
              <strong>Step 3: Prove cancellation of the perpendicular component by diametrical symmetry.</strong>
              <br />
              For every current element <InlineMath math="d\vec{\ell}" /> on the loop, there exists a diametrically opposite element <InlineMath math="d\vec{\ell}' = -d\vec{\ell}" />. The perpendicular components <InlineMath math="dB_\perp" /> produced by these two elements are equal in magnitude and point in exactly opposite directions in the <InlineMath math="y-z" /> plane:
            </p>
            <BlockMath math="\int_{\text{loop}} dB_\perp = 0 \implies \vec{B}_\perp \equiv 0" />

            <p>
              <strong>Step 4: Integrate the axial components around the perimeter.</strong>
              <br />
              Since all axial components <InlineMath math="dB_x" /> point in the same direction along <InlineMath math="+x" />, they sum up constructively:
            </p>
            <BlockMath math="B_x = \int dB_x = \int \frac{\mu_0}{4\pi} \frac{I\,d\ell}{r^2} \left(\frac{R}{r}\right) = \frac{\mu_0 I R}{4\pi r^3} \int_{\text{loop}} d\ell" />
            <p>
              The integral of <InlineMath math="d\ell" /> around the perimeter of the circular loop is simply its circumference <InlineMath math="2\pi R" />:
            </p>
            <BlockMath math="B_x = \frac{\mu_0 I R}{4\pi (R^2 + x^2)^{3/2}} (2\pi R) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}" />
            <p>
              For a tightly wound coil of <InlineMath math="N" /> turns, the contributions of all turns superimpose linearly:
            </p>
            <BlockMath math="B(x) = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}" />
          </div>
        </div>
      </section>

      {/* ── Section 04: Limiting Cases & Circular Arcs ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Limiting Cases and Circular Arcs</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Special Limits and Arbitrary Circular Arcs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Limit 1: Field at the Exact Center (x = 0)
            </h4>
            <p className="text-xs text-slate-300">
              Substituting <InlineMath math="x = 0" /> into the axial formula:
            </p>
            <BlockMath math="B(0) = \frac{\mu_0 N I R^2}{2(R^2)^{3/2}} = \frac{\mu_0 N I}{2 R}" />
            <p className="text-xs text-slate-400">
              This is the maximum magnetic field produced by the loop anywhere in space.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              Limit 2: Far-Field Asymptotic Dipole (x ≫ R)
            </h4>
            <p className="text-xs text-slate-300">
              When <InlineMath math="x \gg R" />, we approximate <InlineMath math="(R^2 + x^2)^{3/2} \approx x^3" />:
            </p>
            <BlockMath math="B(x) \approx \frac{\mu_0 N I R^2}{2 x^3} = \frac{\mu_0 (N I \pi R^2)}{2\pi x^3} = \frac{\mu_0 \mu}{2\pi x^3} = \frac{\mu_0}{4\pi}\frac{2\mu}{x^3}" />
            <p className="text-xs text-slate-400">
              where <InlineMath math="\mu = N I (\pi R^2) = N I A" /> is the magnetic dipole moment! This matches an electrostatic dipole <InlineMath math="E = \frac{1}{4\pi\varepsilon_0}\frac{2p}{x^3}" /> exactly.
            </p>
          </div>
        </div>

        {/* Circular Arc Derivation */}
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
            Magnetic Field at the Center of a Circular Arc
          </h4>
          <p className="text-xs text-slate-300">
            If a wire is bent into a circular arc of radius <InlineMath math="R" /> subtending an angle <InlineMath math="\phi" /> (in radians) at the center:
          </p>
          <BlockMath math="B_{\text{arc}} = \frac{\phi}{2\pi} \times B_{\text{complete loop}} = \left(\frac{\phi}{2\pi}\right) \left(\frac{\mu_0 I}{2R}\right) = \frac{\mu_0 I \phi}{4\pi R}" />
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-2">
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Semicircle (φ = π)</span>
              <span className="text-amber-300 font-bold">B = μ₀I / 4R</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Quadrant (φ = π/2)</span>
              <span className="text-sky-300 font-bold">B = μ₀I / 8R</span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Full Circle (φ = 2π)</span>
              <span className="text-emerald-300 font-bold">B = μ₀I / 2R</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <CircleDot className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Circular Current Loop Field Explorer
        </h2>
        <p className="text-sm text-slate-300">
          Manipulate the coil parameters and position cursor <InlineMath math="x" /> to track the bell-shaped field decay along the axis. Note the inflection points at <InlineMath math="x = \pm R/2" /> where the curvature changes sign.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <CircularLoopFieldLab />
      </section>

      {/* ── Section 06: Physical Applications (Helmholtz Coils) ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Helmholtz Coils: Generating Uniform Magnetic Fields
        </h2>
        <p>
          A single circular coil produces a highly non-uniform magnetic field that decays continuously as you move away from the center. To produce a large volume of <strong>highly uniform magnetic field</strong> in laboratory experiments (such as measuring the electron's specific charge <InlineMath math="e/m" />), German physicist Hermann von Helmholtz devised the <strong>Helmholtz Coil configuration</strong>.
        </p>
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">
            The Helmholtz Separation Criterion: d = R
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Two identical circular coaxial coils of radius <InlineMath math="R" /> carrying identical currents in the same direction are placed parallel to each other at a separation equal to their radius: <InlineMath math="d = R" />.
          </p>
          <p className="text-xs text-slate-300 leading-relaxed">
            Why does this work? For each coil, the second derivative of the axial field vanishes at <InlineMath math="x = R/2" />:
          </p>
          <BlockMath math="\left.\frac{d^2 B}{dx^2}\right|_{x = R/2} = 0 \quad (\text{Point of Inflection})" />
          <p className="text-xs text-slate-300 leading-relaxed">
            At the midpoint between the two coils (<InlineMath math="x = R/2" /> from each coil), the downward curvature of the field from one coil is exactly cancelled by the upward curvature from the other! Both <InlineMath math="\frac{dB}{dx} = 0" /> and <InlineMath math="\frac{d^2B}{dx^2} = 0" />, producing a region of extraordinary uniformity with field:
          </p>
          <BlockMath math="B_{\text{Helmholtz}} = 2 \times B(R/2) = 2 \times \frac{\mu_0 N I R^2}{2(R^2 + R^2/4)^{3/2}} = \left(\frac{8}{5\sqrt{5}}\right) \frac{\mu_0 N I}{R} \approx 0.716 \frac{\mu_0 N I}{R}" />
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps for Circular Loops
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: Finding the Distance Where B(x) = B(0) / 8
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              This is a perennial favorite in competitive physics exams:
              <br />
              Setting <InlineMath math="\frac{B(x)}{B(0)} = \frac{R^3}{(R^2 + x^2)^{3/2}} = \frac{1}{8}" />.
              <br />
              Taking the reciprocal: <InlineMath math="\frac{(R^2 + x^2)^{3/2}}{R^3} = 8 = 2^3" />.
              <br />
              Raising both sides to the power <InlineMath math="2/3" />: <InlineMath math="R^2 + x^2 = 4R^2 \implies x^2 = 3R^2 \implies x = \sqrt{3}R" />.
              <br />
              Students frequently guess <InlineMath math="x = 2R" /> or <InlineMath math="x = 8R" />; always perform the algebraic power correctly!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: Rewinding a Wire into a Coil with n Turns
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              A wire of fixed total length <InlineMath math="L" /> is initially bent into a single turn (<InlineMath math="N_1 = 1" />, <InlineMath math="2\pi R_1 = L \implies R_1 = \frac{L}{2\pi}" />), producing center field <InlineMath math="B_1 = \frac{\mu_0 I}{2 R_1}" />.
              <br />
              If the same wire is now rewound into <InlineMath math="n" /> circular turns (<InlineMath math="N_2 = n" />), the new radius becomes <InlineMath math="R_2 = \frac{L}{2\pi n} = \frac{R_1}{n}" />.
              <br />
              The new center field is:
            </p>
            <BlockMath math="B_2 = \frac{\mu_0 n I}{2 R_2} = \frac{\mu_0 n I}{2 (R_1/n)} = n^2 \left(\frac{\mu_0 I}{2 R_1}\right) = n^2 B_1" />
            <p className="text-xs text-slate-300 font-mono">
              The magnetic field at the center scales as n² (not n!), because both the turn count multiplies by n AND the radius shrinks by n!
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
          Work through these standard textbook examples to master axial field derivations, Helmholtz coil optimizations, and far-field dipole approximations.
        </p>

        {/* Example 4.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 4.1 — Axial Distance for Specified Fractional Field Reduction
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A flat circular coil of radius <InlineMath math="R = 10.0\text{ cm} = 0.100\text{ m}" /> carries a steady direct current <InlineMath math="I" />. At what distance <InlineMath math="x" /> along the central perpendicular axis from the center of the coil does the magnetic field drop to exactly <InlineMath math="\frac{1}{8}" /> of its central value?
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.100\text{ m}" />, <InlineMath math="B(x) = \frac{1}{8} B(0)" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The magnetic field along the central axis of a circular loop is given by <InlineMath math="B(x) = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}" />. At the center (<InlineMath math="x = 0" />), the field is <InlineMath math="B(0) = \frac{\mu_0 I}{2R}" />. Formulate the ratio <InlineMath math="B(x)/B(0)" /> and solve algebraically for <InlineMath math="x" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="\frac{B(x)}{B(0)} = \frac{\frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}}{\frac{\mu_0 I}{2R}} = \frac{R^3}{(R^2 + x^2)^{3/2}} = \left( 1 + \frac{x^2}{R^2} \right)^{-3/2}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Equating this expression to the given fractional reduction <InlineMath math="\frac{1}{8}" />:
              </p>
              <BlockMath math="\left( 1 + \frac{x^2}{R^2} \right)^{-3/2} = \frac{1}{8} \implies \left( 1 + \frac{x^2}{R^2} \right)^{3/2} = 8 = 2^3" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities & Invert Powers
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Taking the <InlineMath math="2/3" /> power of both sides:
              </p>
              <BlockMath math="1 + \frac{x^2}{R^2} = (2^3)^{2/3} = 2^2 = 4 \implies \frac{x^2}{R^2} = 3 \implies x = \pm \sqrt{3}R" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="x = \sqrt{3} \times (0.100\text{ m}) \approx 1.732 \times 0.100\text{ m} = 0.1732\text{ m} = 17.32\text{ cm}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Exact Analytical Expression: <InlineMath math="x = \pm \sqrt{3}R" /></div>
                <div>• Numerical Distance: <InlineMath math="x = \pm 17.32\text{ cm}" /> (symmetric on both sides of the coil plane)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                The magnetic field falls off steeply beyond the loop radius: at <InlineMath math="x = R" />, <InlineMath math="B(R)/B(0) = 2^{-3/2} \approx 35.4\%" />, and by <InlineMath math="x = \sqrt{3}R \approx 1.73R" />, it has already plummeted to <InlineMath math="12.5\%" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 4.2 — Helmholtz Coil Pair Central Field & Flatness Verification
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A standard Helmholtz coil pair consists of two identical coaxial circular coils of radius <InlineMath math="R = 20.0\text{ cm} = 0.200\text{ m}" />, each wound with <InlineMath math="N = 100\text{ turns}" />, separated by axial distance <InlineMath math="d = R = 0.200\text{ m}" />. Both coils carry current <InlineMath math="I = 2.00\text{ A}" /> in the same sense. Calculate the magnetic field at the midpoint on the central axis between the two coils, and explain why this configuration provides an exceptionally uniform field.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.200\text{ m}" />, <InlineMath math="d = R = 0.200\text{ m}" />, <InlineMath math="N = 100" />, <InlineMath math="I = 2.00\text{ A}" />, midpoint distance to each coil <InlineMath math="x = d/2 = R/2 = 0.100\text{ m}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                By magnetic superposition, the total field at the midpoint is the sum of the fields of Coil 1 and Coil 2, both evaluated at axial distance <InlineMath math="x = R/2" />: <InlineMath math="B_{\text{net}} = B_1(R/2) + B_2(R/2) = 2 B_1(R/2)" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="B_{\text{mid}} = 2 \times \frac{\mu_0 N I R^2}{2\left[ R^2 + (R/2)^2 \right]^{3/2}} = \frac{\mu_0 N I R^2}{\left( \frac{5}{4} R^2 \right)^{3/2}} = \frac{\mu_0 N I R^2}{\left(\frac{5}{4}\right)^{3/2} R^3} = \left(\frac{4}{5}\right)^{3/2} \frac{\mu_0 N I}{R} = \frac{8}{5\sqrt{5}} \frac{\mu_0 N I}{R}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Notice the numerical factor: <InlineMath math="\frac{8}{5\sqrt{5}} = \frac{8}{5 \times 2.236068} \approx 0.71554" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B_{\text{mid}} = 0.71554 \times \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(100)(2.00\text{ A})}{0.200\text{ m}}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="\frac{\mu_0 N I}{R} = \frac{4\pi \times 10^{-7} \times 200}{0.200} = \frac{8\pi \times 10^{-5}}{0.200} = 4\pi \times 10^{-4}\text{ T} \approx 1.2566 \times 10^{-3}\text{ T}" />
              <BlockMath math="B_{\text{mid}} = 0.71554 \times (1.2566 \times 10^{-3}\text{ T}) \approx 8.992 \times 10^{-4}\text{ T} = 0.899\text{ mT} = 899\text{ }\mu\text{T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Midpoint Field: <InlineMath math="B_{\text{mid}} = \left(\frac{4}{5}\right)^{3/2} \frac{\mu_0 N I}{R} \approx 8.99 \times 10^{-4}\text{ T} = 0.899\text{ mT}" /></div>
                <div>• Field Uniformity Condition: <InlineMath math="\left.\frac{dB}{dx}\right|_{x_0} = 0" /> and <InlineMath math="\left.\frac{d^2B}{dx^2}\right|_{x_0} = 0" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Setting coil separation <InlineMath math="d = R" /> is a mathematical masterstroke: the negative second derivative of Coil 1 exactly cancels the negative second derivative of Coil 2, making the first three spatial derivatives (<InlineMath math="B', B'', B'''" />) vanish simultaneously at the midpoint. This produces a plateau of exceptional magnetic uniformity (<InlineMath math="\Delta B/B < 0.1\%" />) across a substantial volume.
              </p>
            </div>
          </div>
        </div>

        {/* Example 4.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 4.3 — Far-Field Magnetic Dipole Approximation vs Exact Formulation
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A compact circular loop of radius <InlineMath math="R = 5.00\text{ cm} = 0.050\text{ m}" /> carries a current <InlineMath math="I = 4.00\text{ A}" />. Calculate the exact axial magnetic field at distance <InlineMath math="x = 1.50\text{ m}" />. Compare this value with the magnetic dipole approximation <InlineMath math="B_{\text{dipole}} = \frac{\mu_0 m}{2\pi x^3}" /> (where <InlineMath math="m = I A" />), and determine the exact percentage error introduced by treating the loop as a point dipole.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 0.050\text{ m}" />, <InlineMath math="I = 4.00\text{ A}" />, <InlineMath math="x = 1.50\text{ m}" /> (<InlineMath math="x/R = 30" />).
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The exact axial magnetic field is <InlineMath math="B_{\text{exact}} = \frac{\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}" />. When <InlineMath math="x \gg R" />, we factor out <InlineMath math="x^3" /> to obtain the point dipole form <InlineMath math="B_{\text{dipole}} = \frac{\mu_0 (I \pi R^2)}{2\pi x^3} = \frac{\mu_0 m}{2\pi x^3}" />. The fractional error is given by binomial expansion: <InlineMath math="B_{\text{exact}} / B_{\text{dipole}} = \left(1 + \frac{R^2}{x^2}\right)^{-3/2} \approx 1 - \frac{3}{2}\frac{R^2}{x^2}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="m = I (\pi R^2) = (4.00\text{ A})\pi (0.050\text{ m})^2 = 0.010\pi\text{ A}\cdot\text{m}^2 \approx 0.031416\text{ A}\cdot\text{m}^2" />
              <BlockMath math="B_{\text{dipole}} = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(0.010\pi\text{ A}\cdot\text{m}^2)}{2\pi (1.50\text{ m})^3} = \frac{2 \times 10^{-7} \times 0.031416}{3.375}\text{ T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B_{\text{dipole}} = \frac{6.2832 \times 10^{-9}}{3.375}\text{ T} \approx 1.8617 \times 10^{-9}\text{ T} = 1.862\text{ nT}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Evaluating the exact field:
              </p>
              <BlockMath math="B_{\text{exact}} = \frac{(4\pi \times 10^{-7})(4.00)(0.050)^2}{2\left[ (0.050)^2 + (1.50)^2 \right]^{3/2}} = \frac{4\pi \times 10^{-9}}{2 (0.0025 + 2.25)^{3/2}} = \frac{2\pi \times 10^{-9}}{(2.2525)^{3/2}}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Percentage Error
              </p>
              <BlockMath math="(2.2525)^{3/2} \approx 3.38063 \implies B_{\text{exact}} \approx \frac{6.283185 \times 10^{-9}}{3.38063} \approx 1.8586 \times 10^{-9}\text{ T} = 1.859\text{ nT}" />
              <p className="text-xs sm:text-sm text-slate-300">
                Calculating the relative percentage error:
              </p>
              <BlockMath math="\text{Percentage Error} = \frac{|B_{\text{dipole}} - B_{\text{exact}}|}{B_{\text{exact}}} \times 100\% = \frac{1.8617 - 1.8586}{1.8586} \times 100\% \approx 0.167\%" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Dipole Approximation: <InlineMath math="B_{\text{dipole}} = 1.862\text{ nT}" /></div>
                <div>• Exact Axial Field: <InlineMath math="B_{\text{exact}} = 1.859\text{ nT}" /></div>
                <div>• Discrepancy: <InlineMath math="\approx +0.17\%" /> (the dipole approximation overestimates by less than two parts in a thousand)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Because the leading correction term scales as <InlineMath math="-\frac{3}{2}(R/x)^2" />, once distance exceeds 30 radii (<InlineMath math="x \ge 30R" />), macroscopic loops behave virtually indistinguishably from mathematical point magnetic dipoles.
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
          Common Student Errors
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "The magnetic field is uniform across the entire circular face of the loop."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> The center field <InlineMath math="B(0) = \frac{\mu_0 N I}{2R}" /> is a local minimum in the loop plane. As you move from the center outward toward the wire perimeter, the magnetic field diverges rapidly toward infinity near the wire surface!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "Straight lead wires connecting current into a circular loop do not contribute to center field."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> If the leads point directly along radial lines toward the center, their current elements <InlineMath math="d\vec{\ell}" /> are collinear with <InlineMath math="\hat{r}" /> (<InlineMath math="\theta = 0^\circ" />), so they contribute zero field. But if the leads are non-radial, their Biot–Savart contributions must be explicitly integrated!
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
          Module 04 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Axial Field of N-Turn Coil
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B(x) = \frac{\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}" />
            </div>
            <p className="text-slate-400 text-[11px]">Exact Biot–Savart integral along central symmetry axis.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Loop Center Field
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B(0) = \frac{\mu_0 N I}{2R}" />
            </div>
            <p className="text-slate-400 text-[11px]">Maximum field along axis; scales as 1/R.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Circular Arc Field
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{arc}} = \frac{\mu_0 I \phi}{4\pi R}" />
            </div>
            <p className="text-slate-400 text-[11px]">For arc subtending angle φ radians at curvature center.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Far-Field Dipole Asymptote
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B(x) \approx \frac{\mu_0}{4\pi}\frac{2\mu}{x^3} \quad (x \gg R)" />
            </div>
            <p className="text-slate-400 text-[11px]">Magnetic dipole moment μ = N I (π R²).</p>
          </div>
        </div>
      </section>
    </article>
  );
};
