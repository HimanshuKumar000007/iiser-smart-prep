import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ContinuousChargeLab } from './ContinuousChargeLab';
import { Layers, Sparkles, BookOpen, AlertCircle, Compass, CheckCircle2 } from 'lucide-react';

export const ContinuousChargeDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 10</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Continuous Charge Distributions & Ring Integrals
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Linear, surface, and volume densities, calculus of continuous charge elements, complete derivations for the charged ring and disk, and mathematical maximization of on-axis fields.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <ContinuousChargeLab />

      {/* Section 1: The Continuum Approximation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          1. The Continuum Approximation & Charge Densities
        </h2>
        <p>
          While electric charge is microscopically quantized into discrete electrons and protons, macroscopic systems contain enormous quantities of charge carriers (typically <InlineMath math="\sim 10^{15}\text{ to }10^{23}" />). On macroscopic spatial scales, it is physically convenient and mathematically rigorous to treat charge as a smooth, continuous distribution characterized by differential densities:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Linear Charge Density</span>
            <div className="font-mono text-xl text-white my-1"><InlineMath math="\lambda = \frac{dq}{dl}" /></div>
            <p className="text-xs text-slate-300">
              For thin wires, rods, or circular rings. Expressed in <strong className="text-white"><InlineMath math="\text{C}\cdot\text{m}^{-1}" /></strong>.
            </p>
            <BlockMath math="dq = \lambda \, dl" />
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-sky-400 tracking-wider">Surface Charge Density</span>
            <div className="font-mono text-xl text-white my-1"><InlineMath math="\sigma = \frac{dq}{dA}" /></div>
            <p className="text-xs text-slate-300">
              For planar sheets, disk surfaces, or conductor shells. Expressed in <strong className="text-white"><InlineMath math="\text{C}\cdot\text{m}^{-2}" /></strong>.
            </p>
            <BlockMath math="dq = \sigma \, dA" />
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <span className="text-xs uppercase font-bold text-purple-400 tracking-wider">Volume Charge Density</span>
            <div className="font-mono text-xl text-white my-1"><InlineMath math="\rho = \frac{dq}{dV}" /></div>
            <p className="text-xs text-slate-300">
              For nonconducting solid spheres or spatial clouds. Expressed in <strong className="text-white"><InlineMath math="\text{C}\cdot\text{m}^{-3}" /></strong>.
            </p>
            <BlockMath math="dq = \rho \, dV" />
          </div>
        </div>

        <p className="text-sm text-slate-300">
          The generalized integral expressing the electric field at an arbitrary observation point <InlineMath math="\vec{r}" /> due to a continuous 3D volume charge distribution is:
        </p>
        <BlockMath math="\vec{E}(\vec{r}) = \frac{1}{4\pi\varepsilon_0} \iiint_V \frac{\rho(\vec{r}')}{|\vec{r} - \vec{r}'|^3} (\vec{r} - \vec{r}') \, dV'" />
      </section>

      {/* Section 2: Complete Derivation - Axial Field of a Ring */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          2. Complete Analytical Derivation: Electric Field of a Uniformly Charged Ring
        </h2>
        <p>
          Consider a thin circular ring of radius <InlineMath math="R" /> carrying a uniformly distributed total positive charge <InlineMath math="Q" />. We seek the electric field at point <InlineMath math="P" /> located at an axial distance <InlineMath math="x" /> from the ring&apos;s center along its axis of symmetry:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <h3 className="text-base font-bold text-slate-100">Step 1: Infinitesimal Element Formulation</h3>
          <p>
            Divide the ring into infinitesimal length elements <InlineMath math="dl" />. Each element carries differential charge:
          </p>
          <BlockMath math="dq = \lambda \, dl = \left(\frac{Q}{2\pi R}\right) dl" />
          <p>
            The distance from every point on the ring to the axial field point <InlineMath math="P" /> is identical:
          </p>
          <BlockMath math="r = \sqrt{x^2 + R^2}" />
          <p>
            The magnitude of the differential electric field produced at <InlineMath math="P" /> by <InlineMath math="dq" /> is:
          </p>
          <BlockMath math="dE = \frac{1}{4\pi\varepsilon_0} \frac{dq}{r^2} = \frac{1}{4\pi\varepsilon_0} \frac{dq}{x^2 + R^2}" />

          <h3 className="text-base font-bold text-slate-100 mt-4">Step 2: Symmetry and Transverse Cancellation</h3>
          <p>
            Resolve <InlineMath math="d\vec{E}" /> into axial (<InlineMath math="dE_x" />) and perpendicular (<InlineMath math="dE_\perp" />) components:
          </p>
          <p>
            For every charge element <InlineMath math="dq" /> at the top of the ring, there exists an identical diametrically opposite element <InlineMath math="dq'" /> at the bottom. Their perpendicular components <InlineMath math="dE_\perp = dE \sin\theta" /> point in exactly opposite directions and cancel out identically upon integration around the circle:
          </p>
          <BlockMath math="\int dE_\perp = 0" />

          <h3 className="text-base font-bold text-slate-100 mt-4">Step 3: Integration of Axial Components</h3>
          <p>
            The axial components <InlineMath math="dE_x = dE \cos\theta" /> all point in the same direction along the <InlineMath math="+x" />-axis. From right-triangle trigonometry, <InlineMath math="\cos\theta = \frac{x}{\sqrt{x^2 + R^2}}" />:
          </p>
          <BlockMath math="dE_x = dE \cos\theta = \left( \frac{1}{4\pi\varepsilon_0} \frac{dq}{x^2 + R^2} \right) \left( \frac{x}{\sqrt{x^2 + R^2}} \right) = \frac{1}{4\pi\varepsilon_0} \frac{x \, dq}{(x^2 + R^2)^{3/2}}" />
          <p>
            Since <InlineMath math="x" /> and <InlineMath math="R" /> are constant for all elements during integration over the ring:
          </p>
          <BlockMath math="E_x = \int dE_x = \frac{x}{4\pi\varepsilon_0 (x^2 + R^2)^{3/2}} \int dq = \frac{1}{4\pi\varepsilon_0} \frac{Q x}{(x^2 + R^2)^{3/2}}" />
        </div>
      </section>

      {/* Section 3: Physical Limits and Maximum Condition */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          3. Asymptotic Limits & Exact Mathematical Maximization
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-sky-400 mb-2">Geometric Center (<InlineMath math="x = 0" />)</h3>
            <BlockMath math="E_x(0) = \frac{1}{4\pi\varepsilon_0} \frac{Q(0)}{(0 + R^2)^{3/2}} = 0" />
            <p className="text-xs text-slate-300">
              At the center of the ring, all diametrically opposed forces balance in complete 360° symmetry, giving zero net field.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-purple-400 mb-2">Far-Field Regime (<InlineMath math="x \gg R" />)</h3>
            <BlockMath math="E_x(x) \approx \frac{1}{4\pi\varepsilon_0} \frac{Q x}{(x^2)^{3/2}} = \frac{1}{4\pi\varepsilon_0} \frac{Q}{x^2}" />
            <p className="text-xs text-slate-300">
              At distances much larger than the radius, the physical size of the ring becomes negligible, recovering Coulomb&apos;s point-charge law!
            </p>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <h3 className="text-base font-bold text-amber-300">Derivation of Maximum Electric Field Position (<InlineMath math="x_{\max}" />):</h3>
          <p>
            To find the axial coordinate where the field reaches its absolute maximum, set the first spatial derivative <InlineMath math="\frac{dE_x}{dx} = 0" />:
          </p>
          <BlockMath math="\frac{dE_x}{dx} = \frac{Q}{4\pi\varepsilon_0} \frac{d}{dx} \left[ x (x^2 + R^2)^{-3/2} \right] = 0" />
          <p>
            Applying the product rule:
          </p>
          <BlockMath math="(x^2 + R^2)^{-3/2} + x \left( -\frac{3}{2} \right) (x^2 + R^2)^{-5/2} (2x) = 0" />
          <BlockMath math="(x^2 + R^2)^{-5/2} \left[ (x^2 + R^2) - 3x^2 \right] = 0 \implies R^2 - 2x^2 = 0" />
          <BlockMath math="x_{\max} = \pm \frac{R}{\sqrt{2}}" />
          <p>
            Substituting <InlineMath math="x = \frac{R}{\sqrt{2}}" /> back into the field expression yields the peak value:
          </p>
          <BlockMath math="E_{\max} = \frac{1}{4\pi\varepsilon_0} \frac{Q (R/\sqrt{2})}{\left( \frac{R^2}{2} + R^2 \right)^{3/2}} = \frac{1}{4\pi\varepsilon_0} \frac{2Q}{3\sqrt{3} R^2}" />
        </div>
      </section>

      {/* Section 4: Uniformly Charged Disk Derivation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          4. Electric Field of a Uniformly Charged Disk & Infinite Sheet Limit
        </h2>
        <p>
          A uniformly charged flat disk of radius <InlineMath math="R" /> and surface charge density <InlineMath math="\sigma" /> can be modeled as a continuous concentric series of infinitesimal rings of radius <InlineMath math="r" /> and radial width <InlineMath math="dr" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            The differential charge of a concentric annular ring element is <InlineMath math="dq = \sigma dA = \sigma (2\pi r \, dr)" />.
          </p>
          <p>
            Using the ring formula, the field produced by this annular element at axial distance <InlineMath math="x" /> is:
          </p>
          <BlockMath math="dE_x = \frac{1}{4\pi\varepsilon_0} \frac{x \, dq}{(x^2 + r^2)^{3/2}} = \frac{1}{4\pi\varepsilon_0} \frac{x (\sigma \cdot 2\pi r \, dr)}{(x^2 + r^2)^{3/2}} = \frac{\sigma x}{2\varepsilon_0} \frac{r \, dr}{(x^2 + r^2)^{3/2}}" />
          <p>
            Integrating <InlineMath math="r" /> from <InlineMath math="0" /> to the outer radius <InlineMath math="R" />:
          </p>
          <BlockMath math="E_x = \frac{\sigma x}{2\varepsilon_0} \int_0^R \frac{r \, dr}{(x^2 + r^2)^{3/2}} = \frac{\sigma x}{2\varepsilon_0} \left[ -\frac{1}{\sqrt{x^2 + r^2}} \right]_0^R = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{x}{\sqrt{x^2 + R^2}} \right)" />

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-slate-200 mt-2">
            <strong className="text-emerald-400">The Infinite Plane Sheet Limit (<InlineMath math="R \to \infty" /> or <InlineMath math="x \ll R" />):</strong>
            <p className="mt-1">
              As <InlineMath math="R \to \infty" />, the term <InlineMath math="\frac{x}{\sqrt{x^2 + R^2}} \to 0" />, yielding:
            </p>
            <BlockMath math="E = \frac{\sigma}{2\varepsilon_0}" />
            <p className="mt-1">
              The electric field becomes strictly <strong className="text-white">uniform and independent of distance</strong>! This fundamental result forms the exact bridge to Gauss&apos;s Law.
            </p>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 10 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Continuous charge densities: <InlineMath math="\lambda = dq/dl" />, <InlineMath math="\sigma = dq/dA" />, <InlineMath math="\rho = dq/dV" />.</li>
          <li>For a charged ring on its axis: <InlineMath math="E_x = \frac{1}{4\pi\varepsilon_0}\frac{Qx}{(x^2+R^2)^{3/2}}" />.</li>
          <li>The ring field is zero at the center and reaches its peak at <InlineMath math="x = \pm R/\sqrt{2}" /> with <InlineMath math="E_{\max} = \frac{2Q}{3\sqrt{3}(4\pi\varepsilon_0 R^2)}" />.</li>
          <li>For a disk on its axis: <InlineMath math="E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{x}{\sqrt{x^2+R^2}}\right)" />, which reduces to <InlineMath math="\frac{\sigma}{2\varepsilon_0}" /> for an infinite sheet.</li>
        </ul>
      </footer>
    </article>
  );
};
