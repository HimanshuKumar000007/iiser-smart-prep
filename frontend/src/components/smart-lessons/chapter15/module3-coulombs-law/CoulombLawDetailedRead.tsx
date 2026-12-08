import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { CoulombLawLab } from './CoulombLawLab';
import { Zap, Scale, Compass, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export const CoulombLawDetailedRead: React.FC = () => {
  return (
    <article className="max-w-4xl mx-auto space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 pb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
          <span>Module 03</span>
          <span>•</span>
          <span>IISER IAT Physics Masterclass</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Coulomb&apos;s Law of Electrostatics & Dielectrics
        </h1>
        <p className="mt-3 text-lg text-slate-400 leading-normal">
          The inverse-square force law in scalar and vector formalism, permittivity of free space, dielectric screening, and a deep comparative analysis with Newtonian gravitation.
        </p>
      </header>

      {/* Interactive Simulation Lab */}
      <CoulombLawLab />

      {/* Section 1: Statement and Scalar Formulation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Zap className="w-6 h-6 text-amber-400" />
          1. Historical Context and Scalar Formulation
        </h2>
        <p>
          In 1785, Charles-Augustin de Coulomb utilized an ultra-sensitive torsion balance to experimentally measure the forces between small charged spheres. He established that the electrostatic force between two stationary point charges is directly proportional to the product of the magnitudes of the charges and inversely proportional to the square of the distance separating them.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
          <span className="text-xs uppercase font-bold text-amber-400 tracking-wider">Coulomb&apos;s Law (Scalar Form in Vacuum)</span>
          <BlockMath math="F = k_e \frac{|q_1 q_2|}{r^2} = \frac{1}{4\pi\varepsilon_0} \frac{|q_1 q_2|}{r^2}" />
          <p className="text-sm text-slate-300">
            Where:
          </p>
          <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
            <li><InlineMath math="q_1, q_2" /> are the electrostatic charges expressed in Coulombs (<InlineMath math="\text{C}" />).</li>
            <li><InlineMath math="r" /> is the center-to-center distance in meters (<InlineMath math="\text{m}" />).</li>
            <li><InlineMath math="\varepsilon_0 = 8.8541878 \times 10^{-12}\ \text{C}^2\cdot\text{N}^{-1}\cdot\text{m}^{-2}\ (\text{or F}\cdot\text{m}^{-1})" /> is the <strong className="text-white">permittivity of free space</strong>.</li>
            <li><InlineMath math="k_e = \frac{1}{4\pi\varepsilon_0} \approx 8.98755 \times 10^9\ \text{N}\cdot\text{m}^2\cdot\text{C}^{-2}" /> is the electrostatic Coulomb constant.</li>
          </ul>
        </div>
      </section>

      {/* Section 2: Complete Vector Formulation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Compass className="w-6 h-6 text-amber-400" />
          2. Complete Vector Formulation & Newton&apos;s Third Law
        </h2>
        <p>
          Because force is intrinsically a vector quantity, scalar expressions are insufficient for multidimensional configurations. Consider two point charges <InlineMath math="q_1" /> and <InlineMath math="q_2" /> located at position vectors <InlineMath math="\vec{r}_1" /> and <InlineMath math="\vec{r}_2" /> relative to an origin <InlineMath math="O" />:
        </p>

        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-xl space-y-4">
          <h3 className="text-base font-bold text-slate-100">Displacement and Unit Vectors:</h3>
          <p className="text-sm text-slate-300">
            The displacement vector pointing from charge <InlineMath math="q_2" /> to charge <InlineMath math="q_1" /> is:
          </p>
          <BlockMath math="\vec{r}_{12} = \vec{r}_1 - \vec{r}_2" />
          <p className="text-sm text-slate-300">
            Its magnitude is <InlineMath math="r_{12} = |\vec{r}_{12}| = |\vec{r}_1 - \vec{r}_2|" />, and the corresponding unit vector is:
          </p>
          <BlockMath math="\hat{r}_{12} = \frac{\vec{r}_{12}}{r_{12}} = \frac{\vec{r}_1 - \vec{r}_2}{|\vec{r}_1 - \vec{r}_2|}" />

          <h3 className="text-base font-bold text-slate-100">Force Exerted on <InlineMath math="q_1" /> by <InlineMath math="q_2" /> (<InlineMath math="\vec{F}_{12}" />):</h3>
          <BlockMath math="\vec{F}_{12} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{r_{12}^2} \hat{r}_{12} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{|\vec{r}_1 - \vec{r}_2|^3} (\vec{r}_1 - \vec{r}_2)" />

          <p className="text-sm text-slate-300">
            Similarly, the force exerted on charge <InlineMath math="q_2" /> by charge <InlineMath math="q_1" /> is:
          </p>
          <BlockMath math="\vec{F}_{21} = \frac{1}{4\pi\varepsilon_0} \frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3} (\vec{r}_2 - \vec{r}_1)" />

          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-slate-200">
            <strong className="text-emerald-400">Automatic Sign Handling:</strong> When inserting charges with their algebraic signs (<InlineMath math="+q" /> or <InlineMath math="-q" />):
            <ul className="list-disc list-inside mt-1 space-y-0.5">
              <li>If <InlineMath math="q_1 q_2 > 0" /> (like charges), <InlineMath math="\vec{F}_{12}" /> points along <InlineMath math="+\hat{r}_{12}" /> (away from <InlineMath math="q_2" />, repulsive).</li>
              <li>If <InlineMath math="q_1 q_2 < 0" /> (opposite charges), <InlineMath math="\vec{F}_{12}" /> points along <InlineMath math="-\hat{r}_{12}" /> (toward <InlineMath math="q_2" />, attractive).</li>
              <li>Because <InlineMath math="(\vec{r}_1 - \vec{r}_2) = -(\vec{r}_2 - \vec{r}_1)" />, it immediately follows that <strong className="text-white"><InlineMath math="\vec{F}_{12} = -\vec{F}_{21}" /></strong>, in exact conformance with Newton&apos;s Third Law of Motion.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Dielectric Medium & Relative Permittivity */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Sparkles className="w-6 h-6 text-amber-400" />
          3. Dielectric Medium, Relative Permittivity & Solvent Chemistry
        </h2>
        <p>
          When the region between two charges is filled with an insulating dielectric medium rather than vacuum, the electric field polarizes the medium&apos;s molecules. These bound charges create an internal opposing field that partially screens the Coulomb interaction:
        </p>

        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-3">
          <BlockMath math="F_{\text{medium}} = \frac{1}{4\pi\varepsilon} \frac{|q_1 q_2|}{r^2} = \frac{1}{4\pi\varepsilon_0 \varepsilon_r} \frac{|q_1 q_2|}{r^2} = \frac{F_{\text{vacuum}}}{\varepsilon_r}" />
          <p className="text-sm text-slate-300">
            The dimensionless ratio <InlineMath math="\varepsilon_r = K = \frac{\varepsilon}{\varepsilon_0}" /> is called the <strong className="text-white">relative permittivity</strong> or <strong className="text-white">dielectric constant</strong> of the substance:
          </p>
          <ul className="text-sm text-slate-300 list-disc list-inside space-y-1">
            <li><strong className="text-slate-100">Vacuum:</strong> <InlineMath math="\varepsilon_r = 1.00000" /></li>
            <li><strong className="text-slate-100">Air (STP):</strong> <InlineMath math="\varepsilon_r \approx 1.00059 \approx 1" /></li>
            <li><strong className="text-slate-100">Transformer Oil:</strong> <InlineMath math="\varepsilon_r \approx 2.2" /></li>
            <li><strong className="text-slate-100">Pure Water:</strong> <InlineMath math="\varepsilon_r \approx 80.4" /> at 20 °C</li>
            <li><strong className="text-slate-100">Ideal Conductor:</strong> <InlineMath math="\varepsilon_r \to \infty" /> (complete electrostatic cancellation)</li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sm text-slate-300">
          <strong className="text-sky-300">Biochemical Significance of Water&apos;s High Dielectric Constant:</strong> In crystalline table salt (<InlineMath math="\text{NaCl}" />), <InlineMath math="\text{Na}^+" /> and <InlineMath math="\text{Cl}^-" /> ions are held together by formidable electrostatic binding forces. When immersed in liquid water (<InlineMath math="\varepsilon_r \approx 80" />), the mutual attractive force is suppressed by a factor of 80:
          <BlockMath math="F_{\text{water}} = \frac{F_{\text{lattice}}}{80.4}" />
          At room temperature, the thermal kinetic energy <InlineMath math="k_B T" /> easily exceeds this weakened electrostatic attraction, causing spontaneous dissolution into hydrated, mobile ions. Without this dielectric screening, aqueous biochemistry and biological cell membranes could not exist!
        </div>
      </section>

      {/* Section 4: Comparison with Gravitation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
          <Scale className="w-6 h-6 text-amber-400" />
          4. Electrostatic Force vs Gravitational Force
        </h2>
        <p>
          Both Coulomb&apos;s law and Newton&apos;s law of gravitation are fundamental inverse-square central forces, yet they differ profoundly in physical origin and magnitude:
        </p>

        <div className="overflow-x-auto my-4">
          <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
            <thead className="bg-slate-800 text-slate-200">
              <tr>
                <th className="p-3 border-b border-slate-700">Property</th>
                <th className="p-3 border-b border-slate-700">Electrostatic Force (Coulomb)</th>
                <th className="p-3 border-b border-slate-700">Gravitational Force (Newton)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              <tr>
                <td className="p-3 font-semibold text-white">Mathematical Law</td>
                <td className="p-3 font-mono text-amber-400"><InlineMath math="F_e = k_e \frac{|q_1 q_2|}{r^2}" /></td>
                <td className="p-3 font-mono text-sky-400"><InlineMath math="F_g = G \frac{m_1 m_2}{r^2}" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Nature of Force</td>
                <td className="p-3">Attractive or Repulsive (dual polarity)</td>
                <td className="p-3">Strictly Attractive (single positive mass)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Coupling Constant</td>
                <td className="p-3"><InlineMath math="k_e \approx 8.99 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2" /></td>
                <td className="p-3"><InlineMath math="G \approx 6.674 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Medium Dependence</td>
                <td className="p-3 text-red-400 font-semibold">Strongly dependent (<InlineMath math="F \propto 1/\varepsilon_r" />)</td>
                <td className="p-3 text-emerald-400 font-semibold">Completely independent of medium</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Relative Ratio (for two electrons)</td>
                <td className="p-3 font-bold text-amber-300" colSpan={2}>
                  <InlineMath math="\frac{F_e}{F_g} = \frac{k_e e^2}{G m_e^2} \approx \frac{(8.99 \times 10^9)(1.6 \times 10^{-19})^2}{(6.67 \times 10^{-11})(9.11 \times 10^{-31})^2} \approx 4.17 \times 10^{42}" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Summary Box */}
      <footer className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-500/30">
        <h4 className="text-base font-bold text-amber-400 mb-2 flex items-center gap-2">
          <AlertCircle className="w-5 h-5" /> Module 03 Core Conceptual Synthesis
        </h4>
        <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          <li>Coulomb&apos;s law is an inverse-square central force acting strictly along the line joining point charges.</li>
          <li>In vector notation, <InlineMath math="\vec{F}_{12} = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{|\vec{r}_1-\vec{r}_2|^3}(\vec{r}_1-\vec{r}_2)" /> handles signs automatically and satisfies <InlineMath math="\vec{F}_{12} = -\vec{F}_{21}" />.</li>
          <li>An intervening medium of dielectric constant <InlineMath math="\varepsilon_r" /> attenuates electrostatic force by <InlineMath math="F = F_0/\varepsilon_r" />.</li>
          <li>For fundamental particles, electrostatic forces dominate gravitation by more than 42 orders of magnitude.</li>
        </ul>
      </footer>
    </article>
  );
};
