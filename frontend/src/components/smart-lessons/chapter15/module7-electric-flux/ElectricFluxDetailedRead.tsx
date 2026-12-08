import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ElectricFluxLab } from './ElectricFluxLab';
import { Layers, RotateCw, Sparkles, CheckCircle2, AlertCircle, Compass } from 'lucide-react';

export const ElectricFluxDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 07</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Electric Flux & Surface Integrals
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          The concept of area as an oriented vector, outward normal conventions for closed boundaries, dot-product projections, and surface integrals across canonical geometries.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <ElectricFluxLab />

      {/* Section 1: Definition of Electric Flux */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          1. The Physical Concept of Electric Flux
        </h2>
        <p>
          In fluid dynamics, the flux of a velocity field represents the volumetric rate of liquid volume passing through a cross-sectional area per second (<InlineMath math="\Phi_v = \int \vec{v} \cdot d\vec{A}" />). In electrostatics, although no physical fluid is flowing, Faraday borrowed this hydrodynamic analogy: <strong className="text-white">Electric Flux</strong> (<InlineMath math="\Phi_E" />) is a scalar measure of the total number of electric field lines passing perpendicularly through a given surface.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Uniform Field & Flat Surface</span>
          <BlockMath math="\Phi_E = \vec{E} \cdot \vec{A} = E A \cos\theta = E A_\perp" />
          <p className="text-sm text-slate-300">
            Where:
          </p>
          <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
            <li><InlineMath math="E" /> is the electric field magnitude (<InlineMath math="\text{N/C}" /> or <InlineMath math="\text{V/m}" />).</li>
            <li><InlineMath math="A" /> is the surface area (<InlineMath math="\text{m}^2" />).</li>
            <li><InlineMath math="\theta" /> is the angle between the electric field vector <InlineMath math="\vec{E}" /> and the area normal vector <InlineMath math="\hat{n}" />.</li>
            <li><InlineMath math="A_\perp = A\cos\theta" /> is the projected surface area perpendicular to <InlineMath math="\vec{E}" />.</li>
          </ul>
          <p className="text-xs text-slate-400 mt-2">
            The SI unit of electric flux is <strong className="text-slate-200">Newton meter-squared per Coulomb</strong> (<InlineMath math="\text{N}\cdot\text{m}^2\cdot\text{C}^{-1}" />), or equivalently <strong className="text-slate-200">Volt-meter</strong> (<InlineMath math="\text{V}\cdot\text{m}" />).
          </p>
        </div>
      </section>

      {/* Section 2: Area Vector & Normal Conventions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          2. The Vector Area & Closed Surface Normal Conventions
        </h2>
        <p>
          In advanced vector calculus, an area element is not a scalar—it is fundamentally a vector quantity <InlineMath math="d\vec{A} = \hat{n}\, dA" /> whose direction specifies the spatial orientation of the plane:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-sky-400 mb-2">Open Surfaces (Disks, Sheets)</h3>
            <p className="text-xs text-slate-300">
              An open surface has an edge or boundary perimeter. It has two opposite perpendicular directions. By mathematical convention, one direction is chosen arbitrarily; if a perimeter circulation direction is specified, the normal <InlineMath math="\hat{n}" /> is fixed by the <strong className="text-white">right-hand curl rule</strong>.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-sm font-bold text-amber-400 mb-2">Closed Surfaces (Spheres, Boxes)</h3>
            <p className="text-xs text-slate-300">
              A closed surface encloses a finite 3D volume without any boundary openings. Here, the sign convention is universally fixed: <strong className="text-white">the outward-drawn normal is strictly designated as positive</strong> (<InlineMath math="\hat{n} = \hat{n}_{\text{out}}" />). Consequently:
            </p>
            <ul className="text-xs text-slate-300 list-disc list-inside mt-2 space-y-1">
              <li><strong className="text-emerald-400">Lines leaving</strong> the volume (<InlineMath math="\theta < 90^\circ" />) produce <strong className="text-emerald-400">positive flux</strong> (<InlineMath math="\Phi_E > 0" />).</li>
              <li><strong className="text-rose-400">Lines entering</strong> the volume (<InlineMath math="\theta > 90^\circ" />) produce <strong className="text-rose-400">negative flux</strong> (<InlineMath math="\Phi_E < 0" />).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: General Surface Integral Formulation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <RotateCw className="w-6 h-6 text-amber-400" />
          3. The General Surface Integral Formulation
        </h2>
        <p>
          When the electric field varies across space or the surface is curved, the total flux is evaluated by dividing the surface into infinitesimal elements <InlineMath math="d\vec{A}" /> and integrating:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3">
          <BlockMath math="\Phi_E = \iint_S \vec{E} \cdot d\vec{A} = \iint_S E \cos\theta \, dA" />
          <p className="text-sm text-slate-300">
            For a closed Gaussian boundary enclosing a 3D volume, the integral is designated by a ring:
          </p>
          <BlockMath math="\Phi_E = \oiint_S \vec{E} \cdot d\vec{A}" />
        </div>
      </section>

      {/* Section 4: Canonical Geometries in Uniform Fields */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Canonical Geometrical Examples in Uniform Fields
        </h2>

        <div className="space-y-4">
          {/* Cylinder */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300">Example I: Closed Cylinder Parallel to Uniform Field <InlineMath math="\vec{E} = E \hat{i}" /></h3>
            <p className="text-xs text-slate-300">
              The closed cylinder consists of three distinct sub-surfaces:
            </p>
            <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
              <li><strong className="text-slate-100">Left circular base (<InlineMath math="S_1" />):</strong> Outward normal is <InlineMath math="\hat{n}_1 = -\hat{i}" /> (<InlineMath math="\theta = 180^\circ" />). Thus, <InlineMath math="\Phi_1 = \vec{E}\cdot\vec{A}_1 = E A \cos(180^\circ) = -E(\pi R^2)" />.</li>
              <li><strong className="text-slate-100">Right circular base (<InlineMath math="S_2" />):</strong> Outward normal is <InlineMath math="\hat{n}_2 = +\hat{i}" /> (<InlineMath math="\theta = 0^\circ" />). Thus, <InlineMath math="\Phi_2 = \vec{E}\cdot\vec{A}_2 = E A \cos(0^\circ) = +E(\pi R^2)" />.</li>
              <li><strong className="text-slate-100">Curved cylindrical jacket (<InlineMath math="S_3" />):</strong> Outward normal is radial (<InlineMath math="\hat{n}_3 \perp \hat{i}" />, <InlineMath math="\theta = 90^\circ" />). Thus, <InlineMath math="\Phi_3 = \int E \cos(90^\circ) \, dA = 0" />.</li>
            </ul>
            <BlockMath math="\Phi_{\text{net}} = \Phi_1 + \Phi_2 + \Phi_3 = -E\pi R^2 + E\pi R^2 + 0 = 0" />
            <p className="text-xs text-slate-400">
              Every field line that enters through the left face exits through the right face. The net flux is zero because no net charge is enclosed inside.
            </p>
          </div>

          {/* Hemisphere */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-300">Example II: Open Hemispherical Bowl in a Parallel Field</h3>
            <p className="text-xs text-slate-300">
              Consider a hollow hemispherical bowl of radius <InlineMath math="R" /> placed in a uniform field <InlineMath math="\vec{E} = E \hat{k}" /> parallel to its axis of symmetry. To find the flux through the curved hemispherical surface:
            </p>
            <p className="text-xs text-slate-300">
              Close the hemisphere by placing a flat circular disk of radius <InlineMath math="R" /> over its rim. Since no charge is enclosed within the resulting closed solid, the total flux through the closed boundary must be zero:
            </p>
            <BlockMath math="\Phi_{\text{closed}} = \Phi_{\text{curved}} + \Phi_{\text{disk}} = 0 \implies \Phi_{\text{curved}} = -\Phi_{\text{disk}}" />
            <p className="text-xs text-slate-300">
              On the flat disk, the outward normal is <InlineMath math="-\hat{k}" />, so <InlineMath math="\Phi_{\text{disk}} = -E (\pi R^2)" />. Therefore:
            </p>
            <BlockMath math="\Phi_{\text{curved}} = +E \pi R^2" />
            <p className="text-xs text-emerald-400 font-semibold">
              The flux penetrating any curved surface in a uniform field equals the field times its projected cross-sectional area!
            </p>
          </div>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 07 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Electric flux is the dot product of electric field and vector area: <InlineMath math="\Phi_E = \vec{E}\cdot\vec{A} = EA\cos\theta" />.</li>
          <li>For closed surfaces, the outward-drawn normal is always defined as positive.</li>
          <li>In a uniform field, the net electric flux across any closed surface containing zero charge is identically zero.</li>
          <li>The flux through any arbitrary curved surface in a uniform field equals <InlineMath math="E \times A_{\text{projected}}" />.</li>
        </ul>
      </footer>
    </article>
  );
};
