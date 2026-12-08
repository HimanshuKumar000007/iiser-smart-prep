import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { GaussLawLab } from './GaussLawLab';
import { Shield, Sparkles, BookOpen, AlertCircle, Compass, CheckCircle2 } from 'lucide-react';

export const GaussLawDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 11</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Gauss&apos;s Law of Electrostatics
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Rigorous solid angle derivation from Coulomb&apos;s inverse-square law, independence of surface geometry, the vital distinction between local field and net flux, and Maxwell&apos;s divergence formulation.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <GaussLawLab />

      {/* Section 1: Formal Statement of Gauss's Law */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Shield className="w-6 h-6 text-amber-400" />
          1. Formal Statement of Gauss&apos;s Law
        </h2>
        <p>
          Formulated by Carl Friedrich Gauss in 1835, Gauss&apos;s Law is the first of the four foundational <strong className="text-white">Maxwell&apos;s Equations</strong> that govern all electromagnetic phenomena in the universe:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Gauss&apos;s Law (Integral Form in Vacuum)</span>
          <BlockMath math="\Phi_E = \oiint_S \vec{E} \cdot d\vec{A} = \frac{Q_{\text{enclosed}}}{\varepsilon_0}" />
          <p className="text-sm text-slate-300">
            &ldquo;The net electric flux passing through any arbitrary closed mathematical surface (termed a <em>Gaussian surface</em>) in vacuum is strictly equal to <InlineMath math="1/\varepsilon_0" /> times the net algebraic sum of all electric charges enclosed within that surface, irrespective of how those charges are arranged or the geometric shape of the enclosing boundary.&rdquo;
          </p>
        </div>
      </section>

      {/* Section 2: Complete Derivation from Coulomb's Law */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          2. Complete Step-by-Step Derivation from Coulomb&apos;s Law
        </h2>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-4 text-sm text-slate-300">
          <h3 className="text-base font-bold text-slate-100">Step A: Concentric Spherical Surface Around a Point Charge</h3>
          <p>
            Consider a single isolated positive point charge <InlineMath math="Q" /> located at the origin. Construct an imaginary concentric spherical Gaussian surface <InlineMath math="S" /> of radius <InlineMath math="R" /> centered on <InlineMath math="Q" />:
          </p>
          <p>
            By Coulomb&apos;s law, the electric field at every point on the spherical surface has constant magnitude and points radially outward:
          </p>
          <BlockMath math="\vec{E} = \frac{1}{4\pi\varepsilon_0} \frac{Q}{R^2} \hat{r}" />
          <p>
            The outward normal area element on a sphere is also purely radial: <InlineMath math="d\vec{A} = dA \, \hat{r}" />. The dot product simplifies:
          </p>
          <BlockMath math="\vec{E} \cdot d\vec{A} = E \, dA \cos(0^\circ) = E \, dA" />
          <p>
            Since the magnitude <InlineMath math="E" /> is constant everywhere on the sphere of radius <InlineMath math="R" />, it factors out of the surface integral:
          </p>
          <BlockMath math="\Phi_E = \oiint_S \vec{E} \cdot d\vec{A} = E \oiint_S dA = E (4\pi R^2)" />
          <p>
            Substituting <InlineMath math="E = \frac{1}{4\pi\varepsilon_0} \frac{Q}{R^2}" />:
          </p>
          <BlockMath math="\Phi_E = \left( \frac{1}{4\pi\varepsilon_0} \frac{Q}{R^2} \right) (4\pi R^2) = \frac{Q}{\varepsilon_0}" />
          <p className="text-emerald-400 font-semibold">
            Notice that the radius <InlineMath math="R" /> cancels out completely! This proves that the total flux is independent of the size of the sphere.
          </p>

          <h3 className="text-base font-bold text-slate-100 mt-4">Step B: Generalization to Arbitrary Closed Surfaces via Solid Angles</h3>
          <p>
            Now consider an irregularly shaped closed surface surrounding charge <InlineMath math="Q" />. The electric field element piercing a patch <InlineMath math="d\vec{A}" /> tilted at angle <InlineMath math="\theta" /> relative to <InlineMath math="\vec{E}" /> is:
          </p>
          <BlockMath math="d\Phi_E = \vec{E} \cdot d\vec{A} = \left( \frac{Q}{4\pi\varepsilon_0 r^2} \right) dA \cos\theta = \frac{Q}{4\pi\varepsilon_0} \left( \frac{dA \cos\theta}{r^2} \right)" />
          <p>
            In three-dimensional geometry, the term <InlineMath math="d\Omega = \frac{dA \cos\theta}{r^2}" /> is the infinitesimal <strong className="text-white">solid angle</strong> subtended by area element <InlineMath math="dA" /> at the origin (measured in steradians, <InlineMath math="\text{sr}" />). Thus:
          </p>
          <BlockMath math="d\Phi_E = \frac{Q}{4\pi\varepsilon_0} d\Omega" />
          <p>
            Integrating over the entire closed surface:
          </p>
          <BlockMath math="\Phi_E = \frac{Q}{4\pi\varepsilon_0} \oiint_S d\Omega = \frac{Q}{4\pi\varepsilon_0} (4\pi) = \frac{Q}{\varepsilon_0}" />
          <p className="text-xs text-slate-400">
            Because the total solid angle enclosing any interior point in 3D space is invariant and equals <InlineMath math="4\pi" /> steradians, Gauss&apos;s law holds true for any arbitrary geometry.
          </p>
        </div>
      </section>

      {/* Section 3: Conceptual Traps & Nuances */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <AlertCircle className="w-6 h-6 text-amber-400" />
          3. Crucial Conceptual Nuances for IISER IAT
        </h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Nuance 1: The Electric Field in the Integral is the TOTAL Field</strong>
            In the expression <InlineMath math="\oiint \vec{E} \cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}" />, the vector <InlineMath math="\vec{E}" /> on the left-hand side is the net resultant electric field produced by <strong className="text-white">all charges in the universe</strong> (both inside and outside the Gaussian surface). However, on the right-hand side, <InlineMath math="Q_{\text{enc}}" /> includes only the charges located inside the boundary.
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Nuance 2: Zero Enclosed Charge Does NOT Imply Zero Field</strong>
            If <InlineMath math="Q_{\text{enc}} = 0" />, the net flux <InlineMath math="\Phi_E = 0" />. This does NOT mean <InlineMath math="\vec{E} = \vec{0}" /> at points on the surface. For example, if a dipole (<InlineMath math="+q" /> and <InlineMath math="-q" />) is enclosed in a sphere, <InlineMath math="Q_{\text{enc}} = 0" /> and net flux is zero, but the electric field <InlineMath math="\vec{E}" /> on the sphere is non-zero everywhere.
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
            <strong className="text-amber-400 font-bold block mb-1">Nuance 3: Inverse-Square Law Dependence</strong>
            Gauss&apos;s law is a direct mathematical consequence of the exact inverse-square nature (<InlineMath math="1/r^2" />) of Coulomb&apos;s law. If the force scaled as <InlineMath math="1/r^{2+\delta}" />, the area factor (<InlineMath math="r^2" />) would not cancel the field denominator, and total flux would depend on the radius of the sphere, violating Gauss&apos;s law!
          </div>
        </div>
      </section>

      {/* Section 4: Differential Form (Divergence Theorem) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Differential / Local Form of Gauss&apos;s Law
        </h2>
        <p>
          By applying Gauss&apos;s Divergence Theorem from vector calculus, the surface integral of a vector field is converted into a volume integral of its divergence:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <BlockMath math="\oiint_S \vec{E} \cdot d\vec{A} = \iiint_V (\nabla \cdot \vec{E}) \, dV" />
          <p>
            Expressing the enclosed charge in terms of volume charge density:
          </p>
          <BlockMath math="Q_{\text{enclosed}} = \iiint_V \rho \, dV" />
          <p>
            Equating both sides:
          </p>
          <BlockMath math="\iiint_V (\nabla \cdot \vec{E}) \, dV = \frac{1}{\varepsilon_0} \iiint_V \rho \, dV \implies \iiint_V \left( \nabla \cdot \vec{E} - \frac{\rho}{\varepsilon_0} \right) dV = 0" />
          <p>
            Since this equality must hold for an arbitrary volume <InlineMath math="V" />, the integrand must vanish identically:
          </p>
          <BlockMath math="\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0}" />
          <p className="text-xs text-amber-400 font-semibold">
            This is Maxwell&apos;s First Equation in differential form. It states that the divergence of the electric field at any point in space is directly proportional to the local charge density at that precise point.
          </p>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 11 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Gauss&apos;s law: <InlineMath math="\oiint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}" />.</li>
          <li>Flux is independent of the size and geometric shape of the Gaussian surface.</li>
          <li>External charges produce zero net flux across any closed surface.</li>
          <li>The electric field vector <InlineMath math="\vec{E}" /> on the surface is caused by ALL charges, but net flux depends only on <InlineMath math="Q_{\text{enc}}" />.</li>
          <li>Differential form: <InlineMath math="\nabla \cdot \vec{E} = \rho / \varepsilon_0" />.</li>
        </ul>
      </footer>
    </article>
  );
};
