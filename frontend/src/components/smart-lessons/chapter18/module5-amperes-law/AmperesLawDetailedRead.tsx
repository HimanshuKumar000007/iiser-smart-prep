import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { AmperesLawLab } from './AmperesLawLab';
import {
  GitCommit,
  Compass,
  Zap,
  Target,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

export const AmperesLawDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 max-w-4xl mx-auto text-slate-200 leading-relaxed font-sans">
      {/* ── Section 01: Physical Motivation ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Sparkles className="w-4 h-4" />
          <span>Section 01 • Physical Motivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Magnetic Circulation: The Power of Integral Laws
        </h2>
        <p>
          In electrostatics, integrating Coulomb’s law over complex charge distributions can be analytically grueling. However, whenever a system exhibits high spatial symmetry—such as spherical, cylindrical, or planar symmetry—Gauss’s Law (<InlineMath math="\oint \vec{E} \cdot d\vec{A} = Q_{\text{enc}} / \varepsilon_0" />) reduces difficult differential integrals to one-line algebraic solutions.
        </p>
        <p>
          In magnetostatics, an identical conceptual breakthrough exists: <strong>Ampere’s Circuital Law</strong>. Formulated by André-Marie Ampère in 1826, this law relates the line integral of the magnetic field around any closed hypothetical loop (an <strong>Amperian loop</strong>) directly to the net steady electric current passing through the surface enclosed by that loop. Wherever high geometric symmetry makes the magnetic field tangential and constant along a chosen path, Ampere’s law allows us to bypass the cumbersome vector cross-products of Biot–Savart and calculate magnetic fields instantly.
        </p>
      </section>

      {/* ── Section 02: Fundamental Definitions & Right-Hand Rule ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <BookOpen className="w-4 h-4" />
          <span>Section 02 • Fundamental Definitions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Ampere’s Circuital Law and Sign Conventions
        </h2>
        <p>
          Let <InlineMath math="\mathcal{C}" /> be an arbitrary closed mathematical curve (an Amperian loop) bounding an open surface <InlineMath math="\mathcal{S}" />. If steady currents pierce through this surface, the circulation of the magnetic field along the closed loop is directly proportional to the total enclosed current.
        </p>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider font-mono">
            Statement of Ampere’s Circuital Law
          </h3>
          <p className="text-sm text-slate-300">
            The line integral of the magnetic field <InlineMath math="\vec{B}" /> around any closed loop is equal to <InlineMath math="\mu_0" /> times the total net electric current <InlineMath math="I_{\text{enclosed}}" /> threading through the area bounded by the loop:
          </p>
          <BlockMath math="\oint_{\mathcal{C}} \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{enclosed}}" />
          <p className="text-xs text-slate-400">
            where <InlineMath math="d\vec{\ell}" /> is an infinitesimal vector displacement directed along the chosen traversal direction of the loop.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
          <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
            Right-Hand Rule for Enclosed Current Sign Convention
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Curl the four fingers of your right hand around the Amperian loop in the direction of path integration (<InlineMath math="d\vec{\ell}" />). Your outstretched right thumb defines the <strong>positive current direction</strong>. Any current threading the enclosed surface in the direction of the thumb counts as <InlineMath math="+I" />, while any current passing in the opposite direction counts as <InlineMath math="-I" />:
          </p>
          <BlockMath math="I_{\text{enclosed}} = \sum I_{\text{positive}} - \sum I_{\text{negative}}" />
        </div>
      </section>

      {/* ── Section 03: Field of an Infinite Straight Wire ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Target className="w-4 h-4" />
          <span>Section 03 • Symmetry Proof</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 5.1: The Field of an Infinite Straight Conductor
        </h2>
        <p>
          Consider an infinitely long, thin straight wire carrying steady current <InlineMath math="I" />. Let us find the magnetic field at perpendicular distance <InlineMath math="r" /> from the wire.
        </p>

        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong>Step 1: Exploit cylindrical symmetry.</strong>
              <br />
              The physical system has complete translational symmetry along the wire axis and rotational symmetry about the wire axis. Therefore, the magnitude of <InlineMath math="\vec{B}" /> can depend only on the radial distance <InlineMath math="r" />: <InlineMath math="B = B(r)" />. Furthermore, by Oersted's right-hand rule, the field lines form concentric circles centered on the wire.
            </p>

            <p>
              <strong>Step 2: Choose a concentric circular Amperian loop.</strong>
              <br />
              Select a circular path of radius <InlineMath math="r" /> centered on the wire, lying in the plane perpendicular to the wire. At every point on this loop, the magnetic field <InlineMath math="\vec{B}" /> is tangent to the circle, meaning <InlineMath math="\vec{B} \parallel d\vec{\ell}" />:
            </p>
            <BlockMath math="\vec{B} \cdot d\vec{\ell} = B d\ell \cos(0^\circ) = B d\ell" />

            <p>
              <strong>Step 3: Evaluate the closed-loop circulation integral.</strong>
              <br />
              Since <InlineMath math="B" /> is constant at every point on the circle of radius <InlineMath math="r" />, it factors cleanly out of the integral:
            </p>
            <BlockMath math="\oint \vec{B} \cdot d\vec{\ell} = B \oint d\ell = B (2\pi r)" />

            <p>
              <strong>Step 4: Apply Ampere’s law.</strong>
              <br />
              The single wire threads directly through the circle, so <InlineMath math="I_{\text{enclosed}} = I" />:
            </p>
            <BlockMath math="B (2\pi r) = \mu_0 I \implies B = \frac{\mu_0 I}{2\pi r}" />
            <p className="text-xs text-emerald-400 font-mono">
              Notice how Ampere’s law derives the Biot–Savart infinite wire formula in just three lines of elementary algebra!
            </p>
          </div>
        </div>
      </section>

      {/* ── Section 04: Thick Cylindrical Conductor Derivation ── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Zap className="w-4 h-4" />
          <span>Section 04 • Thick Conductor Derivation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Derivation 5.2: Magnetic Field Inside and Outside a Solid Wire
        </h2>
        <p className="text-sm text-slate-300">
          Consider a long, solid cylindrical copper wire of physical radius <InlineMath math="R" /> carrying total current <InlineMath math="I" /> distributed <strong>uniformly</strong> across its cross-sectional area.
          The uniform current density is:
        </p>
        <BlockMath math="J = \frac{I}{\pi R^2} = \text{constant}" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Inside */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">
              Region 1: Inside the Wire (r ≤ R)
            </h4>
            <p className="text-xs text-slate-300">
              Draw an Amperian circle of radius <InlineMath math="r \le R" /> inside the conductor. The current enclosed by this smaller circle is only a fraction of the total current:
            </p>
            <BlockMath math="I_{\text{enc}} = J \times (\pi r^2) = \left(\frac{I}{\pi R^2}\right) (\pi r^2) = I \frac{r^2}{R^2}" />
            <p className="text-xs text-slate-300">
              Applying Ampere’s circuital law:
            </p>
            <BlockMath math="B (2\pi r) = \mu_0 I_{\text{enc}} = \mu_0 I \frac{r^2}{R^2}" />
            <p className="text-xs text-slate-300">
              Cancelling one power of <InlineMath math="r" />:
            </p>
            <BlockMath math="B_{\text{inside}}(r) = \frac{\mu_0 I r}{2\pi R^2} \quad (B \propto r)" />
            <p className="text-xs text-cyan-300 font-mono">
              The magnetic field grows strictly linearly with distance r from the central axis! At the center axis (r = 0), B = 0.
            </p>
          </div>

          {/* Outside */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider font-mono">
              Region 2: Outside the Wire (r ≥ R)
            </h4>
            <p className="text-xs text-slate-300">
              Draw an Amperian circle of radius <InlineMath math="r \ge R" /> outside the conductor. The circle encloses the entire cross-section of the wire:
            </p>
            <BlockMath math="I_{\text{enc}} = I" />
            <p className="text-xs text-slate-300">
              Applying Ampere’s circuital law:
            </p>
            <BlockMath math="B (2\pi r) = \mu_0 I \implies B_{\text{outside}}(r) = \frac{\mu_0 I}{2\pi r} \quad \left(B \propto \frac{1}{r}\right)" />
            <p className="text-xs text-emerald-300 font-mono">
              Outside the wire, the field behaves identically to an infinitely thin wire carrying the same total current.
            </p>
          </div>
        </div>

        {/* Surface Peak Note */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs font-mono">
          <strong>Peak Magnetic Field at Conductor Surface:</strong>
          <br />
          Both formulas agree at the boundary <InlineMath math="r = R" />:
          <BlockMath math="B_{\max} = B(R) = \frac{\mu_0 I}{2\pi R}" />
          The field increases linearly from 0 at the core, peaks at the surface <InlineMath math="r = R" />, and decays hyperbolically as <InlineMath math="1/r" /> outside.
        </div>
      </section>

      {/* ── Section 05: Interactive Physics Laboratory ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <GitCommit className="w-4 h-4" />
          <span>Section 05 • Interactive Simulation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Laboratory: Amperian Loop Circulation Explorer
        </h2>
        <p className="text-sm text-slate-300">
          Adjust the conductor radius <InlineMath math="R" /> and Amperian loop radius <InlineMath math="r" />. Observe how <InlineMath math="I_{\text{enc}}" /> scales quadratically with <InlineMath math="r" /> inside the wire, leading to a linear field rise, and clamps to <InlineMath math="I" /> outside the wire.
        </p>

        {/* Embedded Interactive Simulation Lab */}
        <AmperesLawLab />
      </section>

      {/* ── Section 06: Physical Applications (Coaxial Cable) ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <Compass className="w-4 h-4" />
          <span>Section 06 • Physical Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          Coaxial Cables: Perfect Magnetic Shielding
        </h2>
        <p>
          A standard television or RF coaxial cable consists of a central solid copper wire carrying forward current <InlineMath math="+I" />, surrounded by a cylindrical dielectric insulator, which is enclosed by a concentric outer braided cylindrical conductor carrying return current <InlineMath math="-I" />.
        </p>
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <h4 className="text-sm font-bold text-white font-heading">
            Application of Ampere’s Law to Coaxial Shielding
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Let us draw an Amperian circle of radius <InlineMath math="r" /> entirely outside the outer shield (<InlineMath math="r > R_{\text{outer}}" />):
          </p>
          <BlockMath math="I_{\text{enclosed}} = I_{\text{inner}} + I_{\text{outer}} = (+I) + (-I) = 0" />
          <p className="text-xs text-slate-300 leading-relaxed">
            By Ampere’s circuital law:
          </p>
          <BlockMath math="B (2\pi r) = \mu_0 I_{\text{enc}} = \mu_0 (0) = 0 \implies B \equiv 0 \quad (\text{outside cable})" />
          <p className="text-xs text-emerald-400 font-mono">
            The magnetic field outside an ideal coaxial cable is strictly ZERO! This prevents the cable from radiating electromagnetic interference (EMI) to neighboring circuits and shields sensitive high-frequency signals from external noise.
          </p>
        </div>
      </section>

      {/* ── Section 07: Conceptual Traps & Hazards ── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <span>Section 07 • Conceptual Traps & Examination Hazards</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading tracking-tight">
          IISER IAT Examination Traps for Ampere’s Law
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Trap 1: When Can Ampere’s Law Be Used to CALCULATE B?
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ampere’s circuital law <InlineMath math="\oint \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{enc}}" /> is <strong>always valid</strong> for steady currents. However, it is useful for <em>calculating</em> <InlineMath math="B" /> only when a closed loop can be chosen such that along every segment of the loop:
              <br />
              1. <InlineMath math="\vec{B}" /> is strictly parallel to <InlineMath math="d\vec{\ell}" /> with constant magnitude <InlineMath math="B" />, or
              <br />
              2. <InlineMath math="\vec{B}" /> is strictly perpendicular to <InlineMath math="d\vec{\ell}" /> (<InlineMath math="\vec{B} \cdot d\vec{\ell} = 0" />), or
              <br />
              3. <InlineMath math="\vec{B}" /> vanishes entirely (<InlineMath math="B = 0" />).
              <br />
              For finite wires, square loops, or circular loop axes, Ampere’s law remains true, but <InlineMath math="B" /> cannot be factored out of the integral. One must use the Biot–Savart law instead.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/90 border border-rose-500/30 space-y-2">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">
              Trap 2: The Non-Conservative Character of Magnetic Fields
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              In electrostatics, the closed line integral of electric field is always zero: <InlineMath math="\oint \vec{E} \cdot d\vec{\ell} = 0" />, which defines <InlineMath math="\vec{E}" /> as a <strong>conservative field</strong> with a unique scalar potential <InlineMath math="V" />.
              <br />
              In contrast, for a magnetic field:
            </p>
            <BlockMath math="\oint \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{enc}} \neq 0" />
            <p className="text-xs text-slate-300 leading-relaxed">
              Because the closed line integral does not vanish when current is enclosed, the magnetic field <InlineMath math="\vec{B}" /> is fundamentally <strong>NON-CONSERVATIVE</strong>! No single-valued scalar magnetic potential exists globally.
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
          Learn how to construct Amperian loops, evaluate enclosed currents, and calculate field distributions inside and outside thick conductors, coaxial cables, and hollow pipes.
        </p>

        {/* Example 5.1 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 5.1 — Solid Cylindrical Wire: Internal vs External Field Comparison
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Foundational
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A solid long cylindrical copper conductor of radius <InlineMath math="R = 5.00\text{ mm} = 5.00 \times 10^{-3}\text{ m}" /> carries a total steady current <InlineMath math="I = 25.0\text{ A}" /> uniformly distributed across its cross section. Calculate the magnitude of the magnetic field at:
              (a) an interior point at radius <InlineMath math="r_1 = 2.50\text{ mm} = \frac{1}{2}R" />, and
              (b) an exterior point at radius <InlineMath math="r_2 = 10.0\text{ mm} = 2R" />.
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="R = 5.00 \times 10^{-3}\text{ m}" />, <InlineMath math="I = 25.0\text{ A}" />, <InlineMath math="r_1 = 2.50 \times 10^{-3}\text{ m}" />, <InlineMath math="r_2 = 10.0 \times 10^{-3}\text{ m}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Apply Ampère’s circuital law <InlineMath math="\oint \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{encl}}" /> over a concentric circular Amperian loop of radius <InlineMath math="r" />. By cylindrical symmetry, <InlineMath math="B(2\pi r) = \mu_0 I_{\text{encl}}" />.
                For <InlineMath math="r_1 < R" />, the enclosed current is proportional to the enclosed cross-sectional area: <InlineMath math="I_{\text{encl}} = I (r_1^2 / R^2)" />.
                For <InlineMath math="r_2 \ge R" />, the entire current is enclosed: <InlineMath math="I_{\text{encl}} = I" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="B_{\text{in}}(r_1) = \frac{\mu_0 I r_1}{2\pi R^2}, \qquad B_{\text{out}}(r_2) = \frac{\mu_0 I}{2\pi r_2}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B_{\text{in}}(2.5\text{ mm}) = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(25.0\text{ A})(2.50 \times 10^{-3}\text{ m})}{2\pi (5.00 \times 10^{-3}\text{ m})^2}" />
              <BlockMath math="B_{\text{out}}(10.0\text{ mm}) = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(25.0\text{ A})}{2\pi (10.0 \times 10^{-3}\text{ m})}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B_{\text{in}} = \frac{2 \times 10^{-7} \times 25.0 \times 2.50 \times 10^{-3}}{25.0 \times 10^{-6}} = \frac{1.25 \times 10^{-8}}{25.0 \times 10^{-6}}\text{ T} = 5.00 \times 10^{-4}\text{ T} = 0.500\text{ mT}" />
              <BlockMath math="B_{\text{out}} = \frac{2 \times 10^{-7} \times 25.0}{10.0 \times 10^{-3}} = \frac{5.00 \times 10^{-6}}{10.0 \times 10^{-3}}\text{ T} = 5.00 \times 10^{-4}\text{ T} = 0.500\text{ mT}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Interior Field (<InlineMath math="r = R/2" />): <InlineMath math="B_{\text{in}} = 0.500\text{ mT} = 500\text{ }\mu\text{T}" /></div>
                <div>• Exterior Field (<InlineMath math="r = 2R" />): <InlineMath math="B_{\text{out}} = 0.500\text{ mT} = 500\text{ }\mu\text{T}" /></div>
                <div>• Surface Peak (<InlineMath math="r = R" />): <InlineMath math="B_{\max} = 1.000\text{ mT}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Notice the remarkable symmetry: the field at half-radius inside the wire (<InlineMath math="r = R/2" />) is exactly equal to the field at double-radius outside the wire (<InlineMath math="r = 2R" />). Because <InlineMath math="B_{\text{in}} \propto r" /> and <InlineMath math="B_{\text{out}} \propto 1/r" />, both equal exactly <InlineMath math="\frac{1}{2}B_{\max}" />.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 5.2 — Coaxial Transmission Cable: Complete Magnetic Self-Shielding
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Competitive Standard
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A coaxial cable consists of a solid inner conductor of radius <InlineMath math="a = 2.00\text{ mm}" /> carrying current <InlineMath math="I = 15.0\text{ A}" /> along <InlineMath math="+z" />. An outer cylindrical metallic sheath has inner radius <InlineMath math="b = 6.00\text{ mm}" /> and outer radius <InlineMath math="c = 8.00\text{ mm}" />, carrying an equal return current <InlineMath math="I = 15.0\text{ A}" /> along <InlineMath math="-z" />. Calculate the magnetic field at:
              (a) <InlineMath math="r = 4.00\text{ mm}" /> (in the dielectric insulating gap between conductors), and
              (b) <InlineMath math="r = 12.0\text{ mm}" /> (outside the entire cable).
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="a = 2.00\text{ mm}" />, <InlineMath math="b = 6.00\text{ mm}" />, <InlineMath math="c = 8.00\text{ mm}" />, inner current <InlineMath math="+I = +15.0\text{ A}" />, outer current <InlineMath math="-I = -15.0\text{ A}" />.
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                By Ampère's law, <InlineMath math="B(2\pi r) = \mu_0 I_{\text{encl}}" />.
                In the gap (<InlineMath math="a < r < b" />), the Amperian loop of radius <InlineMath math="r = 4.00\text{ mm}" /> encloses only the inner conductor: <InlineMath math="I_{\text{encl}} = +I = 15.0\text{ A}" />.
                Outside the cable (<InlineMath math="r > c" />), the Amperian loop of radius <InlineMath math="r = 12.0\text{ mm}" /> encloses both the inner current and the outer return current: <InlineMath math="I_{\text{encl}} = +I + (-I) = 0\text{ A}" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulations
              </p>
              <BlockMath math="B(r = 4.00\text{ mm}) = \frac{\mu_0 I}{2\pi r}, \qquad B(r = 12.0\text{ mm}) = \frac{\mu_0 (I - I)}{2\pi r} = 0" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <BlockMath math="B(4.00\text{ mm}) = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(15.0\text{ A})}{2\pi (4.00 \times 10^{-3}\text{ m})}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B(4.00\text{ mm}) = \frac{2 \times 10^{-7} \times 15.0}{4.00 \times 10^{-3}} = \frac{30.0 \times 10^{-7}}{4.00 \times 10^{-3}}\text{ T} = 7.50 \times 10^{-4}\text{ T} = 0.750\text{ mT}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• In Insulating Gap (<InlineMath math="r = 4.00\text{ mm}" />): <InlineMath math="B = 0.750\text{ mT} = 750\text{ }\mu\text{T}" /> (directed azimuthally along <InlineMath math="\hat{\phi}" />)</div>
                <div>• Outside Entire Cable (<InlineMath math="r = 12.0\text{ mm}" />): <InlineMath math="\vec{B} \equiv \vec{0}\text{ T}" /> (complete magnetic self-shielding)</div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                This demonstrates why coaxial cables are universally employed in laboratory oscilloscopes, radio frequency (RF) links, and audio lines: carrying the equal and opposite return current in an outer concentric sheath guarantees that zero stray magnetic field leaks into the laboratory environment, and external interference cannot couple in.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="p-6 rounded-2xl bg-[#090D24] border border-[#272B4B] space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-amber-300 font-heading">
              Example 5.3 — Thick Hollow Conducting Pipe with Uniform Current Density
            </h3>
            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
              Advanced IISER Track
            </span>
          </div>

          <div className="space-y-3 text-sm text-slate-300">
            <p>
              <strong className="text-white">Physical Situation:</strong> A thick hollow non-magnetic metal pipe has inner radius <InlineMath math="a = 1.00\text{ cm} = 0.010\text{ m}" /> and outer radius <InlineMath math="b = 3.00\text{ cm} = 0.030\text{ m}" />. It carries a steady direct current <InlineMath math="I = 40.0\text{ A}" /> uniformly distributed over its cross-sectional area. Determine the algebraic expression and numerical magnitude of the magnetic field at radius <InlineMath math="r = 2.00\text{ cm} = 0.020\text{ m}" /> (inside the metallic wall of the cylinder).
            </p>
            <p>
              <strong className="text-white">Given:</strong> <InlineMath math="a = 0.010\text{ m}" />, <InlineMath math="b = 0.030\text{ m}" />, <InlineMath math="I = 40.0\text{ A}" />, <InlineMath math="r = 0.020\text{ m}" /> (<InlineMath math="a < r < b" />).
            </p>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 1 — Identify the Governing Principle
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                The current density is uniform over the cross-sectional area <InlineMath math="A = \pi(b^2 - a^2)" />: <InlineMath math="J = \frac{I}{\pi(b^2 - a^2)}" />. An Amperian circular loop of radius <InlineMath math="r" /> lying inside the metal (<InlineMath math="a \le r \le b" />) encloses only the annular area from <InlineMath math="a" /> to <InlineMath math="r" />: <InlineMath math="A_{\text{encl}} = \pi(r^2 - a^2)" />.
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 2 — Write the Mathematical Formulation
              </p>
              <BlockMath math="I_{\text{encl}} = J \times \pi(r^2 - a^2) = I \left( \frac{r^2 - a^2}{b^2 - a^2} \right)" />
              <BlockMath math="B(2\pi r) = \mu_0 I_{\text{encl}} \implies B(r) = \frac{\mu_0 I}{2\pi r} \left( \frac{r^2 - a^2}{b^2 - a^2} \right)" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 3 — Substitute Quantities with Visible Units
              </p>
              <p className="text-xs sm:text-sm text-slate-300">
                Evaluate the area ratio:
              </p>
              <BlockMath math="\frac{r^2 - a^2}{b^2 - a^2} = \frac{(0.020\text{ m})^2 - (0.010\text{ m})^2}{(0.030\text{ m})^2 - (0.010\text{ m})^2} = \frac{0.0004 - 0.0001}{0.0009 - 0.0001} = \frac{0.0003}{0.0008} = \frac{3}{8} = 0.375" />
              <BlockMath math="I_{\text{encl}} = 0.375 \times 40.0\text{ A} = 15.0\text{ A}" />
              <BlockMath math="B(0.020\text{ m}) = \frac{(4\pi \times 10^{-7}\text{ T}\cdot\text{m/A})(15.0\text{ A})}{2\pi (0.020\text{ m})}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Step 4 — Evaluate Algebra & Arithmetic
              </p>
              <BlockMath math="B = \frac{2 \times 10^{-7} \times 15.0}{0.020} = \frac{3.00 \times 10^{-6}}{0.020}\text{ T} = 1.50 \times 10^{-4}\text{ T} = 0.150\text{ mT} = 150\text{ }\mu\text{T}" />
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Final Result
              </p>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-mono text-xs sm:text-sm space-y-1">
                <div>• Enclosed Current Fraction: <InlineMath math="I_{\text{encl}} = 15.0\text{ A}" /> (<InlineMath math="37.5\%" /> of total current)</div>
                <div>• Wall Field (<InlineMath math="r = 2.00\text{ cm}" />): <InlineMath math="B = 1.50 \times 10^{-4}\text{ T} = 0.150\text{ mT} = 150\text{ }\mu\text{T}" /></div>
              </div>
            </div>

            <div className="space-y-1 pt-2 border-t border-white/5">
              <p className="font-semibold text-amber-400 text-xs font-mono uppercase tracking-wider">
                Physical Interpretation
              </p>
              <p className="text-xs text-slate-400">
                Observe the boundary conditions: at the inner bore surface <InlineMath math="r = a" />, <InlineMath math="B(a) = 0" />, confirming that inside the entire hollow bore <InlineMath math="r < a" />, the magnetic field is identically zero. At the outer boundary <InlineMath math="r = b" />, <InlineMath math="B(b) = \frac{\mu_0 I}{2\pi b}" />, which smoothly connects to the exterior <InlineMath math="1/r" /> decay profile with no jump discontinuities.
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
              Incorrect: "Currents outside the Amperian loop do not create any magnetic field at the loop."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> The vector field <InlineMath math="\vec{B}" /> on the left side of <InlineMath math="\oint \vec{B} \cdot d\vec{\ell}" /> is the <strong>total</strong> magnetic field produced by ALL currents in the universe—both inside and outside the loop! However, when you integrate <InlineMath math="\vec{B} \cdot d\vec{\ell}" /> around the complete closed path, the contributions from outside currents integrate out to exactly zero. Only enclosed currents contribute to the net circulation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-xs font-bold text-rose-400 font-mono block">
              Incorrect: "Inside a hollow metal pipe carrying longitudinal current, B is maximum."
            </span>
            <p className="text-xs text-slate-300">
              <strong>Correction:</strong> An Amperian circle inside the hollow core encloses zero current (<InlineMath math="I_{\text{enc}} = 0" />). By cylindrical symmetry, <InlineMath math="B(2\pi r) = 0 \implies B \equiv 0" /> everywhere in the hollow interior!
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
          Module 05 Summary Compendium
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Ampere’s Circuital Law
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="\oint \vec{B} \cdot d\vec{\ell} = \mu_0 I_{\text{enclosed}}" />
            </div>
            <p className="text-slate-400 text-[11px]">Relates magnetic circulation to total threading current.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Solid Conductor (r ≤ R)
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{in}}(r) = \frac{\mu_0 I r}{2\pi R^2} \quad (B \propto r)" />
            </div>
            <p className="text-slate-400 text-[11px]">Linear increase from zero at core to peak at boundary.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Outside Conductor (r ≥ R)
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{out}}(r) = \frac{\mu_0 I}{2\pi r} \quad (B \propto 1/r)" />
            </div>
            <p className="text-slate-400 text-[11px]">Hyperbolic decay matching thin filament wire.</p>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-400 font-mono uppercase tracking-wider block text-[10px]">
              Hollow Cylinder Core
            </span>
            <div className="text-amber-300 font-mono">
              <InlineMath math="B_{\text{core}} \equiv 0 \quad (\text{since } I_{\text{enc}} = 0)" />
            </div>
            <p className="text-slate-400 text-[11px]">Complete absence of magnetic field inside hollow lumen.</p>
          </div>
        </div>
      </section>
    </article>
  );
};
