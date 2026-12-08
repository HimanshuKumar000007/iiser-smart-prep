import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { GaussApplicationsLab } from './GaussApplicationsLab';
import { Compass, Sparkles, BookOpen, AlertCircle, Layers, CheckCircle2, Activity } from 'lucide-react';

export const GaussApplicationsDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 12</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Applications of Gauss&apos;s Law & Surface Pressure
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Complete mathematical derivations for infinite wires, non-conducting sheets vs conducting plates, spherical shells, solid insulating spheres, and electrostatic surface tensile pressure.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <GaussApplicationsLab />

      {/* Section 1: Symmetry Strategy for Gauss's Law */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          1. Symmetry Conditions for Applying Gauss&apos;s Law
        </h2>
        <p>
          While Gauss&apos;s Law (<InlineMath math="\oiint \vec{E}\cdot d\vec{A} = Q_{\text{enc}}/\varepsilon_0" />) is universally valid for any closed surface in the universe, it can be solved algebraically for <InlineMath math="\vec{E}" /> only when the charge distribution possesses a high degree of spatial symmetry. A valid Gaussian surface must satisfy two criteria:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-sky-400 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Condition I: Directional Alignment
            </h3>
            <p className="text-xs text-slate-300">
              The electric field <InlineMath math="\vec{E}" /> must be either strictly perpendicular to the surface element (<InlineMath math="\vec{E} \parallel d\vec{A}" /> so <InlineMath math="\vec{E}\cdot d\vec{A} = E\,dA" />) or strictly tangential to it (<InlineMath math="\vec{E} \perp d\vec{A}" /> so <InlineMath math="\vec{E}\cdot d\vec{A} = 0" />).
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h3 className="text-sm font-bold text-amber-400 mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Condition II: Spatial Uniformity
            </h3>
            <p className="text-xs text-slate-300">
              On every portion of the surface where flux is non-zero, the magnitude <InlineMath math="|\vec{E}|" /> must be mathematically constant so it factors out of the surface integral: <InlineMath math="\int E \, dA = E \int dA" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Infinite Straight Wire */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          2. Field Due to an Infinitely Long Straight Uniformly Charged Wire
        </h2>
        <p>
          Consider an infinitely long, straight thin wire possessing a uniform linear charge density <InlineMath math="\lambda" /> (<InlineMath math="\text{C/m}" />). By cylindrical symmetry, the electric field must point purely radially outward and depend only on radial distance <InlineMath math="r" />:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Construct a closed cylindrical Gaussian surface of radius <InlineMath math="r" /> and length <InlineMath math="L" /> coaxial with the charged wire:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-white">Circular End Caps (<InlineMath math="S_1, S_2" />):</strong> Outward normals point along the wire axis (<InlineMath math="\hat{n} \parallel \hat{z}" />). Because <InlineMath math="\vec{E}" /> is radial (<InlineMath math="\vec{E} \parallel \hat{r}" />), <InlineMath math="\vec{E} \cdot d\vec{A} = 0" />. Thus, <InlineMath math="\Phi_{\text{ends}} = 0" />.</li>
            <li><strong className="text-white">Curved Cylindrical Jacket (<InlineMath math="S_3" />):</strong> Outward normal is purely radial (<InlineMath math="\hat{n} \parallel \hat{r}" />), so <InlineMath math="\vec{E} \cdot d\vec{A} = E \, dA" />. By symmetry, <InlineMath math="E" /> is constant over the entire curved mantle:</li>
          </ul>
          <BlockMath math="\Phi_{\text{curved}} = \iint_{S_3} E \, dA = E \iint_{S_3} dA = E (2\pi r L)" />
          <p>
            The total electric flux through the closed Gaussian cylinder is:
          </p>
          <BlockMath math="\Phi_E = \Phi_{\text{ends}} + \Phi_{\text{curved}} = 0 + E (2\pi r L) = E (2\pi r L)" />
          <p>
            The total charge enclosed within the cylinder of length <InlineMath math="L" /> is <InlineMath math="Q_{\text{enc}} = \lambda L" />. Applying Gauss&apos;s Law:
          </p>
          <BlockMath math="E (2\pi r L) = \frac{\lambda L}{\varepsilon_0} \implies E(r) = \frac{\lambda}{2\pi\varepsilon_0 r} \propto \frac{1}{r}" />
          <p className="text-xs text-amber-400 font-semibold">
            In vector notation: <InlineMath math="\vec{E}(r) = \frac{\lambda}{2\pi\varepsilon_0 r} \hat{r}" />. The field of an infinite line falls off inversely with distance (<InlineMath math="1/r" />), rather than the <InlineMath math="1/r^2" /> of a point charge.
          </p>
        </div>
      </section>

      {/* Section 3: Infinite Plane Sheet vs Conducting Plate */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          3. Field of an Infinite Plane Sheet vs Conducting Plate
        </h2>

        <div className="space-y-4">
          {/* Nonconducting Sheet */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-bold text-amber-300">Case A: Uniform Infinite Non-Conducting Sheet</h3>
            <p>
              Consider an infinite planar non-conducting sheet carrying uniform surface charge density <InlineMath math="\sigma" />. By planar symmetry, the electric field is directed perpendicular to the sheet, pointing symmetrically outward from both sides.
            </p>
            <p>
              Construct a cylindrical Gaussian &ldquo;pillbox&rdquo; of cross-sectional area <InlineMath math="A" /> oriented perpendicular to the sheet, extending symmetrically to distance <InlineMath math="x" /> on both sides:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-white">Curved cylinder wall:</strong> Field vectors are parallel to the wall, yielding zero flux (<InlineMath math="\Phi_{\text{curved}} = 0" />).</li>
              <li><strong className="text-white">Two flat end caps:</strong> Field vectors pierce perpendicularly through both caps (<InlineMath math="\vec{E} \parallel d\vec{A}" />):</li>
            </ul>
            <BlockMath math="\Phi_{\text{net}} = \Phi_{\text{left}} + \Phi_{\text{right}} = E A + E A = 2 E A" />
            <p>
              The charge enclosed within the cross-sectional area <InlineMath math="A" /> is <InlineMath math="Q_{\text{enc}} = \sigma A" />. Applying Gauss&apos;s Law:
            </p>
            <BlockMath math="2 E A = \frac{\sigma A}{\varepsilon_0} \implies E = \frac{\sigma}{2\varepsilon_0}" />
            <p className="text-xs text-emerald-400 font-semibold">
              The electric field of an infinite plane sheet is completely independent of distance <InlineMath math="x" />!
            </p>
          </div>

          {/* Conducting Plate */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-bold text-sky-300">Case B: Charged Conducting Plate</h3>
            <p>
              In a solid metallic conductor of finite thickness, the electric field inside the metallic bulk is strictly zero (<InlineMath math="\vec{E}_{\text{in}} = \vec{0}" />).
            </p>
            <p>
              Construct a Gaussian pillbox where the inner end cap lies entirely within the metallic interior (<InlineMath math="E = 0" />) and the outer cap lies just outside:
            </p>
            <BlockMath math="\Phi_{\text{net}} = 0 + E A = E A" />
            <p>
              The enclosed charge on the surface is <InlineMath math="Q_{\text{enc}} = \sigma A" />:
            </p>
            <BlockMath math="E A = \frac{\sigma A}{\varepsilon_0} \implies E_{\text{conductor}} = \frac{\sigma}{\varepsilon_0}" />
            <p className="text-xs text-amber-400 font-semibold">
              Notice that the field outside a conductor is exactly twice the field of a non-conducting sheet carrying the same local charge density <InlineMath math="\sigma" />!
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Spherical Shell vs Solid Non-Conducting Sphere */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Spherical Shell vs Solid Non-Conducting Sphere
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          {/* Shell */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-amber-400">Thin Spherical Shell (Radius <InlineMath math="R" />, Total Charge <InlineMath math="Q" />)</h3>
            <div className="text-xs text-slate-300 space-y-2">
              <p><strong className="text-white">Inside (<InlineMath math="r < R" />):</strong></p>
              <BlockMath math="Q_{\text{enc}} = 0 \implies E_{\text{in}} = 0" />
              <p><strong className="text-white">At the Surface (<InlineMath math="r = R" />):</strong></p>
              <BlockMath math="E_{\text{surface}} = \frac{1}{4\pi\varepsilon_0}\frac{Q}{R^2} = \frac{\sigma}{\varepsilon_0}" />
              <p><strong className="text-white">Outside (<InlineMath math="r > R" />):</strong></p>
              <BlockMath math="E_{\text{out}}(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2} \propto \frac{1}{r^2}" />
            </div>
          </div>

          {/* Solid Sphere */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
            <h3 className="text-sm font-bold text-sky-400">Solid Insulating Sphere (Radius <InlineMath math="R" />, Density <InlineMath math="\rho" />)</h3>
            <div className="text-xs text-slate-300 space-y-2">
              <p><strong className="text-white">Inside (<InlineMath math="r \le R" />):</strong></p>
              <p className="text-[11px] text-slate-400">
                <InlineMath math="Q_{\text{enc}} = \rho(\frac{4}{3}\pi r^3) = Q(\frac{r^3}{R^3})" />
              </p>
              <BlockMath math="E_{\text{in}}(r) = \frac{Q r}{4\pi\varepsilon_0 R^3} = \frac{\rho r}{3\varepsilon_0} \propto r" />
              <p><strong className="text-white">Outside (<InlineMath math="r \ge R" />):</strong></p>
              <BlockMath math="E_{\text{out}}(r) = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2} \propto \frac{1}{r^2}" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Electrostatic Mechanical Pressure */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Activity className="w-6 h-6 text-amber-400" />
          5. Electrostatic Mechanical Tensile Pressure on a Charged Surface
        </h2>
        <p>
          Because like charges mutually repel, the charge distribution on the surface of any charged conductor experiences an outward mechanical force pushing everywhere along the outward surface normal:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            Consider a small surface patch of area <InlineMath math="dA" /> carrying charge <InlineMath math="dq = \sigma dA" />. The electric field just outside the surface is <InlineMath math="E = \sigma/\varepsilon_0" />, while the field just inside is <InlineMath math="E = 0" />.
          </p>
          <p>
            The electric field acting on the patch charges themselves is the average of the interior and exterior fields:
          </p>
          <BlockMath math="E_{\text{self}} = \frac{E_{\text{outside}} + E_{\text{inside}}}{2} = \frac{\sigma/\varepsilon_0 + 0}{2} = \frac{\sigma}{2\varepsilon_0}" />
          <p>
            The outward electrostatic mechanical force acting on the patch is:
          </p>
          <BlockMath math="dF = dq \cdot E_{\text{self}} = (\sigma \, dA) \left( \frac{\sigma}{2\varepsilon_0} \right) = \frac{\sigma^2}{2\varepsilon_0} dA" />
          <p>
            The outward electrostatic mechanical pressure (force per unit area) is:
          </p>
          <BlockMath math="P_{\text{elec}} = \frac{dF}{dA} = \frac{\sigma^2}{2\varepsilon_0} = \frac{1}{2}\varepsilon_0 E^2" />
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-sm text-slate-300">
          <strong className="text-amber-400">Classical Benchmark — Expansion of a Charged Soap Bubble:</strong> If a spherical soap bubble of initial radius <InlineMath math="R" /> and surface tension <InlineMath math="T" /> is given a charge <InlineMath math="Q" />, the outward electrostatic pressure <InlineMath math="P_e = \frac{\sigma^2}{2\varepsilon_0} = \frac{Q^2}{32\pi^2\varepsilon_0 R^4}" /> acts against surface tension, causing the bubble to expand until a new mechanical equilibrium is reached:
          <BlockMath math="P_{\text{in}} - P_{\text{atm}} = \frac{4T}{R} - \frac{\sigma^2}{2\varepsilon_0}" />
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 12 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Infinite line of charge: <InlineMath math="E = \frac{\lambda}{2\pi\varepsilon_0 r} \propto \frac{1}{r}" />.</li>
          <li>Infinite non-conducting sheet: <InlineMath math="E = \frac{\sigma}{2\varepsilon_0}" /> (independent of distance).</li>
          <li>Conducting plate surface: <InlineMath math="E = \frac{\sigma}{\varepsilon_0}" />.</li>
          <li>Spherical shell: <InlineMath math="E = 0" /> inside; <InlineMath math="E = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r^2}" /> outside.</li>
          <li>Solid non-conducting sphere: <InlineMath math="E \propto r" /> inside; <InlineMath math="E \propto 1/r^2" /> outside.</li>
          <li>Electrostatic outward tensile pressure: <InlineMath math="P = \frac{\sigma^2}{2\varepsilon_0} = \frac{1}{2}\varepsilon_0 E^2" />.</li>
        </ul>
      </footer>
    </article>
  );
};
