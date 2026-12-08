import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DipoleFieldLab } from './DipoleFieldLab';
import { Compass, Sparkles, CheckCircle2, AlertCircle, BookOpen, Layers } from 'lucide-react';

export const ElectricDipoleDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 08</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Electric Dipole & Dipole Fields
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          Rigorous mathematical derivations of axial and equatorial fields, the fundamental 2:1 field ratio, the arbitrary polar coordinate formula, and why dipole fields scale as <InlineMath math="1/r^3" />.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <DipoleFieldLab />

      {/* Section 1: Definition and Dipole Moment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          1. The Physical Electric Dipole & Dipole Moment Vector
        </h2>
        <p>
          An <strong className="text-white">electric dipole</strong> is a system composed of two equal and opposite point charges, <InlineMath math="+q" /> and <InlineMath math="-q" />, separated by a small finite distance <InlineMath math="2a" />:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Electric Dipole Moment Vector</span>
          <BlockMath math="\vec{p} = q (2\vec{a})" />
          <p className="text-sm text-slate-300">
            Where <InlineMath math="2\vec{a}" /> is the displacement vector directed strictly <strong className="text-white">from the negative charge (<InlineMath math="-q" />) toward the positive charge (<InlineMath math="+q" />)</strong>.
          </p>
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs text-slate-200">
            <strong className="text-amber-400">Directional Convention Alert:</strong> In physics and SI electromagnetic theory, <InlineMath math="\vec{p}" /> points from <strong className="text-white">negative to positive</strong> (<InlineMath math="- \to +" />). In introductory chemistry, chemists historically draw the dipole arrow from positive to negative (<InlineMath math="+ \to -" />) toward the more electronegative atom. In IISER IAT and classical physics, the physics convention (<InlineMath math="-\text{ to }+" />) is universally mandated!
          </div>
          <p className="text-xs text-slate-400 mt-2">
            The SI unit of electric dipole moment is <strong className="text-slate-200">Coulomb-meter</strong> (<InlineMath math="\text{C}\cdot\text{m}" />). In molecular chemistry, the Debye unit is commonly used: <InlineMath math="1\text{ D} \approx 3.33564 \times 10^{-30}\ \text{C}\cdot\text{m}" />.
          </p>
        </div>
      </section>

      {/* Section 2: Axial Line Field Derivation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          2. Complete Derivation: Field on the Axial Line (End-On Position)
        </h2>
        <p>
          Consider a point <InlineMath math="P" /> situated on the axis of the dipole at a distance <InlineMath math="r" /> from its center <InlineMath math="O" />, on the side of <InlineMath math="+q" />:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            The distance from <InlineMath math="+q" /> to <InlineMath math="P" /> is <InlineMath math="r - a" />, and the distance from <InlineMath math="-q" /> to <InlineMath math="P" /> is <InlineMath math="r + a" />.
          </p>
          <p>
            The electric field due to <InlineMath math="+q" /> points away from <InlineMath math="+q" /> (along <InlineMath math="+\vec{p}" />):
          </p>
          <BlockMath math="E_+ = \frac{1}{4\pi\varepsilon_0} \frac{q}{(r - a)^2}" />
          <p>
            The electric field due to <InlineMath math="-q" /> points toward <InlineMath math="-q" /> (along <InlineMath math="-\vec{p}" />):
          </p>
          <BlockMath math="E_- = \frac{1}{4\pi\varepsilon_0} \frac{q}{(r + a)^2}" />
          <p>
            The net axial field is along the direction of <InlineMath math="\vec{E}_+" /> since <InlineMath math="r - a < r + a" />:
          </p>
          <BlockMath math="E_{\text{axial}} = E_+ - E_- = \frac{q}{4\pi\varepsilon_0} \left[ \frac{1}{(r - a)^2} - \frac{1}{(r + a)^2} \right]" />
          <p>
            Taking the common denominator:
          </p>
          <BlockMath math="\frac{1}{(r - a)^2} - \frac{1}{(r + a)^2} = \frac{(r + a)^2 - (r - a)^2}{(r^2 - a^2)^2} = \frac{4ar}{(r^2 - a^2)^2}" />
          <p>
            Substituting <InlineMath math="p = q(2a)" />:
          </p>
          <BlockMath math="E_{\text{axial}} = \frac{1}{4\pi\varepsilon_0} \frac{2 (q \cdot 2a) r}{(r^2 - a^2)^2} = \frac{1}{4\pi\varepsilon_0} \frac{2pr}{(r^2 - a^2)^2}" />

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-slate-200 mt-2">
            <strong className="text-emerald-400">Far-Field Limit (<InlineMath math="r \gg a" />):</strong>
            <p className="mt-1">
              When the observation point is far away from the dipole, <InlineMath math="a^2" /> is negligible compared to <InlineMath math="r^2" />, giving <InlineMath math="(r^2 - a^2)^2 \approx r^4" />:
            </p>
            <BlockMath math="\vec{E}_{\text{axial}} \approx \frac{1}{4\pi\varepsilon_0} \frac{2\vec{p}}{r^3} \quad (\text{parallel to } \vec{p})" />
          </div>
        </div>
      </section>

      {/* Section 3: Equatorial Line Field Derivation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          3. Complete Derivation: Field on the Equatorial Line (Broadside-On Position)
        </h2>
        <p>
          Consider a point <InlineMath math="Q" /> on the perpendicular bisector (equatorial plane) of the dipole at a distance <InlineMath math="r" /> from center <InlineMath math="O" />:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <p>
            By Pythagoras&apos; theorem, the distance from either charge to <InlineMath math="Q" /> is identical:
          </p>
          <BlockMath math="d = \sqrt{r^2 + a^2}" />
          <p>
            The magnitudes of the fields produced by <InlineMath math="+q" /> and <InlineMath math="-q" /> are equal:
          </p>
          <BlockMath math="E_+ = E_- = \frac{1}{4\pi\varepsilon_0} \frac{q}{r^2 + a^2}" />
          <p>
            Resolving into components parallel and perpendicular to the dipole axis:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>The vertical components <InlineMath math="E_+ \sin\theta" /> and <InlineMath math="E_- \sin\theta" /> are equal and opposite, cancelling out completely: <InlineMath math="E_{\perp} = 0" />.</li>
            <li>The horizontal components <InlineMath math="E_+ \cos\theta" /> and <InlineMath math="E_- \cos\theta" /> point in the same direction—strictly anti-parallel to <InlineMath math="\vec{p}" />:</li>
          </ul>
          <BlockMath math="E_{\text{eq}} = E_+ \cos\theta + E_- \cos\theta = 2 E_+ \cos\theta" />
          <p>
            From the geometry of the triangle, <InlineMath math="\cos\theta = \frac{a}{\sqrt{r^2 + a^2}}" />:
          </p>
          <BlockMath math="E_{\text{eq}} = 2 \left( \frac{1}{4\pi\varepsilon_0} \frac{q}{r^2 + a^2} \right) \left( \frac{a}{\sqrt{r^2 + a^2}} \right) = \frac{1}{4\pi\varepsilon_0} \frac{q(2a)}{(r^2 + a^2)^{3/2}} = \frac{1}{4\pi\varepsilon_0} \frac{p}{(r^2 + a^2)^{3/2}}" />

          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-slate-200 mt-2">
            <strong className="text-emerald-400">Far-Field Limit (<InlineMath math="r \gg a" />):</strong>
            <p className="mt-1">
              For <InlineMath math="r \gg a" />, <InlineMath math="(r^2 + a^2)^{3/2} \approx r^3" />:
            </p>
            <BlockMath math="\vec{E}_{\text{eq}} \approx -\frac{1}{4\pi\varepsilon_0} \frac{\vec{p}}{r^3} \quad (\text{anti-parallel to } \vec{p})" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-slate-300">
          <strong className="text-amber-400">The Universal 2:1 Ratio:</strong> Comparing the axial and equatorial magnitudes at any large distance <InlineMath math="r" />:
          <BlockMath math="\frac{E_{\text{axial}}}{E_{\text{equatorial}}} = \frac{\frac{2p}{4\pi\varepsilon_0 r^3}}{\frac{p}{4\pi\varepsilon_0 r^3}} = 2" />
        </div>
      </section>

      {/* Section 4: General Field at Arbitrary Polar Coordinate (r, theta) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. General Field at Any Arbitrary Point <InlineMath math="P(r, \theta)" />
        </h2>
        <p>
          For a point <InlineMath math="P" /> located at distance <InlineMath math="r" /> making an angle <InlineMath math="\theta" /> with the dipole moment vector <InlineMath math="\vec{p}" />, resolve <InlineMath math="\vec{p}" /> into two orthogonal components:
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 text-sm text-slate-300">
          <ul className="list-disc list-inside space-y-1">
            <li><strong className="text-white">Radial component:</strong> <InlineMath math="p_r = p\cos\theta" /> (acts as an axial dipole).</li>
            <li><strong className="text-white">Transverse component:</strong> <InlineMath math="p_\theta = p\sin\theta" /> (acts as an equatorial dipole).</li>
          </ul>
          <BlockMath math="E_r = \frac{1}{4\pi\varepsilon_0} \frac{2p\cos\theta}{r^3}, \qquad E_\theta = \frac{1}{4\pi\varepsilon_0} \frac{p\sin\theta}{r^3}" />
          <p>
            The total resultant electric field magnitude is:
          </p>
          <BlockMath math="E(r, \theta) = \sqrt{E_r^2 + E_\theta^2} = \frac{p}{4\pi\varepsilon_0 r^3} \sqrt{4\cos^2\theta + \sin^2\theta} = \frac{p}{4\pi\varepsilon_0 r^3} \sqrt{1 + 3\cos^2\theta}" />
          <p>
            The angle <InlineMath math="\alpha" /> that the resultant field makes with the radial vector <InlineMath math="\vec{r}" /> is:
          </p>
          <BlockMath math="\tan\alpha = \frac{E_\theta}{E_r} = \frac{p\sin\theta / r^3}{2p\cos\theta / r^3} = \frac{1}{2} \tan\theta" />
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 08 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Dipole moment <InlineMath math="\vec{p} = q(2\vec{a})" /> points from negative to positive.</li>
          <li>At large distances (<InlineMath math="r \gg a" />), <InlineMath math="E \propto 1/r^3" />, falling off faster than a single charge&apos;s <InlineMath math="1/r^2" />.</li>
          <li>Axial field: <InlineMath math="\vec{E}_{\text{axial}} = \frac{1}{4\pi\varepsilon_0}\frac{2\vec{p}}{r^3}" /> (parallel to <InlineMath math="\vec{p}" />).</li>
          <li>Equatorial field: <InlineMath math="\vec{E}_{\text{eq}} = -\frac{1}{4\pi\varepsilon_0}\frac{\vec{p}}{r^3}" /> (anti-parallel to <InlineMath math="\vec{p}" />).</li>
          <li>General polar point: <InlineMath math="E = \frac{p}{4\pi\varepsilon_0 r^3}\sqrt{1 + 3\cos^2\theta}" /> with <InlineMath math="\tan\alpha = \frac{1}{2}\tan\theta" />.</li>
        </ul>
      </footer>
    </article>
  );
};
