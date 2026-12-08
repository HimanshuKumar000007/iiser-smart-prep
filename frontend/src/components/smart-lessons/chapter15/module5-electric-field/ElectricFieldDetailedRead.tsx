import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ElectricFieldLab } from './ElectricFieldLab';
import { Compass, Zap, MoveRight, Layers, AlertCircle, BookOpen } from 'lucide-react';

export const ElectricFieldDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 05</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Electric Field & Charged Particle Dynamics
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          From Faraday&apos;s physical field concept and the infinitesimal test-charge limit to vector field superposition, parabolic kinematics, and J.J. Thomson&apos;s <InlineMath math="e/m" /> ratio analysis.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <ElectricFieldLab />

      {/* Section 1: Conceptual Origin & Operational Definition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          1. The Physical Concept of the Electric Field
        </h2>
        <p>
          In Newtonian physics, gravity and Coulomb forces were initially interpreted as <strong className="text-white">action-at-a-distance</strong>—forces acting instantaneously across empty space without any intermediary. Michael Faraday fundamentally overturned this picture by proposing that every charge modifies the surrounding fabric of space, establishing a persistent physical condition called an <strong className="text-white">electric field</strong> (<InlineMath math="\vec{E}" />). A second charge placed in this region interacts not directly with the distant source, but locally with the electric field present at its exact spatial coordinate.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Rigorous Operational Definition</span>
          <BlockMath math="\vec{E}(\vec{r}) = \lim_{q_0 \to 0} \frac{\vec{F}(\vec{r})}{q_0}" />
          <p className="text-sm text-slate-300">
            Where <InlineMath math="\vec{F}" /> is the electrostatic force experienced by a positive test charge <InlineMath math="q_0" /> placed at coordinate <InlineMath math="\vec{r}" />.
          </p>
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs text-slate-200">
            <strong className="text-amber-400">Why the limit <InlineMath math="q_0 \to 0" /> is essential:</strong> If the test charge carried a finite, macroscopic magnitude, its own electric field would exert forces on the source charges, causing them to displace or polarize (especially if the source is an ungrounded conductor). By taking the mathematical limit <InlineMath math="q_0 \to 0" />, we ensure that the probe measures the true, undisturbed ambient field of the original charge distribution.
          </div>
        </div>

        <p className="text-sm text-slate-300">
          The SI unit of electric field intensity is <strong className="text-white">Newton per Coulomb</strong> (<InlineMath math="\text{N}\cdot\text{C}^{-1}" />), which is dimensionally and physically identical to <strong className="text-white">Volt per meter</strong> (<InlineMath math="\text{V}\cdot\text{m}^{-1}" />).
        </p>
      </section>

      {/* Section 2: Point Charge and Superposition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Zap className="w-6 h-6 text-amber-400" />
          2. Field of a Point Charge & Vector Field Superposition
        </h2>
        <p>
          Substituting Coulomb&apos;s law into the definition of <InlineMath math="\vec{E}" />, the electric field at position <InlineMath math="\vec{r}" /> due to a point charge <InlineMath math="Q" /> located at the origin is:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3">
          <BlockMath math="\vec{E}(\vec{r}) = \frac{1}{4\pi\varepsilon_0} \frac{Q}{r^2} \hat{r} = \frac{1}{4\pi\varepsilon_0} \frac{Q}{r^3} \vec{r}" />
          <p className="text-sm text-slate-300">
            If the source charge is located at position vector <InlineMath math="\vec{r}'" />, the field evaluated at field point <InlineMath math="\vec{r}" /> is:
          </p>
          <BlockMath math="\vec{E}(\vec{r}) = \frac{1}{4\pi\varepsilon_0} \frac{Q}{|\vec{r} - \vec{r}'|^3} (\vec{r} - \vec{r}')" />
          <p className="text-sm text-slate-300">
            For an ensemble of <InlineMath math="N" /> discrete point charges <InlineMath math="q_1, q_2, \dots, q_N" /> located at positions <InlineMath math="\vec{r}_1, \vec{r}_2, \dots, \vec{r}_N" />, the net electric field at point <InlineMath math="\vec{r}" /> is the linear vector sum:
          </p>
          <BlockMath math="\vec{E}_{\text{net}}(\vec{r}) = \sum_{i=1}^N \vec{E}_i(\vec{r}) = \frac{1}{4\pi\varepsilon_0} \sum_{i=1}^N \frac{q_i}{|\vec{r} - \vec{r}_i|^3} (\vec{r} - \vec{r}_i)" />
        </div>
      </section>

      {/* Section 3: Kinematics in a Uniform Electric Field */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <MoveRight className="w-6 h-6 text-amber-400" />
          3. Kinematics of Charged Particles in a Uniform Field
        </h2>
        <p>
          When a particle of mass <InlineMath math="m" /> and charge <InlineMath math="q" /> is injected with initial horizontal velocity <InlineMath math="\vec{v}_0 = v_0 \hat{i}" /> into a region of uniform downward electric field <InlineMath math="\vec{E} = -E \hat{j}" /> between two parallel deflection plates of length <InlineMath math="L" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-4">
          <h3 className="text-base font-bold text-slate-100">Step-by-Step Derivation of Parabolic Trajectory:</h3>
          <p className="text-sm text-slate-300">
            The particle experiences an electrostatic force <InlineMath math="\vec{F} = q\vec{E} = -qE \hat{j}" />. By Newton&apos;s second law:
          </p>
          <BlockMath math="\vec{a} = \frac{\vec{F}}{m} = \frac{q\vec{E}}{m} \implies a_x = 0, \quad a_y = \frac{qE}{m}" />
          <p className="text-sm text-slate-300">
            Since <InlineMath math="a_x = 0" />, the horizontal motion proceeds at constant velocity:
          </p>
          <BlockMath math="x(t) = v_0 t \implies t = \frac{x}{v_0}" />
          <p className="text-sm text-slate-300">
            The vertical displacement as a function of time is governed by uniform acceleration:
          </p>
          <BlockMath math="y(t) = \frac{1}{2} a_y t^2 = \frac{1}{2}\left(\frac{qE}{m}\right) t^2" />
          <p className="text-sm text-slate-300">
            Substituting <InlineMath math="t = x / v_0" /> eliminates time, yielding the trajectory equation:
          </p>
          <BlockMath math="y(x) = \left(\frac{qE}{2m v_0^2}\right) x^2" />
          <p className="text-sm text-emerald-400 font-semibold">
            This is strictly the equation of a parabola (<InlineMath math="y \propto x^2" />), perfectly analogous to the parabolic path of a projectile in a uniform gravitational field where <InlineMath math="g" /> is replaced by <InlineMath math="\frac{qE}{m}" />.
          </p>

          <h3 className="text-base font-bold text-slate-100 mt-4">Transverse Deflection and Exit Angle:</h3>
          <p className="text-sm text-slate-300">
            The total time of flight through plates of length <InlineMath math="L" /> is <InlineMath math="t_{\text{exit}} = \frac{L}{v_0}" />. The vertical displacement upon exiting the field is:
          </p>
          <BlockMath math="y_{\text{exit}} = \frac{q E L^2}{2 m v_0^2}" />
          <p className="text-sm text-slate-300">
            The vertical velocity component acquired at the plate exit is:
          </p>
          <BlockMath math="v_y = a_y t_{\text{exit}} = \frac{q E L}{m v_0}" />
          <p className="text-sm text-slate-300">
            The deflection angle <InlineMath math="\theta" /> of the particle&apos;s velocity vector relative to the horizontal is:
          </p>
          <BlockMath math="\tan\theta = \frac{v_y}{v_x} = \frac{q E L}{m v_0^2}" />
        </div>

        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm text-slate-300">
          <strong className="text-purple-300">Historical Milestone — J.J. Thomson&apos;s Discovery of the Electron (1897):</strong> In his cathode ray experiments, J.J. Thomson combined crossed electric and magnetic fields to balance electric deflection against magnetic deflection (<InlineMath math="qE = qvB \implies v = E/B" />). By measuring the electric deflection <InlineMath math="y = \frac{e E L^2}{2 m_e v^2}" /> with known <InlineMath math="v" />, he determined the universal specific charge of the electron:
          <BlockMath math="\frac{e}{m_e} \approx 1.7588 \times 10^{11}\ \text{C}\cdot\text{kg}^{-1}" />
          This was more than 1700 times larger than the specific charge of the hydrogen ion (<InlineMath math="\text{H}^+" />), proving that electrons are subatomic constituents of all matter!
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 05 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>The electric field is an objective physical reality: <InlineMath math="\vec{E} = \lim_{q_0 \to 0}\frac{\vec{F}}{q_0}" />.</li>
          <li>For a point charge, <InlineMath math="\vec{E} \propto 1/r^2" />, radiating radially outwards from positive charges and inwards toward negative charges.</li>
          <li>In a uniform electric field, a charged particle undergoes parabolic motion with constant acceleration <InlineMath math="\vec{a} = \frac{q\vec{E}}{m}" />.</li>
          <li>The vertical deflection <InlineMath math="y \propto \frac{q}{m}" /> is directly proportional to the particle&apos;s specific charge.</li>
        </ul>
      </footer>
    </article>
  );
};
