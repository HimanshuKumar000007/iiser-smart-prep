import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { SuperpositionForcesLab } from './SuperpositionForcesLab';
import { Crosshair, Compass, Layers, ShieldAlert, AlertCircle, BookOpen } from 'lucide-react';

export const MultipleChargesDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 04</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Forces Between Multiple Charges & Superposition
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          The linear vector superposition principle, component-wise resolution, symmetric geometric polygons, null points, and Earnshaw&apos;s theorem on electrostatic instability.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <SuperpositionForcesLab />

      {/* Section 1: The Principle of Superposition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          1. The Principle of Linear Superposition
        </h2>
        <p>
          While Coulomb&apos;s law determines the interaction between two isolated point charges, realistic physical systems contain countless interacting charges. The fundamental postulate that bridges two-body electrostatics to arbitrary <InlineMath math="N" />-body systems is the <strong className="text-white">Principle of Superposition</strong>:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Formal Axiomatic Statement</span>
          <p className="text-sm text-slate-300">
            The total electrostatic force exerted on any given charge <InlineMath math="q_0" /> by a collection of <InlineMath math="N" /> discrete point charges <InlineMath math="q_1, q_2, \dots, q_N" /> is equal to the vector sum of the individual forces exerted on <InlineMath math="q_0" /> by each charge acting independently, as if all other charges were absent:
          </p>
          <BlockMath math="\vec{F}_{\text{net}} = \sum_{i=1}^N \vec{F}_{0i} = \frac{q_0}{4\pi\varepsilon_0} \sum_{i=1}^N \frac{q_i}{|\vec{r}_0 - \vec{r}_i|^3} (\vec{r}_0 - \vec{r}_i)" />
        </div>

        <p>
          This principle is a direct physical manifestation of the linearity of Maxwell&apos;s equations in classical electrodynamics. In quantum electrodynamics (QED), slight non-linear photon-photon scattering corrections appear only at unimaginably high field intensities (<InlineMath math="E \gtrsim 10^{18}\text{ V/m}" />). For all laboratory, condensed-matter, and astrophysical regimes, superposition is extraordinarily exact.
        </p>
      </section>

      {/* Section 2: Cartesian Orthogonal Decomposition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          2. Cartesian Orthogonal Component Resolution
        </h2>
        <p>
          In analytical calculations, direct vector summation is resolved into scalar sums along orthogonal coordinate axes:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3">
          <BlockMath math="F_{\text{net},x} = \sum_{i=1}^N F_{0i} \cos\theta_i, \quad F_{\text{net},y} = \sum_{i=1}^N F_{0i} \sin\theta_i, \quad F_{\text{net},z} = \sum_{i=1}^N F_{0i} \cos\phi_i" />
          <p className="text-sm text-slate-300">
            The resultant force magnitude and spatial direction in the <InlineMath math="xy" />-plane are obtained via:
          </p>
          <BlockMath math="|\vec{F}_{\text{net}}| = \sqrt{F_{\text{net},x}^2 + F_{\text{net},y}^2}, \qquad \tan\theta = \frac{F_{\text{net},y}}{F_{\text{net},x}}" />
        </div>
      </section>

      {/* Section 3: Null Points and Equilibrium in 1D Arrays */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Crosshair className="w-6 h-6 text-amber-400" />
          3. Null Points and Equilibrium in Two-Charge Systems
        </h2>
        <p>
          A <strong className="text-white">null point</strong> (or neutral point) is a spatial location where the resultant electrostatic force on a test charge vanishes identically (<InlineMath math="\vec{F}_{\text{net}} = \vec{0}" />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-sky-400 mb-2">Case I: Like Charges (<InlineMath math="q_1, q_2 > 0" /> or <InlineMath math="q_1, q_2 < 0" />)</h3>
            <p className="text-xs text-slate-300 mb-2">
              The null point lies strictly <strong className="text-white">between</strong> the two charges on the line segment connecting them. If separated by distance <InlineMath math="d" />, the distance <InlineMath math="x" /> from <InlineMath math="q_1" /> is:
            </p>
            <BlockMath math="\frac{k q_1 q_0}{x^2} = \frac{k q_2 q_0}{(d - x)^2} \implies x = \frac{d}{1 + \sqrt{\frac{q_2}{q_1}}}" />
            <p className="text-xs text-slate-400">
              Notice that as <InlineMath math="q_1 = q_2" />, <InlineMath math="x = d/2" /> (the geometric midpoint).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-amber-400 mb-2">Case II: Opposite Charges (<InlineMath math="q_1 > 0, q_2 < 0" /> with <InlineMath math="|q_1| < |q_2|" />)</h3>
            <p className="text-xs text-slate-300 mb-2">
              The null point cannot lie between the charges (both forces would point in the same direction). Instead, it lies <strong className="text-white">outside</strong> the pair, on the line joining them, closest to the charge of <strong className="text-white">smaller magnitude</strong>:
            </p>
            <BlockMath math="\frac{k |q_1| q_0}{x^2} = \frac{k |q_2| q_0}{(d + x)^2} \implies x = \frac{d}{\sqrt{\frac{|q_2|}{|q_1|}} - 1}" />
          </div>
        </div>
      </section>

      {/* Section 4: Earnshaw's Theorem */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <ShieldAlert className="w-6 h-6 text-amber-400" />
          4. Earnshaw&apos;s Theorem & Electrostatic Instability
        </h2>
        <p>
          A frequent question in physics is whether an arrangement of stationary charges can be configured to hold a test charge in stable equilibrium in three dimensions:
        </p>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl space-y-3">
          <h3 className="text-base font-bold text-red-400">Earnshaw&apos;s Theorem (1842):</h3>
          <p className="text-sm text-slate-300 italic">
            &ldquo;A collection of stationary point charges cannot be maintained in a state of stable electrostatic equilibrium solely by electrostatic Coulomb forces.&rdquo;
          </p>
          <div className="text-xs text-slate-300 space-y-2 mt-3">
            <p>
              <strong className="text-white">Proof via Gauss&apos;s Law:</strong> For a positive test charge <InlineMath math="q_0" /> to be in stable equilibrium at a point <InlineMath math="P" />, any small displacement in any direction must produce a restoring force pushing it back toward <InlineMath math="P" />.
            </p>
            <p>
              This requires that the electric field vectors on a tiny spherical Gaussian surface enclosing <InlineMath math="P" /> must point inward everywhere. Consequently, the net electric flux through the sphere would be negative:
            </p>
            <BlockMath math="\Phi_E = \oint \vec{E} \cdot d\vec{A} < 0" />
            <p>
              However, by Gauss&apos;s law, <InlineMath math="\oint \vec{E} \cdot d\vec{A} = \frac{Q_{\text{enclosed}}}{\varepsilon_0}" />. In free space (where no other source charge is fixed at <InlineMath math="P" />), <InlineMath math="Q_{\text{enclosed}} = 0" />, forcing <InlineMath math="\Phi_E = 0" />!
            </p>
            <p>
              This mathematical contradiction proves that an inward restoring force cannot exist along all three spatial dimensions simultaneously. Any equilibrium point in free electrostatic space is necessarily a <strong className="text-amber-400">saddle point</strong>—stable in some directions, but unstable in others!
            </p>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 04 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>The net electrostatic force is the linear vector sum of independent pairwise Coulomb forces.</li>
          <li>In 2D/3D problems, always resolve each vector into Cartesian components <InlineMath math="F_x, F_y" /> before summing.</li>
          <li>In symmetric polygons with equal charges at all vertices, the net force on a center charge is strictly zero by symmetry.</li>
          <li>For two like charges, the null point lies internally; for opposite charges, it lies externally near the smaller charge.</li>
          <li>Earnshaw&apos;s theorem proves that pure static electrostatic levitation/trapping is physically impossible.</li>
        </ul>
      </footer>
    </article>
  );
};
