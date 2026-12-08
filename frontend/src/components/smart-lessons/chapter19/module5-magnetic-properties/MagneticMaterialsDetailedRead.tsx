import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { MaterialPropertiesLab } from './MaterialPropertiesLab';
import {
  Layers,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Magnet,
  ArrowRight,
  Flame,
  Zap,
  Info,
  Table
} from 'lucide-react';

export const MagneticMaterialsDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 05 • Core Matter Classification
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 10 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Magnetic Properties of Materials
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          The quantum mechanical classification of matter: Diamagnetism, Paramagnetism, Ferromagnetism, Curie’s Law, the Meissner effect in superconductors, and comparative field behaviors for the IISER Aptitude Test.
        </p>
      </section>

      {/* Section 01: Physical Intuition */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Magnet className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: Three Responses to an Applied Magnetic Field</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          When an arbitrary substance is placed inside an external magnetic field, Faraday discovered that it responds in one of three fundamentally distinct ways:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-2 text-xs sm:text-sm">
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-mono font-bold text-rose-400 uppercase block">1. Diamagnetic</span>
            <p className="text-slate-300 leading-relaxed">
              Weakly <strong className="text-rose-300">repelled</strong> by magnetic poles; moves from stronger to weaker field regions.
            </p>
            <span className="text-[11px] text-slate-400 font-mono block">Examples: Bi, Cu, H₂O, Pb, NaCl</span>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase block">2. Paramagnetic</span>
            <p className="text-slate-300 leading-relaxed">
              Weakly <strong className="text-cyan-300">attracted</strong> toward magnetic poles; moves from weaker to stronger field regions.
            </p>
            <span className="text-[11px] text-slate-400 font-mono block">Examples: Al, Na, O₂ (liquid), Pt</span>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase block">3. Ferromagnetic</span>
            <p className="text-slate-300 leading-relaxed">
              Powerfully, <strong className="text-amber-300">intensely attracted</strong> toward magnetic poles; retains permanent magnetization.
            </p>
            <span className="text-[11px] text-slate-400 font-mono block">Examples: Fe, Co, Ni, NdFeB, Alnico</span>
          </div>
        </div>
      </section>

      {/* Section 02: Diamagnetism Deep-Dive */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-rose-400" />
          <span>02. Diamagnetism: Lenz’s Law Induction & Perfect Superconductors</span>
        </h2>
        <div className="space-y-3 text-xs sm:text-sm">
          <p className="text-slate-300 leading-relaxed">
            Diamagnetism is a universal property present in <strong className="text-white">all substances</strong>, though it is often completely overshadowed by stronger paramagnetic or ferromagnetic effects. It occurs in atoms with <strong className="text-white">paired electrons</strong>, where the net permanent atomic magnetic dipole moment is zero in the absence of an external field.
          </p>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-rose-400 font-mono uppercase text-xs block">
              Microscopic Mechanism (Lenz's Law on Orbiting Electrons):
            </span>
            <p className="text-slate-300 leading-relaxed">
              When an external field <InlineMath math="\vec{B}_{\text{ext}}" /> is switched on, by Faraday’s law of induction an electric field is induced around each electron orbit. For an electron whose orbital magnetic moment is parallel to <InlineMath math="\vec{B}_{\text{ext}}" />, the induced torque slows its speed; for an electron whose orbital moment is antiparallel, the torque speeds it up. Consequently, an unbalance is created: a net magnetic moment is induced <strong className="text-rose-400">strictly antiparallel</strong> to the external field.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 block font-bold">Susceptibility (<InlineMath math="\chi_m" />):</span>
              <span className="text-rose-400 font-bold block text-sm">-10⁻⁵ &le; \chi_m &lt; 0 (Negative & Small)</span>
              <span className="text-slate-500 text-[10px]">Temperature Independent!</span>
            </div>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 block font-bold">Relative Permeability (<InlineMath math="\mu_r" />):</span>
              <span className="text-white font-bold block text-sm">0 &le; \mu_r &lt; 1 (Slightly less than 1)</span>
              <span className="text-slate-500 text-[10px]">\mu &lt; \mu_0</span>
            </div>
          </div>

          {/* Superconductor callout */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-200/90 space-y-2">
            <div className="flex items-center gap-2 font-bold text-emerald-400 font-heading">
              <Zap className="w-4 h-4" />
              <span>Perfect Diamagnetism: The Meissner Effect in Superconductors</span>
            </div>
            <p className="text-xs sm:text-sm">
              When a material is cooled below its critical superconducting transition temperature <InlineMath math="T_c" /> in a magnetic field, it expels all magnetic flux from its interior. Inside a superconductor, <InlineMath math="\vec{B} \equiv \vec{0}" />.
            </p>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-emerald-500/20 text-center font-mono text-xs">
              <BlockMath math="\vec{B} = \mu_0(\vec{H} + \vec{M}) = 0 \implies \vec{M} = -\vec{H}" />
              <BlockMath math="\chi_m = \frac{M}{H} = -1.0, \quad \mu_r = 1 + \chi_m = 0" />
            </div>
            <p className="text-[11px] text-emerald-300">
              A superconductor is an ideal, perfect diamagnet (<InlineMath math="\chi_m = -1" />, <InlineMath math="\mu_r = 0" />). This magnetic flux expulsion allows high-temperature superconductors to levitate stably above permanent magnets.
            </p>
          </div>
        </div>
      </section>

      {/* Section 03: Paramagnetism Deep-Dive */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Flame className="w-5 h-5 text-cyan-400" />
          <span>03. Paramagnetism & Curie’s Law: Competition Between Alignment & Thermal Agitation</span>
        </h2>
        <div className="space-y-3 text-xs sm:text-sm">
          <p className="text-slate-300 leading-relaxed">
            Paramagnetism occurs in materials containing atoms with <strong className="text-white">unpaired valence electrons</strong> (e.g., aluminum, sodium, platinum, and liquid oxygen). Each individual atom possesses a permanent magnetic dipole moment.
          </p>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-cyan-400 font-heading block">
              Curie’s Law Formulation:
            </span>
            <p className="text-slate-300 leading-relaxed">
              In the absence of an applied field, thermal vibrations (<InlineMath math="k_B T" />) completely randomize dipole orientations, resulting in zero net macroscopic magnetisation (<InlineMath math="M = 0" />). When an external field <InlineMath math="\vec{B}_{\text{ext}}" /> is applied, the magnetic torque <InlineMath math="\vec{\tau} = \vec{m}\times\vec{B}" /> tries to align the dipoles parallel to the field, while thermal agitation continuously disrupts this order.
            </p>
            <p className="text-slate-300">
              In weak fields at absolute temperature <InlineMath math="T" />, Pierre Curie established that the magnetic susceptibility is inversely proportional to <InlineMath math="T" />:
            </p>
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-center font-mono">
              <BlockMath math="\chi_m = \frac{C}{T} \implies M = \frac{C}{T} H" />
            </div>
            <p className="text-[11px] text-slate-400">
              where <InlineMath math="C" /> is the material-specific <strong className="text-white">Curie constant</strong>. At extremely low temperatures or enormous magnetic fields, all atomic dipoles align completely; the magnetisation reaches a constant <strong className="text-white">saturation value <InlineMath math="M_{\text{sat}}" /></strong>, beyond which Curie’s law no longer holds.
            </p>
          </div>
        </div>
      </section>

      {/* Section 04: Ferromagnetism Deep-Dive */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>04. Ferromagnetism: Quantum Exchange Coupling & Domain Architecture</span>
        </h2>
        <div className="space-y-3 text-xs sm:text-sm">
          <p className="text-slate-300 leading-relaxed">
            In ferromagnetic materials (such as iron, cobalt, nickel, and gadolinium), individual atoms possess strong permanent magnetic dipole moments. Unlike paramagnets where dipoles act independently, in ferromagnets neighboring atomic dipoles interact via a powerful, purely quantum-mechanical phenomenon called <strong className="text-amber-400">exchange coupling</strong> (governed by the Pauli exclusion principle and Coulomb electrostatic interactions).
          </p>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="font-bold text-amber-400 font-heading block">
              Weiss Domains & Spontaneous Magnetisation:
            </span>
            <p className="text-slate-300 leading-relaxed">
              Exchange coupling forces all neighboring atomic dipoles over microscopic regions—called <strong className="text-white">Weiss domains</strong> (measuring <InlineMath math="\sim 1\text{ mm}" /> across and containing <InlineMath math="10^{17}" /> to <InlineMath math="10^{21}" /> atoms)—to align spontaneously in the exact same direction, even in the complete absence of an external magnetic field!
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 font-mono text-xs">
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-amber-400 font-bold block">Susceptibility (<InlineMath math="\chi_m" />):</span>
                <span className="text-white font-bold"><InlineMath math="\chi_m \gg 1 \quad (\sim 10^3 \text{ to } 10^5)" /></span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                <span className="text-emerald-400 font-bold block">Relative Permeability (<InlineMath math="\mu_r" />):</span>
                <span className="text-white font-bold"><InlineMath math="\mu_r \gg 1 \quad (\sim 10^3 \text{ to } 10^5)" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Master Comparative Matrix Table */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Table className="w-5 h-5 text-amber-400" />
          <span>05. Master Comparative Matrix: 10 Fundamental Diagnostic Properties</span>
        </h2>
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-x-auto">
          <table className="w-full text-xs text-left min-w-[620px]">
            <thead className="bg-slate-900 text-amber-400 uppercase font-mono border-b border-slate-800">
              <tr>
                <th className="p-2.5">Diagnostic Property</th>
                <th className="p-2.5 text-rose-400">Diamagnetic</th>
                <th className="p-2.5 text-cyan-400">Paramagnetic</th>
                <th className="p-2.5 text-amber-400">Ferromagnetic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-body text-slate-300">
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Permanent Atomic Dipoles</td>
                <td className="p-2.5 text-rose-300">Zero (Paired electrons)</td>
                <td className="p-2.5 text-cyan-300">Non-zero (Unpaired electrons)</td>
                <td className="p-2.5 text-amber-300">Non-zero (Strong exchange coupled)</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Field Response</td>
                <td className="p-2.5 text-rose-300">Weakly repelled</td>
                <td className="p-2.5 text-cyan-300">Weakly attracted</td>
                <td className="p-2.5 text-amber-300">Strongly attracted</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Motion in Non-Uniform Field</td>
                <td className="p-2.5">Stronger &rarr; Weaker field</td>
                <td className="p-2.5">Weaker &rarr; Stronger field</td>
                <td className="p-2.5">Weaker &rarr; Stronger field (rapid)</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Susceptibility (<InlineMath math="\chi_m" />)</td>
                <td className="p-2.5 font-mono text-rose-400">-10⁻⁵ &le; \chi &lt; 0 (negative)</td>
                <td className="p-2.5 font-mono text-cyan-400">0 &lt; \chi &le; 10⁻³ (small positive)</td>
                <td className="p-2.5 font-mono text-amber-400">\chi \gg 1 (huge positive)</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Relative Permeability (<InlineMath math="\mu_r" />)</td>
                <td className="p-2.5 font-mono">0 &le; \mu_r &lt; 1</td>
                <td className="p-2.5 font-mono">\mu_r &gt; 1 (slightly)</td>
                <td className="p-2.5 font-mono">\mu_r \gg 1</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Temperature Dependence</td>
                <td className="p-2.5 text-emerald-400 font-semibold">Independent of T</td>
                <td className="p-2.5 font-mono">Curie’s Law (\chi \propto 1/T)</td>
                <td className="p-2.5 font-mono">Curie-Weiss (<InlineMath math="\chi \propto \frac{1}{T - T_c}" />)</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Field Lines Penetration</td>
                <td className="p-2.5">Expelled out of material</td>
                <td className="p-2.5">Slightly concentrated in material</td>
                <td className="p-2.5">Enormously crowded in material</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Freely Suspended Thin Rod</td>
                <td className="p-2.5 text-rose-300 font-semibold">Aligns perpendicular (&perp; B)</td>
                <td className="p-2.5 text-cyan-300 font-semibold">Aligns parallel (|| B)</td>
                <td className="p-2.5 text-amber-300 font-semibold">Aligns rapidly parallel (|| B)</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Liquid in U-Tube under Pole</td>
                <td className="p-2.5">Liquid level drops</td>
                <td className="p-2.5">Liquid level rises slightly</td>
                <td className="p-2.5">Liquid level rises dramatically</td>
              </tr>
              <tr className="hover:bg-slate-900/40">
                <td className="p-2.5 font-semibold text-white">Prototypical Examples</td>
                <td className="p-2.5 font-mono">Bi, Cu, H₂O, Si, N₂ (gas)</td>
                <td className="p-2.5 font-mono">Al, Na, Ca, O₂ (liquid), Pt</td>
                <td className="p-2.5 font-mono">Fe, Co, Ni, Gd, Fe₃O₄</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 06: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Magnet className="w-5 h-5 text-amber-400" />
          <span>06. Interactive Physics Simulation: Material Properties & Thermal Disorder</span>
        </h2>
        <MaterialPropertiesLab />
      </section>

      {/* Section 07: Solved Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>07. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Three rigorous, mathematically complete pedagogical demonstrations following the 8-component structure.
          </p>
        </div>

        {/* Example 5.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 5.1 • Curie's Law Temperature Shift in Liquid Oxygen
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Core Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A sample of paramagnetic salt has a magnetic susceptibility of <InlineMath math="\chi_1 = 2.40 \times 10^{-4}" /> at room temperature <InlineMath math="T_1 = 300\text{ K}" />. The sample is cooled down to the boiling point of liquid nitrogen (<InlineMath math="T_2 = 77.0\text{ K}" />). Assuming the material strictly obeys Curie’s Law over this temperature range, determine:
                <br />
                (a) The new magnetic susceptibility <InlineMath math="\chi_2" /> at <InlineMath math="77.0\text{ K}" />.
                <br />
                (b) The ratio of induced magnetisation <InlineMath math="M_2 / M_1" /> under the same applied external magnetic field.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Initial temperature: <InlineMath math="T_1 = 300\text{ K}" /></li>
                <li>Initial susceptibility: <InlineMath math="\chi_1 = 2.40 \times 10^{-4}" /></li>
                <li>Final temperature: <InlineMath math="T_2 = 77.0\text{ K}" /></li>
                <li>Applied field <InlineMath math="H" />: Constant</li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                According to Curie’s Law for paramagnets, <InlineMath math="\chi_m = C / T" />. Therefore, for two different absolute temperatures, <InlineMath math="\frac{\chi_2}{\chi_1} = \frac{T_1}{T_2}" />. Since <InlineMath math="M = \chi_m H" />, the ratio of magnetisations under constant field is <InlineMath math="\frac{M_2}{M_1} = \frac{\chi_2}{\chi_1}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="\chi_2 = \chi_1 \left( \frac{T_1}{T_2} \right), \quad \frac{M_2}{M_1} = \frac{T_1}{T_2}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\frac{T_1}{T_2} = \frac{300\text{ K}}{77.0\text{ K}} \approx 3.8961" /></div>
                <div><InlineMath math="\chi_2 = (2.40 \times 10^{-4}) \times 3.8961 = 9.35 \times 10^{-4}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) New Susceptibility: <InlineMath math="\chi_2 = 9.35 \times 10^{-4}" />
                <br />
                (b) Magnetisation Increase Ratio: <InlineMath math="M_2 / M_1 = 3.90" /> (nearly a 4-fold increase in magnetic response)
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Cooling dramatically curbs thermal random kicks (<InlineMath math="k_B T" />), enabling the applied field to lock a significantly greater fraction of permanent atomic dipoles into parallel alignment.
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 5.2 • Diamagnetic Repulsion in Non-Uniform Field Gradient
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A small solid cylinder of bismuth has volume <InlineMath math="V = 2.50\text{ cm}^3" /> and magnetic susceptibility <InlineMath math="\chi_m = -1.60 \times 10^{-4}" />. It is placed in a non-uniform magnetic field where the field magnitude at the position of the cylinder is <InlineMath math="B = 1.20\text{ T}" /> and the spatial field gradient is <InlineMath math="\frac{dB}{dz} = 8.00\text{ T/m}" />. Calculate the magnitude and direction of the translational magnetic force <InlineMath math="F_z" /> acting on the cylinder.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Volume: <InlineMath math="V = 2.50\text{ cm}^3 = 2.50 \times 10^{-6}\text{ m}^3" /></li>
                <li>Susceptibility: <InlineMath math="\chi_m = -1.60 \times 10^{-4}" /></li>
                <li>Field magnitude: <InlineMath math="B = 1.20\text{ T}" /></li>
                <li>Field gradient: <InlineMath math="\frac{dB}{dz} = 8.00\text{ T/m}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                The induced magnetic moment of a linear medium in field <InlineMath math="B" /> is <InlineMath math="m = M V = (\chi_m H) V = \frac{\chi_m B V}{\mu_0}" />. The translational force on a magnetic dipole in an inhomogeneous magnetic field is given by <InlineMath math="F_z = m \frac{dB}{dz} = \frac{\chi_m V}{\mu_0} B \frac{dB}{dz}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="F_z = \frac{\chi_m V}{\mu_0} B \frac{dB}{dz}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="\text{Numerator} = (-1.60 \times 10^{-4}) \times (2.50 \times 10^{-6}\text{ m}^3) \times (1.20\text{ T}) \times (8.00\text{ T/m})" /></div>
                <div><InlineMath math="\text{Numerator} = -4.00 \times 10^{-10} \times 9.60 = -3.84 \times 10^{-9}" /></div>
                <div><InlineMath math="\mu_0 = 4\pi \times 10^{-7} \approx 1.2566 \times 10^{-6}\text{ T}\cdot\text{m/A}" /></div>
                <div><InlineMath math="F_z = \frac{-3.84 \times 10^{-9}}{1.2566 \times 10^{-6}} = -3.056 \times 10^{-3}\text{ N} \approx -3.06\text{ mN}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Translational Magnetic Force: <InlineMath math="F_z = -3.06 \times 10^{-3}\text{ N} = -3.06\text{ mN}" />
                <br />
                Direction: Directed in the <strong className="text-rose-400">negative z-direction</strong> (repelled away from high-field regions).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                The negative sign confirms that diamagnets experience repulsion in field gradients. If the field strengthens in the <InlineMath math="+z" /> direction, the force pushes the bismuth sample toward <InlineMath math="-z" /> (toward the weaker field).
              </p>
            </div>
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 5.3 • Superconducting Lead Sphere: Meissner Screening Current
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Superconductivity
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                A solid lead sphere of radius <InlineMath math="R = 3.00\text{ cm}" /> is cooled below its critical temperature (<InlineMath math="T_c = 7.19\text{ K}" />) into its superconducting state and immersed in a uniform horizontal magnetic field <InlineMath math="\vec{B}_0 = 0.050\text{ T}" />.
                <br />
                (a) State the values of magnetic susceptibility <InlineMath math="\chi_m" /> and relative permeability <InlineMath math="\mu_r" /> of the sphere.
                <br />
                (b) Calculate the induced magnetic dipole moment <InlineMath math="m" /> of the sphere resulting from the Meissner screening currents.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Sphere radius: <InlineMath math="R = 3.00\text{ cm} = 0.0300\text{ m}" /></li>
                <li>Applied field: <InlineMath math="B_0 = 0.050\text{ T}" /></li>
                <li>State: Superconducting (<InlineMath math="T < T_c" />)</li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                Inside a superconductor, the Meissner effect enforces <InlineMath math="\vec{B}_{\text{int}} = 0" />, meaning <InlineMath math="\chi_m = -1" /> and <InlineMath math="\mu_r = 0" />. For a superconducting sphere in a uniform external field <InlineMath math="\vec{B}_0" />, demagnetization effects produce a uniform internal opposing field, resulting in an induced dipole moment of <InlineMath math="\vec{m} = -\frac{2\pi R^3 B_0}{\mu_0}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation & 5. Step 3 — Substitution:</strong>
              <div className="py-1">
                <BlockMath math="m = \frac{2\pi R^3 B_0}{\mu_0} = \frac{2\pi \times (0.0300\text{ m})^3 \times 0.050\text{ T}}{4\pi \times 10^{-7}\text{ T}\cdot\text{m/A}} = \frac{R^3 B_0}{2 \times 10^{-7}}" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="R^3 = (0.0300)^3 = 2.70 \times 10^{-5}\text{ m}^3" /></div>
                <div><InlineMath math="m = \frac{(2.70 \times 10^{-5}) \times 0.050}{2 \times 10^{-7}} = \frac{1.35 \times 10^{-6}}{2 \times 10^{-7}} = 6.75\text{ A}\cdot\text{m}^2" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Susceptibility & Permeability: <InlineMath math="\chi_m = -1.00" />, <InlineMath math="\mu_r = 0.00" />
                <br />
                (b) Induced Dipole Moment: <InlineMath math="m = 6.75\text{ A}\cdot\text{m}^2" /> (pointing antiparallel to <InlineMath math="\vec{B}_0" />)
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Persistent lossless supercurrents circulate on the outer skin of the lead sphere without dissipation, generating a magnetic dipole moment of <InlineMath math="6.75\text{ A}\cdot\text{m}^2" /> that completely cancels the external field inside the bulk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>08. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Applying Curie’s Law to Diamagnetic Substances
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Curie’s law (<InlineMath math="\chi_m \propto 1/T" />) applies <strong className="text-amber-300">ONLY to paramagnetic materials</strong>! Diamagnetism is fundamentally an orbital induction phenomenon that is <strong className="text-rose-400">virtually temperature independent</strong>. If a question asks how the susceptibility of bismuth or copper changes when temperature is tripled, the answer is: <strong className="text-white">it remains unchanged</strong>!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Believing a Freely Suspended Diamagnetic Rod Points North-South
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> When suspended in a strong magnetic field between pole pieces, a diamagnetic rod experiences repulsion at its ends and rotates to set itself <strong className="text-rose-400">perpendicular to the magnetic field lines</strong> (<InlineMath math="\theta = 90^\circ" />). A paramagnetic or ferromagnetic rod sets itself <strong className="text-emerald-400">parallel to the field lines</strong> (<InlineMath math="\theta = 0^\circ" />).
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Module Summary */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Module 05 Key Takeaway Summary</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Diamagnets: <InlineMath math="\chi_m < 0" />, <InlineMath math="\mu_r < 1" />, repelled by poles, temperature independent.</li>
          <li>Paramagnets: <InlineMath math="\chi_m > 0" /> (small), <InlineMath math="\mu_r > 1" />, attracted by poles, obeys Curie’s law <InlineMath math="\chi_m = C/T" />.</li>
          <li>Ferromagnets: <InlineMath math="\chi_m \gg 1" />, <InlineMath math="\mu_r \gg 1" />, spontaneous Weiss domains via exchange coupling.</li>
          <li>Superconductors: Ideal diamagnets (<InlineMath math="\chi_m = -1" />, <InlineMath math="\mu_r = 0" />, <InlineMath math="B = 0" /> via Meissner effect).</li>
          <li>Curie Temperature <InlineMath math="T_c" />: Transition temperature above which ferromagnets become paramagnetic.</li>
        </ul>
      </section>
    </article>
  );
};
