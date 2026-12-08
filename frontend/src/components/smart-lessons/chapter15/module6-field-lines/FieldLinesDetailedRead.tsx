import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { FieldLinesLab } from './FieldLinesLab';
import { Compass, ShieldAlert, Sparkles, CheckCircle2, AlertCircle, Layers } from 'lucide-react';

export const FieldLinesDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 06</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Electric Field Lines & Geometrical Mapping
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Faraday&apos;s lines of force, the six immutable mathematical theorems of field lines, solid angle derivations of the inverse-square law, and longitudinal tension vs lateral pressure.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <FieldLinesLab />

      {/* Section 1: Faraday's Geometrical Intuition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          1. Faraday&apos;s Visual Paradigm: Lines of Force
        </h2>
        <p>
          To visualize the continuous spatial distribution of electric field vectors without cluttering diagrams with infinite vector arrows, Michael Faraday introduced the concept of <strong className="text-white">electric field lines</strong> (historically termed <em>lines of force</em>). An electric field line is an imaginary continuous curve drawn through a region of space such that the tangent to the curve at any point coincides exactly with the direction of the electric field vector <InlineMath math="\vec{E}" /> at that point.
        </p>
      </section>

      {/* Section 2: Six Immutable Theorems */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <CheckCircle2 className="w-6 h-6 text-amber-400" />
          2. The Six Immutable Mathematical Theorems of Field Lines
        </h2>

        <div className="space-y-4">
          {/* Rule 1 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 1: Continuous Trajectories from Positive to Negative Charges
            </h3>
            <p className="text-sm text-slate-300">
              Electrostatic field lines originate smoothly on positive charges (or at infinity) and terminate on negative charges (or extend to infinity). They cannot begin or terminate in empty source-free space.
            </p>
          </div>

          {/* Rule 2 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 2: Tangency Defines Field Direction
            </h3>
            <p className="text-sm text-slate-300">
              The tangent unit vector <InlineMath math="\hat{t} = \frac{d\vec{r}}{ds}" /> to a field line at any point <InlineMath math="P" /> is parallel to the electric field vector <InlineMath math="\vec{E}(P)" />. The arrowhead indicates the physical direction along which a positive test charge would initially accelerate if released from rest.
            </p>
          </div>

          {/* Rule 3 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 3: Non-Intersection Theorem (Vector Uniqueness)
            </h3>
            <p className="text-sm text-slate-300">
              Two electric field lines can <strong className="text-white">never intersect</strong>. If two lines crossed at a single point, tangents drawn to each line at the intersection would point in two distinct directions. This would imply two different resultant electric field vectors at the same physical point, which is mathematically impossible for a single-valued vector field.
            </p>
          </div>

          {/* Rule 4 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 4: Absence of Closed Electrostatic Loops (Conservative Nature)
            </h3>
            <p className="text-sm text-slate-300">
              Electrostatic field lines <strong className="text-white">never form closed loops</strong>.
            </p>
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-slate-300">
              <strong className="text-red-400">Formal Mathematical Proof:</strong> The electrostatic field is strictly conservative, meaning its closed line integral vanishes identically:
              <BlockMath math="\oint_C \vec{E} \cdot d\vec{l} = 0" />
              If an electric field line formed a closed loop <InlineMath math="C" />, traversing a test charge <InlineMath math="q" /> once around this loop in the direction of <InlineMath math="\vec{E}" /> would mean <InlineMath math="\vec{E} \cdot d\vec{l} = E\, dl > 0" /> everywhere along the loop. The closed line integral would then evaluate to:
              <BlockMath math="\oint_C \vec{E} \cdot d\vec{l} = \oint_C E \, dl > 0" />
              This creates an irreconcilable contradiction with the law of conservation of energy. Therefore, closed field loops cannot exist in electrostatics! (Note: Induced non-conservative electric fields generated by time-varying magnetic fluxes via Faraday&apos;s law do form closed loops, but those are electrodynamic, not electrostatic).
            </div>
          </div>

          {/* Rule 5 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 5: Charge Proportionality (<InlineMath math="N \propto |Q|" />)
            </h3>
            <p className="text-sm text-slate-300">
              The number of field lines <InlineMath math="N" /> originating from or terminating on a charge is directly proportional to its magnitude <InlineMath math="|Q|" />. If 8 lines emerge from a charge <InlineMath math="+Q" />, exactly 16 lines must emerge from <InlineMath math="+2Q" />.
            </p>
          </div>

          {/* Rule 6 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-amber-300">
              Rule 6: Field Strength Proportional to Line Density
            </h3>
            <p className="text-sm text-slate-300">
              The relative spacing of field lines visually conveys electric field intensity: where field lines are crowded densely together, <InlineMath math="|\vec{E}|" /> is strong; where lines diverge and spread far apart, <InlineMath math="|\vec{E}|" /> is weak.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Solid Angle Proof of Inverse Square Law */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          3. Solid Angle Proof: How Field Lines Guarantee <InlineMath math="1/r^2" /> Scaling
        </h2>
        <p>
          Consider an isolated point charge <InlineMath math="Q" /> emitting <InlineMath math="N" /> field lines isotropically into a solid angle of <InlineMath math="4\pi" /> steradians.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <p className="text-sm text-slate-300">
            Consider a cone of small solid angle <InlineMath math="\Delta\Omega" /> radiating outwards from the charge. The number of field lines confined within this solid angle is constant, <InlineMath math="\Delta N" />.
          </p>
          <p className="text-sm text-slate-300">
            At a radial distance <InlineMath math="r_1" />, the cross-sectional area intercepting these lines is:
          </p>
          <BlockMath math="\Delta A_1 = r_1^2 \, \Delta\Omega" />
          <p className="text-sm text-slate-300">
            The aerial line density (number of lines per unit perpendicular area) at distance <InlineMath math="r_1" /> is:
          </p>
          <BlockMath math="\rho_1 = \frac{\Delta N}{\Delta A_1} = \frac{\Delta N}{r_1^2 \, \Delta\Omega}" />
          <p className="text-sm text-slate-300">
            At a greater distance <InlineMath math="r_2" />, the exact same <InlineMath math="\Delta N" /> lines pass through an expanded area <InlineMath math="\Delta A_2 = r_2^2 \, \Delta\Omega" />:
          </p>
          <BlockMath math="\rho_2 = \frac{\Delta N}{\Delta A_2} = \frac{\Delta N}{r_2^2 \, \Delta\Omega} \implies \frac{\rho_1}{\rho_2} = \frac{r_2^2}{r_1^2}" />
          <p className="text-sm text-amber-300 font-semibold">
            Because electric field intensity <InlineMath math="E" /> is proportional to line density <InlineMath math="\rho" />, the conservation of field lines across expanding 3D spherical wavefronts naturally produces Coulomb&apos;s inverse-square falloff: <InlineMath math="E \propto \frac{1}{r^2}" />!
          </p>
        </div>
      </section>

      {/* Section 4: Longitudinal Tension and Lateral Pressure */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Faraday&apos;s Mechanical Picture: Tension & Lateral Pressure
        </h2>
        <p>
          Faraday provided an intuitive mechanical model that makes the behavior of interacting charges unforgettable:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-sky-400 mb-2">Longitudinal Tension (Elastic Strings)</h3>
            <p className="text-xs text-slate-300">
              Field lines behave like stretched elastic rubber strings that perpetually try to contract along their length. Between opposite charges (<InlineMath math="+Q" /> and <InlineMath math="-Q" />), field lines connect the two bodies directly; their longitudinal tension pulls the charges together, explaining <strong className="text-white">electrostatic attraction</strong>.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-amber-400 mb-2">Lateral Mutual Pressure</h3>
            <p className="text-xs text-slate-300">
              Adjacent field lines traveling in the same general direction exert a sideways mutual repulsion (lateral pressure) on one another. Between two like charges (<InlineMath math="+Q" /> and <InlineMath math="+Q" />), field lines bend away laterally to avoid crossing, pushing the charges apart and explaining <strong className="text-white">electrostatic repulsion</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 06 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>The tangent to an electric field line at any point gives the spatial orientation of <InlineMath math="\vec{E}" />.</li>
          <li>Field lines never intersect (vector uniqueness) and never form closed electrostatic loops (conservative field condition).</li>
          <li>Line density per unit normal area directly quantifies electric field magnitude (<InlineMath math="E \propto \Delta N / \Delta A_\perp" />).</li>
          <li>Geometric divergence of lines in 3D spherical geometry naturally proves the <InlineMath math="1/r^2" /> inverse-square law.</li>
        </ul>
      </footer>
    </article>
  );
};
