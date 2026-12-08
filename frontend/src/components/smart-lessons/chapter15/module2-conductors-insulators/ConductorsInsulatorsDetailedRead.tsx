import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { ConductorInductionLab } from './ConductorInductionLab';
import { Shield, Zap, Sparkles, AlertCircle, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

export const ConductorsInsulatorsDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Title Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 02</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Conductors, Insulators & Electrostatic Induction
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          From Fermi sea electronic mobility and dielectric polarization to the five canonical theorems of electrostatic equilibrium, Faraday cage shielding, and lightning rod physics.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <ConductorInductionLab />

      {/* Section 1: Microscopic Classification of Matter */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Layers className="w-6 h-6 text-amber-400" />
          1. Microscopic Foundations: Conductors, Insulators & Semiconductors
        </h2>
        <p>
          In classical electrodynamics and condensed matter physics, materials are classified according to the mobility of their constituent electric charges when subjected to an external electrostatic field:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-base font-bold text-sky-400 mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" /> Conductors (Metals & Electrolytes)
            </h3>
            <p className="text-sm text-slate-300">
              In solid metallic conductors (such as copper, silver, and gold), valence electrons are not bound to individual atomic nuclei. Instead, they form a delocalized <strong className="text-white">electron gas</strong> (Fermi sea) with number density <InlineMath math="n \sim 10^{28}\text{ to }10^{29}\text{ m}^{-3}" />. These conduction electrons drift instantaneously under the slightest non-zero electric field until an internal equilibrium configuration is established. In liquid electrolytes and ionized plasmas, both positive cations and negative anions act as mobile charge carriers.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-base font-bold text-purple-400 mb-2 flex items-center gap-2">
              <Shield className="w-4 h-4" /> Insulators (Dielectrics)
            </h3>
            <p className="text-sm text-slate-300">
              In dielectric insulators (such as glass, quartz, mica, and dry air), valence electrons are tightly bound in localized covalent or ionic bonds. The energy bandgap between the valence band and the conduction band is large (<InlineMath math="E_g > 5\text{ eV}" />), meaning thermal energy at room temperature cannot excite electrons into conduction states. Consequently, charges cannot undergo macroscopic translation; an applied field produces only microscopic elastic displacement of electron clouds relative to positive nuclei—a phenomenon known as <strong className="text-white">electric polarization</strong>.
            </p>
          </div>
        </div>

        <p>
          Semiconductors (silicon, germanium) occupy the intermediate domain (<InlineMath math="E_g \sim 1\text{ eV}" />), where charge carrier density and conductivity are strongly temperature-dependent and can be manipulated by extrinsic chemical doping.
        </p>
      </section>

      {/* Section 2: Five Laws of Conductors in Electrostatic Equilibrium */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-amber-400" />
          2. The Five Fundamental Theorems of Electrostatic Equilibrium
        </h2>
        <p>
          When an isolated conductor reaches electrostatic equilibrium (where all macroscopic charge transport has ceased), its physical behavior is governed by five rigorous mathematical consequences of Maxwell&apos;s equations and Coulomb&apos;s law:
        </p>

        <div className="space-y-4">
          {/* Theorem 1 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Theorem I: Electric Field Inside a Conductor is Zero
            </h3>
            <div className="text-sm text-slate-300 space-y-2">
              <BlockMath math="\vec{E}_{\text{inside}} = \vec{0}" />
              <p>
                <strong>Mathematical Proof:</strong> Suppose the interior electric field were non-zero, <InlineMath math="\vec{E} \neq \vec{0}" />. By the Lorentz force law, each free electron of charge <InlineMath math="-e" /> would experience a force <InlineMath math="\vec{F} = -e\vec{E}" /> and accelerate. This would generate an electric current. However, in electrostatic equilibrium, no currents can exist by definition. Hence, the interior electric field must be identically zero everywhere within the conductor bulk.
              </p>
            </div>
          </div>

          {/* Theorem 2 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Theorem II: All Excess Net Charge Resides Exclusively on the Outer Surface
            </h3>
            <div className="text-sm text-slate-300 space-y-2">
              <BlockMath math="\rho_{\text{bulk}} = 0 \quad \text{everywhere inside the conductor}" />
              <p>
                <strong>Proof via Gauss&apos;s Law:</strong> Construct an arbitrary closed Gaussian surface <InlineMath math="S" /> located entirely within the interior metallic bulk of the conductor. Since <InlineMath math="\vec{E} = \vec{0}" /> everywhere on <InlineMath math="S" />, the net electric flux across this surface is:
              </p>
              <BlockMath math="\Phi_E = \oint_S \vec{E} \cdot d\vec{A} = \oint_S \vec{0} \cdot d\vec{A} = 0" />
              <p>
                By Gauss&apos;s law, <InlineMath math="\Phi_E = \frac{Q_{\text{enclosed}}}{\varepsilon_0}" />, which implies <InlineMath math="Q_{\text{enclosed}} = 0" /> for any arbitrary interior volume. Therefore, the volume charge density <InlineMath math="\rho = 0" /> inside, and any excess charge supplied to the conductor must distribute itself across the outermost geometric boundary.
              </p>
            </div>
          </div>

          {/* Theorem 3 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Theorem III: Electric Field Just Outside the Conductor is Perpendicular to the Surface
            </h3>
            <div className="text-sm text-slate-300 space-y-2">
              <BlockMath math="\vec{E}_{\text{surface}} = \frac{\sigma}{\varepsilon_0} \, \hat{n}" />
              <p>
                <strong>Proof of Normal Direction:</strong> Resolve <InlineMath math="\vec{E}" /> at the surface into normal (<InlineMath math="E_\perp" />) and tangential (<InlineMath math="E_\parallel" />) components. If <InlineMath math="E_\parallel \neq 0" />, free surface charges would experience a tangential force <InlineMath math="F_\parallel = qE_\parallel" /> and slide along the surface, violating static equilibrium. Hence, <InlineMath math="E_\parallel = 0" /> and <InlineMath math="\vec{E}" /> is strictly perpendicular to the conducting surface.
              </p>
              <p>
                <strong>Proof of Magnitude:</strong> Construct a miniature cylindrical Gaussian pillbox of cross-sectional area <InlineMath math="\Delta A" /> spanning across the boundary. The inner end cap lies in the bulk where <InlineMath math="\vec{E} = \vec{0}" />. The curved sides are parallel to <InlineMath math="\vec{E}" />, yielding zero flux. The outer end cap lies just outside where <InlineMath math="\vec{E} \parallel \hat{n}" />.
              </p>
              <BlockMath math="\oint \vec{E}\cdot d\vec{A} = E \Delta A = \frac{Q_{\text{enc}}}{\varepsilon_0} = \frac{\sigma \Delta A}{\varepsilon_0} \implies E = \frac{\sigma}{\varepsilon_0}" />
            </div>
          </div>

          {/* Theorem 4 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Theorem IV: The Entire Conductor is an Equipotential Volume
            </h3>
            <div className="text-sm text-slate-300 space-y-2">
              <BlockMath math="V_A - V_B = -\int_B^A \vec{E} \cdot d\vec{r} = 0 \implies V = \text{constant}" />
              <p>
                Because <InlineMath math="\vec{E} = \vec{0}" /> throughout the interior, the line integral of electric field between any two interior points <InlineMath math="A" /> and <InlineMath math="B" /> vanishes identically. Furthermore, because <InlineMath math="E_\parallel = 0" /> on the surface, moving a charge along the surface requires zero work. Hence, every point inside and on the boundary of a conductor resides at exactly the same electrostatic potential.
              </p>
            </div>
          </div>

          {/* Theorem 5 */}
          <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Theorem V: Electrostatic Shielding & Cavity Properties
            </h3>
            <div className="text-sm text-slate-300 space-y-2">
              <BlockMath math="\vec{E}_{\text{cavity}} = \vec{0} \quad \text{(when no charge is placed inside the cavity)}" />
              <p>
                In any empty cavity inside a conductor (regardless of whether the conductor is charged or immersed in intense external electric fields), the electric field is strictly zero everywhere inside the cavity. The inner surface of the cavity carries exactly zero induced charge. This forms the foundation of the <strong className="text-white">Faraday Cage</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Electrostatic Induction Mechanism */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Zap className="w-6 h-6 text-amber-400" />
          3. The Mechanism of Electrostatic Induction
        </h2>
        <p>
          <strong className="text-white">Electrostatic Induction</strong> is the redistribution of electrical charge in a body caused by the presence of nearby charges, without any physical contact between them:
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-base font-bold text-slate-100">Step-by-Step Cycle of Charging by Induction:</h3>
          <ol className="list-decimal list-inside space-y-3 text-sm text-slate-300">
            <li>
              <strong className="text-amber-300">Initial State:</strong> An isolated neutral metallic sphere rests on an insulating stand. Free electrons and positive ions are uniformly distributed (<InlineMath math="Q_{\text{net}} = 0" />).
            </li>
            <li>
              <strong className="text-amber-300">Approach of Charged Rod:</strong> Bring a positively charged glass rod near the left side of the sphere (without touching). Free electrons in the sphere are attracted toward the left side, accumulating an induced negative surface charge density. The right side is depleted of electrons, leaving an equal magnitude of positive induced charge.
            </li>
            <li>
              <strong className="text-amber-300">Earthing (Grounding):</strong> Connect the right side of the sphere to Earth with a conductive wire while keeping the glass rod in position. Earth acts as an infinite charge reservoir. Free electrons from the Earth flow up through the grounding wire to neutralize the positive bound charges on the right side.
            </li>
            <li>
              <strong className="text-amber-300">Disconnecting Ground:</strong> Break the grounding wire connection first. The sphere now possesses a net negative charge trapped by the presence of the nearby positive rod.
            </li>
            <li>
              <strong className="text-amber-300">Removing Inducing Rod:</strong> Move the glass rod away into the distance. The excess electrons on the sphere repel one another and redistribute uniformly across the entire outer spherical surface. The sphere is now permanently negatively charged without ever touching the rod!
            </li>
          </ol>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-sm text-slate-300">
          <strong className="text-amber-400">Golden Rule of Induction:</strong> The sign of the charge acquired by an object through induction followed by grounding is always <strong className="text-white">opposite</strong> to the sign of the charge on the inducing body!
        </div>
      </section>

      {/* Section 4: Curvature and Corona Discharge */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          4. Surface Charge Density Dependence on Curvature (<InlineMath math="\sigma \propto 1/R" />)
        </h2>
        <p>
          On an irregularly shaped conductor, the electrostatic potential <InlineMath math="V" /> is uniform everywhere across the surface. However, the surface charge density <InlineMath math="\sigma" /> and the electric field <InlineMath math="E = \sigma/\varepsilon_0" /> vary significantly according to the local radius of curvature <InlineMath math="R" />.
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3">
          <h3 className="text-base font-bold text-amber-300">Mathematical Proof via Connected Conducting Spheres:</h3>
          <p className="text-sm text-slate-300">
            Consider two conducting spheres of radii <InlineMath math="R_1" /> and <InlineMath math="R_2" /> separated by a large distance but connected by a thin conductive wire so they share a common potential <InlineMath math="V_1 = V_2 = V" />:
          </p>
          <BlockMath math="V = \frac{1}{4\pi\varepsilon_0}\frac{q_1}{R_1} = \frac{1}{4\pi\varepsilon_0}\frac{q_2}{R_2} \implies \frac{q_1}{q_2} = \frac{R_1}{R_2}" />
          <p className="text-sm text-slate-300">
            Now compute the surface charge density on each sphere, <InlineMath math="\sigma_1 = \frac{q_1}{4\pi R_1^2}" /> and <InlineMath math="\sigma_2 = \frac{q_2}{4\pi R_2^2}" />:
          </p>
          <BlockMath math="\frac{\sigma_1}{\sigma_2} = \frac{q_1 / R_1^2}{q_2 / R_2^2} = \left(\frac{q_1}{q_2}\right) \left(\frac{R_2}{R_1}\right)^2 = \left(\frac{R_1}{R_2}\right) \left(\frac{R_2^2}{R_1^2}\right) = \frac{R_2}{R_1}" />
          <BlockMath math="\sigma \propto \frac{1}{R} \implies E_{\text{surface}} = \frac{\sigma}{\varepsilon_0} \propto \frac{1}{R}" />
        </div>

        <p className="text-sm text-slate-300">
          <strong className="text-white">Action of Points & Corona Discharge:</strong> At sharp points, edges, or needle tips, the radius of curvature <InlineMath math="R \to 0" />, driving <InlineMath math="\sigma" /> and the local electric field <InlineMath math="E" /> to extreme values. When <InlineMath math="E" /> exceeds the dielectric breakdown strength of dry air (<InlineMath math="E_{\text{breakdown}} \approx 3 \times 10^6\text{ V/m}" />), air molecules are ionized into electrons and positive ions. This localized ionization glow and charge leakage is called <strong className="text-amber-400">Corona Discharge</strong> (or St. Elmo&apos;s Fire). This is the governing scientific mechanism behind <strong className="text-white">lightning arresters</strong> on tall skyscrapers.
        </p>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 02 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Conductors have free conduction electrons that drift to the surface; insulators have bound charges that polarize.</li>
          <li>Inside any static conductor: <InlineMath math="\vec{E} = \vec{0}" />, bulk charge <InlineMath math="\rho = 0" />, and potential <InlineMath math="V = \text{const}" />.</li>
          <li>Just outside a conductor surface: <InlineMath math="\vec{E} = \frac{\sigma}{\varepsilon_0}\hat{n}" />, strictly perpendicular to the boundary.</li>
          <li>An empty cavity in a conductor is shielded completely from all external electrostatic fields (<InlineMath math="\vec{E}_{\text{cavity}} = \vec{0}" />).</li>
          <li>Surface charge density is inversely proportional to radius of curvature (<InlineMath math="\sigma \propto 1/R" />), causing intense fields at sharp points.</li>
        </ul>
      </footer>
    </article>
  );
};
