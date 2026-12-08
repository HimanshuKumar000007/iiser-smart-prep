import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DipoleTorqueLab } from './DipoleTorqueLab';
import { RotateCw, Compass, Gauge, AlertCircle, Sparkles, BookOpen } from 'lucide-react';

export const DipoleExternalFieldDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 09</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Dipole in a Uniform External Field & Oscillations
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Analytical derivation of torque as a cross product, work and electrostatic potential energy, small-angle simple harmonic oscillations, and gradient forces in non-uniform fields.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <DipoleTorqueLab />

      {/* Section 1: Uniform Field - Net Force & Torque */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <RotateCw className="w-6 h-6 text-amber-400" />
          1. Uniform External Field: Net Force & Torque Derivation
        </h2>
        <p>
          Consider an electric dipole of dipole moment <InlineMath math="\vec{p} = q(2\vec{a})" /> placed in a uniform electric field <InlineMath math="\vec{E}" /> at an angle <InlineMath math="\theta" /> relative to the field vectors:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <h3 className="text-base font-bold text-slate-100">Zero Net Translational Force:</h3>
          <p>
            The force on the positive charge is <InlineMath math="\vec{F}_+ = +q\vec{E}" /> (pointing parallel to <InlineMath math="\vec{E}" />), and the force on the negative charge is <InlineMath math="\vec{F}_- = -q\vec{E}" /> (pointing anti-parallel to <InlineMath math="\vec{E}" />).
          </p>
          <BlockMath math="\vec{F}_{\text{net}} = \vec{F}_+ + \vec{F}_- = +q\vec{E} + (-q\vec{E}) = \vec{0}" />
          <p className="text-emerald-400 font-semibold">
            In any uniform electric field, the center of mass of an electric dipole experiences strictly zero net translational force and remains translationally stationary.
          </p>

          <h3 className="text-base font-bold text-slate-100 mt-4">Torque of the Couple:</h3>
          <p>
            Although the forces sum to zero, their lines of action do not coincide. They form a <strong className="text-white">mechanical couple</strong> separated by a perpendicular distance arm <InlineMath math="d_\perp = 2a \sin\theta" />:
          </p>
          <BlockMath math="\tau = (\text{Force Magnitude}) \times (\text{Perpendicular Arm}) = (qE)(2a \sin\theta)" />
          <p>
            Regrouping terms using <InlineMath math="p = q(2a)" />:
          </p>
          <BlockMath math="\tau = (q \cdot 2a) E \sin\theta = p E \sin\theta" />
          <p>
            In vector cross-product notation:
          </p>
          <BlockMath math="\vec{\tau} = \vec{p} \times \vec{E}" />
          <p className="text-xs text-slate-400">
            By the right-hand rule, the torque vector points perpendicular to the plane formed by <InlineMath math="\vec{p}" /> and <InlineMath math="\vec{E}" />, acting always to rotate <InlineMath math="\vec{p}" /> into alignment with <InlineMath math="\vec{E}" />.
          </p>
        </div>
      </section>

      {/* Section 2: Potential Energy Derivation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Gauge className="w-6 h-6 text-amber-400" />
          2. Derivation of Electrostatic Potential Energy
        </h2>
        <p>
          To rotate the dipole against the electrostatic torque from an initial angle <InlineMath math="\theta_0" /> to a final angle <InlineMath math="\theta" />, an external agent must apply an opposing torque <InlineMath math="\tau_{\text{ext}} = pE\sin\theta" /> without angular acceleration:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            The infinitesimal work done by the external agent in rotating through <InlineMath math="d\theta" /> is:
          </p>
          <BlockMath math="dW_{\text{ext}} = \tau_{\text{ext}} \, d\theta = pE \sin\theta \, d\theta" />
          <p>
            Integrating from reference orientation <InlineMath math="\theta_0" /> to <InlineMath math="\theta" />:
          </p>
          <BlockMath math="W_{\text{ext}} = \int_{\theta_0}^\theta pE \sin\theta \, d\theta = -pE \left[ \cos\theta \right]_{\theta_0}^\theta = -pE(\cos\theta - \cos\theta_0)" />
          <p>
            By universal physical convention, the reference configuration of zero potential energy is chosen when the dipole is perpendicular to the field (<InlineMath math="\theta_0 = 90^\circ" />, where <InlineMath math="\cos 90^\circ = 0" />):
          </p>
          <BlockMath math="U(\theta) = -pE\cos\theta = -\vec{p} \cdot \vec{E}" />
        </div>
      </section>

      {/* Section 3: Equilibrium Classification & SHM */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          3. Classification of Equilibrium States & Dipole SHM
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-cyan-400 tracking-wider">Stable Equilibrium</span>
            <div className="font-mono text-lg text-white my-1"><InlineMath math="\theta = 0^\circ" /></div>
            <p className="text-xs text-slate-300">
              <InlineMath math="\vec{p} \parallel \vec{E}" />. Net torque <InlineMath math="\tau = 0" />. Potential energy is at its absolute global minimum:
            </p>
            <BlockMath math="U_{\min} = -pE" />
            <p className="text-xs text-slate-400">
              Any displacement produces a restoring torque returning it to <InlineMath math="0^\circ" />.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Maximum Torque</span>
            <div className="font-mono text-lg text-white my-1"><InlineMath math="\theta = 90^\circ" /></div>
            <p className="text-xs text-slate-300">
              <InlineMath math="\vec{p} \perp \vec{E}" />. Zero potential energy (<InlineMath math="U = 0" />), but the restoring torque is maximal:
            </p>
            <BlockMath math="\tau_{\max} = pE" />
            <p className="text-xs text-slate-400">
              Work required to rotate from <InlineMath math="0^\circ" /> to <InlineMath math="90^\circ" /> is <InlineMath math="W = +pE" />.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-rose-400 tracking-wider">Unstable Equilibrium</span>
            <div className="font-mono text-lg text-white my-1"><InlineMath math="\theta = 180^\circ" /></div>
            <p className="text-xs text-slate-300">
              <InlineMath math="\vec{p} \text{ anti-parallel to } \vec{E}" />. Net torque <InlineMath math="\tau = 0" />, but potential energy is at its maximum:
            </p>
            <BlockMath math="U_{\max} = +pE" />
            <p className="text-xs text-slate-400">
              Any slight nudge unleashes a runaway torque flipping the dipole toward <InlineMath math="0^\circ" />.
            </p>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-sm text-slate-300">
          <h3 className="text-base font-bold text-amber-300">Simple Harmonic Oscillations of a Dipole:</h3>
          <p>
            If a dipole with rotational moment of inertia <InlineMath math="I" /> is displaced by a small angle <InlineMath math="\theta" /> (<InlineMath math="\sin\theta \approx \theta" />) from stable equilibrium (<InlineMath math="\theta = 0" />):
          </p>
          <BlockMath math="\tau = -pE \sin\theta \approx -pE \theta" />
          <p>
            By Newton&apos;s second rotational law, <InlineMath math="\tau = I \alpha = I \frac{d^2\theta}{dt^2}" />:
          </p>
          <BlockMath math="I \frac{d^2\theta}{dt^2} + (pE)\theta = 0 \implies \frac{d^2\theta}{dt^2} + \left(\frac{pE}{I}\right)\theta = 0" />
          <p>
            This is the standard equation of Simple Harmonic Motion with angular frequency and time period:
          </p>
          <BlockMath math="\omega = \sqrt{\frac{pE}{I}}, \qquad T = 2\pi\sqrt{\frac{I}{pE}}" />
        </div>
      </section>

      {/* Section 4: Non-Uniform Fields and Gradient Force */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Dipole in a Non-Uniform Electric Field: Gradient Forces
        </h2>
        <p>
          If the electric field is non-uniform, the field strength at the location of <InlineMath math="+q" /> differs from that at <InlineMath math="-q" />. Consequently, <InlineMath math="\vec{F}_+ \neq -\vec{F}_-" />, and the dipole experiences a net translational force:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            In a 1D spatial gradient along the <InlineMath math="x" />-axis where <InlineMath math="E = E(x)\hat{i}" /> and <InlineMath math="\vec{p} = p\hat{i}" />:
          </p>
          <BlockMath math="F_x = q [E(x + a) - E(x - a)] \approx q (2a) \frac{dE}{dx} = p \frac{dE}{dx}" />
          <p>
            In general 3D vector gradient calculus:
          </p>
          <BlockMath math="\vec{F} = (\vec{p} \cdot \nabla)\vec{E} = -\nabla U" />
        </div>

        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm text-slate-300">
          <strong className="text-purple-300">Why a Charged Comb Attracts Neutral Paper:</strong> When a plastic comb is run through dry hair, it acquires static charge. When brought near a neutral scrap of paper, the comb&apos;s electric field induces molecular dipoles in the dielectric paper, orienting them along the field lines. Because the comb&apos;s electric field is strongly non-uniform (diverging from the comb teeth), the attractive force on the nearer induced charge outweighs the repulsive force on the farther charge. Thus, the neutral paper is pulled bodily toward the comb!
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 09 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>In a uniform field: <InlineMath math="\vec{F}_{\text{net}} = \vec{0}" /> (no translation) and <InlineMath math="\vec{\tau} = \vec{p}\times\vec{E}" /> (pure rotation).</li>
          <li>Potential energy: <InlineMath math="U = -\vec{p}\cdot\vec{E} = -pE\cos\theta" />.</li>
          <li>Stable equilibrium occurs at <InlineMath math="\theta = 0^\circ" /> (<InlineMath math="U = -pE" />); small oscillations are SHM with <InlineMath math="T = 2\pi\sqrt{I/(pE)}" />.</li>
          <li>Unstable equilibrium occurs at <InlineMath math="\theta = 180^\circ" /> (<InlineMath math="U = +pE" />).</li>
          <li>In a non-uniform field, a dipole experiences both a net torque and a net translational gradient force <InlineMath math="F = p \frac{\partial E}{\partial x}" />.</li>
        </ul>
      </footer>
    </article>
  );
};
