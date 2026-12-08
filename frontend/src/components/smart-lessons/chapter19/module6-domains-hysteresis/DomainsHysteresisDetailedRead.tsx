import React from 'react';
import { InlineMath, BlockMath, MixedMath } from '../MathView';
import { HysteresisLab } from './HysteresisLab';
import {
  Activity,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Flame,
  Info,
  Sliders,
  Cpu
} from 'lucide-react';

export const DomainsHysteresisDetailedRead: React.FC = () => {
  return (
    <article className="space-y-10 text-slate-200 leading-relaxed max-w-4xl mx-auto font-body">
      {/* Module Title Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-[#0A1026] to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 06 • Advanced Solid-State Magnetism
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Estimated Reading Time: 10 Minutes
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Magnetic Domains, Hysteresis and Applications
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Domain wall displacement, the B-H hysteresis loop, retentivity, coercivity, loop energy dissipation <InlineMath math="\oint H\,dB" />, the Curie-Weiss Law, and engineering selection criteria for transformer cores and permanent magnets.
        </p>
      </section>

      {/* Section 01: Physical Intuition & Domain Theory */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <span>01. Physical Intuition: Weiss Domains and Bloch Wall Dynamics</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Why isn't an unmagnetized iron nail a permanent magnet at room temperature, even though exchange interactions strongly align its atomic electron spins?
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The answer lies in energy minimization. To minimize its self-demagnetizing magnetostatic potential energy, a ferromagnetic crystal subdivides into billions of microscopic regions called <strong className="text-white">Weiss domains</strong>. Inside each domain, all atomic dipoles are spontaneously aligned in a single direction. However, neighboring domains point in different directions such that their vector magnetic moments cancel out macroscopically over the bulk specimen: <InlineMath math="\vec{M}_{\text{net}} = \sum \vec{M}_{\text{domain}} = \vec{0}" />.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2 text-xs sm:text-sm">
          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase block">
              1. Weak Applied Field: Domain Wall Displacement
            </span>
            <p className="text-slate-300 leading-relaxed">
              When a weak external field <InlineMath math="\vec{H}" /> is applied, domains whose magnetization directions happen to be favorably oriented grow in volume at the expense of unfavorably oriented neighbors. The boundary transition layers—known as <strong className="text-white">Bloch walls</strong>—shift smoothly. In weak fields, this wall motion is reversible.
            </p>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase block">
              2. Strong Applied Field: Domain Rotation & Saturation
            </span>
            <p className="text-slate-300 leading-relaxed">
              As the applied field intensifies, Bloch walls snap irreversibly past crystal defects and grain boundaries (producing microscopic Barkhausen noise). In strong fields, entire domain magnetization vectors rotate forcibly into alignment with <InlineMath math="\vec{H}" />, until the material reaches <strong className="text-white">magnetic saturation (<InlineMath math="B_s" />)</strong> as a single gigantic macro-domain.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02 & 03: The B-H Hysteresis Loop */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <span>02. The B-H Hysteresis Loop: Retentivity, Coercivity, and Cycle Dynamics</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The word <strong className="text-white">hysteresis</strong> derives from the Greek <em>hysterēsis</em>, meaning "lagging behind". When a ferromagnetic material is subjected to a cyclic magnetizing field <InlineMath math="H" />, the resulting magnetic flux density <InlineMath math="B" /> lags behind the driving field.
        </p>

        <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-4 text-xs sm:text-sm">
          <h3 className="font-bold text-amber-400 font-heading text-sm">
            Step-by-Step Analysis of the Closed Hysteresis Loop:
          </h3>

          <div className="space-y-3">
            <div className="border-l-2 border-slate-700 pl-3">
              <strong className="text-white block">1. Virgin Curve (<InlineMath math="O \to A" />):</strong>
              <p className="text-slate-400">
                Starting from completely demagnetized material (<InlineMath math="H = 0, B = 0" />), increasing <InlineMath math="H" /> drives domain growth until saturation point <InlineMath math="A" /> is reached (<InlineMath math="B = B_s" />), where all domains are fully aligned.
              </p>
            </div>

            <div className="border-l-2 border-emerald-500/50 pl-3">
              <strong className="text-emerald-400 block">2. Retentivity / Remanence (<InlineMath math="A \to C" />, at <InlineMath math="H = 0" />):</strong>
              <p className="text-slate-300">
                When the driving field <InlineMath math="H" /> is reduced back to zero, <InlineMath math="B" /> does NOT return to zero! A substantial residual magnetism remains locked in the material, designated <strong className="text-emerald-300">Retentivity or Remanence (<InlineMath math="B_r" />)</strong>.
              </p>
            </div>

            <div className="border-l-2 border-rose-500/50 pl-3">
              <strong className="text-rose-400 block">3. Coercivity / Coercive Force (<InlineMath math="C \to D" />, at <InlineMath math="B = 0" />):</strong>
              <p className="text-slate-300">
                To completely demagnetize the material and reduce the internal flux density back to zero (<InlineMath math="B = 0" />), a reverse magnetic field must be applied. The magnitude of this reverse field is defined as the <strong className="text-rose-300">Coercivity (<InlineMath math="H_c" />)</strong> of the material.
              </p>
            </div>

            <div className="border-l-2 border-slate-700 pl-3">
              <strong className="text-white block">4. Negative Saturation & Return Cycle (<InlineMath math="D \to E \to F \to A" />):</strong>
              <p className="text-slate-400">
                Increasing reverse <InlineMath math="H" /> saturates the sample negatively at point <InlineMath math="E" /> (<InlineMath math="-B_s" />). Reducing <InlineMath math="H" /> back to zero leaves negative remanence <InlineMath math="-B_r" /> at point <InlineMath math="F" />. Finally, reapplying positive <InlineMath math="H" /> overcomes coercivity <InlineMath math="+H_c" /> and completes the closed loop at <InlineMath math="A" />.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Hysteresis Energy Loss */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <span>03. Hysteresis Energy Loss: Work Done per Cycle</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          During each cycle of magnetization and demagnetization, domain walls repeatedly overcome internal microscopic pinning forces and frictional resistance. The mechanical work performed by the external power supply is irreversibly dissipated as <strong className="text-rose-400">thermal heat energy</strong> inside the magnetic core.
        </p>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3">
          <div className="text-center">
            <BlockMath math="\frac{W_{\text{loss}}}{V} = \oint H\,dB = \text{Area of the } B\text{-}H \text{ Hysteresis Loop}" />
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-center">
            The thermal energy dissipated per unit volume of material in completing one full cycle of magnetization is strictly equal to the area enclosed by its <InlineMath math="B" />-<InlineMath math="H" /> hysteresis loop.
          </p>

          <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 space-y-1.5 text-xs font-mono">
            <span className="text-amber-400 font-bold block">Thermal Power Dissipation in AC Machinery (Frequency <InlineMath math="f" />):</span>
            <div className="text-center py-1">
              <BlockMath math="P_{\text{loss}} = f \cdot V \cdot \left( \oint H\,dB \right) \quad (\text{Watts})" />
            </div>
            <p className="text-slate-400 text-[11px]">
              where <InlineMath math="f" /> is the AC frequency in Hertz, <InlineMath math="V" /> is the volume of the magnetic core in <InlineMath math="\text{m}^3" />, and <InlineMath math="\oint H\,dB" /> is the loop area in <InlineMath math="\text{J/m}^3" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 05: Soft vs Hard Materials */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Sliders className="w-5 h-5 text-amber-400" />
          <span>04. Engineering Comparison: Soft Magnetic vs Hard Magnetic Materials</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          {/* Soft Magnetic */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">Soft Magnetic Materials</span>
              <span className="text-[11px] text-slate-400 font-mono">e.g. Soft Iron, Silicon Steel</span>
            </div>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li><strong className="text-white">Low Coercivity:</strong> <InlineMath math="H_c < 100\text{ A/m}" /> (easily magnetized and demagnetized).</li>
              <li><strong className="text-white">High Initial Permeability:</strong> <InlineMath math="\mu_r \gg 1" />.</li>
              <li><strong className="text-white">Narrow B-H Loop:</strong> Minimal loop area <InlineMath math="\oint H\,dB" />.</li>
              <li><strong className="text-white">Low Hysteresis Heat Loss:</strong> Prevents thermal overheating in AC fields.</li>
              <li><strong className="text-emerald-400">Applications:</strong> Transformer cores, electric motor armatures, electromagnets, inductor cores.</li>
            </ul>
          </div>

          {/* Hard Magnetic */}
          <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase">Hard Magnetic Materials</span>
              <span className="text-[11px] text-slate-400 font-mono">e.g. Alnico, NdFeB, Cobalt Steel</span>
            </div>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li><strong className="text-white">Very High Coercivity:</strong> <InlineMath math="H_c > 10^4\text{ A/m}" /> (resists demagnetization).</li>
              <li><strong className="text-white">High Retentivity:</strong> Retains strong permanent magnetic field.</li>
              <li><strong className="text-white">Broad, Fat B-H Loop:</strong> Large loop area.</li>
              <li><strong className="text-white">High (BH)max Energy Product:</strong> Stores large magnetostatic energy.</li>
              <li><strong className="text-rose-400">Applications:</strong> Permanent magnets, loudspeaker drivers, computer hard drives, magnetic latches.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 06: Curie Temperature & Curie-Weiss Law */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <span>05. Curie Temperature & The Curie–Weiss Law (<InlineMath math="T > T_C" />)</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          As a ferromagnetic substance is heated, the thermal agitation of the lattice ions increases. At a critical characteristic temperature known as the <strong className="text-white">Curie Temperature (<InlineMath math="T_C" />)</strong>, thermal kinetic energy completely overwhelms the quantum mechanical exchange coupling.
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The domain architecture disintegrates completely; <strong className="text-amber-300">the ferromagnet transitions abruptly into an ordinary paramagnetic substance</strong>!
        </p>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs sm:text-sm">
          <span className="font-bold text-amber-400 font-mono uppercase block">
            The Curie–Weiss Law (for <InlineMath math="T > T_C" />):
          </span>
          <div className="text-center py-1">
            <BlockMath math="\chi_m = \frac{C}{T - T_C} \quad (\text{for } T > T_C)" />
          </div>
          <p className="text-slate-400 text-xs">
            where <InlineMath math="C" /> is the Curie–Weiss constant and <InlineMath math="T_C" /> is the Curie transition temperature in Kelvin.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-xs text-center">
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Iron (Fe):</span>
              <span className="text-white font-bold">1043 K (770°C)</span>
            </div>
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Cobalt (Co):</span>
              <span className="text-white font-bold">1388 K (1115°C)</span>
            </div>
            <div className="bg-slate-900 p-2 rounded border border-slate-800">
              <span className="text-slate-400 block text-[10px]">Nickel (Ni):</span>
              <span className="text-white font-bold">631 K (358°C)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 07: Magnetic Shielding */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          <span>06. Magnetic Shielding / Screening</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Unlike electrostatics where a closed hollow conductor provides absolute electrostatic shielding (<InlineMath math="\vec{E}_{\text{inside}} = \vec{0}" />), there are no free magnetic charges to produce an opposing induced charge distribution.
        </p>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          How then can delicate scientific instruments or atomic clocks be shielded from external magnetic fields? By surrounding the apparatus with a hollow enclosure made of <strong className="text-white">high magnetic permeability soft ferromagnetic material (such as Mu-metal or soft iron)</strong>.
        </p>
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 space-y-1">
          <span className="font-bold text-amber-400 block">Mechanism of Magnetic Shielding:</span>
          <p className="text-slate-400">
            Because the permeability of the soft iron shell is thousands of times greater than that of the air inside (<InlineMath math="\mu_{\text{iron}} \gg \mu_0" />), the magnetic field lines find it far easier to channel through the thick ferromagnetic walls rather than penetrating the hollow interior cavity. The cavity remains virtually field-free.
          </p>
        </div>
      </section>

      {/* Section 08: Interactive Lab */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <span>07. Interactive Physics Simulation: B-H Hysteresis Laboratory</span>
        </h2>
        <HysteresisLab />
      </section>

      {/* Section 09: Solved Instructional Examples */}
      <section className="space-y-6">
        <div className="border-b border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <span>08. Solved Instructional Teaching Examples (IISER IAT Standards)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Three complete, mathematically rigorous pedagogical demonstrations adhering to the mandatory 8-part analytical structure.
          </p>
        </div>

        {/* Example 6.1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 6.1 • Transformer Core Thermal Hysteresis Power Loss
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Core Engineering Level
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                The laminated iron core of a commercial power transformer has a total mass of <InlineMath math="M = 40.0\text{ kg}" /> and density <InlineMath math="\rho = 7.80 \times 10^3\text{ kg/m}^3" />. The transformer operates on an alternating current supply of frequency <InlineMath math="f = 50.0\text{ Hz}" />. If the area of the B-H hysteresis loop for this core material is <InlineMath math="\text{Area} = 300\text{ J/m}^3" /> per cycle, determine:
                <br />
                (a) The volume <InlineMath math="V" /> of the transformer core.
                <br />
                (b) The hysteresis thermal power dissipation <InlineMath math="P_{\text{loss}}" /> in Watts.
                <br />
                (c) The total heat energy generated in the core during <InlineMath math="1.00\text{ hour}" /> of continuous operation.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities (SI Units):</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Core mass: <InlineMath math="M = 40.0\text{ kg}" /></li>
                <li>Core density: <InlineMath math="\rho = 7.80 \times 10^3\text{ kg/m}^3" /></li>
                <li>Operating frequency: <InlineMath math="f = 50.0\text{ Hz} = 50.0\text{ cycles/s}" /></li>
                <li>Hysteresis loop energy density: <InlineMath math="W_v = \oint H\,dB = 300\text{ J/m}^3" /></li>
                <li>Time interval: <InlineMath math="t = 1.00\text{ hr} = 3600\text{ s}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                Core volume is given by <InlineMath math="V = M / \rho" />. Thermal energy lost per cycle is <InlineMath math="W_{\text{cycle}} = W_v \cdot V" />. Hysteresis power loss is <InlineMath math="P_{\text{loss}} = f \cdot W_{\text{cycle}} = f \cdot V \cdot W_v" />. Total thermal energy dissipated over time <InlineMath math="t" /> is <InlineMath math="Q = P_{\text{loss}} \cdot t" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="V = \frac{M}{\rho}, \quad P_{\text{loss}} = f \cdot V \cdot W_v, \quad Q = P_{\text{loss}} \cdot t" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution with Explicit Units:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="V = \frac{40.0\text{ kg}}{7.80 \times 10^3\text{ kg/m}^3} = 5.128 \times 10^{-3}\text{ m}^3" /></div>
                <div><InlineMath math="P_{\text{loss}} = (50.0\text{ s}^{-1}) \times (5.128 \times 10^{-3}\text{ m}^3) \times (300\text{ J/m}^3)" /></div>
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="P_{\text{loss}} = 50.0 \times 1.5385 = 76.92\text{ W}" /></div>
                <div><InlineMath math="Q = (76.92\text{ W}) \times (3600\text{ s}) = 2.769 \times 10^5\text{ J} \approx 277\text{ kJ}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                (a) Core Volume: <InlineMath math="V = 5.13 \times 10^{-3}\text{ m}^3 = 5.13\text{ liters}" />
                <br />
                (b) Continuous Power Dissipation: <InlineMath math="P_{\text{loss}} = 76.9\text{ W}" />
                <br />
                (c) Heat Dissipated in 1 Hour: <InlineMath math="Q = 2.77 \times 10^5\text{ J} = 277\text{ kJ} \approx 0.077\text{ kWh}" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Nearly <InlineMath math="77\text{ Watts}" /> of electrical power is continuously transformed into heat purely due to the area of the B-H loop. If carbon steel (<InlineMath math="W_v \sim 2000\text{ J/m}^3" />) had been used instead of silicon steel, the power loss would have been <InlineMath math="513\text{ W}" />, destroying the transformer via catastrophic overheating.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 6.2 • Curie–Weiss Law Calculation for Nickel
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
              IISER IAT Benchmark
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                The ferromagnetic Curie temperature of nickel is <InlineMath math="T_C = 358^\circ\text{C}" /> (<InlineMath math="631\text{ K}" />). Above this temperature, nickel becomes paramagnetic and obeys the Curie–Weiss Law. At a temperature of <InlineMath math="T_1 = 400^\circ\text{C}" /> (<InlineMath math="673\text{ K}" />), its magnetic susceptibility is measured to be <InlineMath math="\chi_1 = 4.00 \times 10^{-2}" />. Find its magnetic susceptibility at a higher temperature of <InlineMath math="T_2 = 500^\circ\text{C}" /> (<InlineMath math="773\text{ K}" />).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Quantities:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Curie temperature: <InlineMath math="T_C = 358 + 273.15 = 631.15\text{ K}" /></li>
                <li>Initial temperature: <InlineMath math="T_1 = 400 + 273.15 = 673.15\text{ K}" /></li>
                <li>Initial susceptibility: <InlineMath math="\chi_1 = 4.00 \times 10^{-2}" /></li>
                <li>Target temperature: <InlineMath math="T_2 = 500 + 273.15 = 773.15\text{ K}" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 — Identify Governing Principles:</strong>
              <p className="text-slate-300">
                For a ferromagnet in its paramagnetic phase (<InlineMath math="T > T_C" />), the Curie–Weiss law states <InlineMath math="\chi_m = \frac{C}{T - T_C}" />. Therefore, <InlineMath math="\frac{\chi_2}{\chi_1} = \frac{T_1 - T_C}{T_2 - T_C}" />.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">4. Step 2 — Mathematical Formulation:</strong>
              <div className="py-1">
                <BlockMath math="\chi_2 = \chi_1 \left( \frac{T_1 - T_C}{T_2 - T_C} \right)" />
              </div>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 — Substitution & 6. Step 4 — Arithmetic Evaluation:</strong>
              <div className="space-y-1 font-mono text-xs text-slate-300">
                <div><InlineMath math="T_1 - T_C = 673.15 - 631.15 = 42.0\text{ K}" /></div>
                <div><InlineMath math="T_2 - T_C = 773.15 - 631.15 = 142.0\text{ K}" /></div>
                <div><InlineMath math="\chi_2 = (4.00 \times 10^{-2}) \times \left( \frac{42.0}{142.0} \right) = 0.0400 \times 0.29577 = 1.183 \times 10^{-2}" /></div>
              </div>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Susceptibility at <InlineMath math="500^\circ\text{C}" />: <InlineMath math="\chi_2 = 1.18 \times 10^{-2} = 0.0118" />
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Notice that susceptibility decreases by more than <InlineMath math="70\%" /> as temperature climbs from <InlineMath math="400^\circ\text{C}" /> to <InlineMath math="500^\circ\text{C}" />. As the temperature moves further above <InlineMath math="T_C" />, the memory of exchange coupling fades, and the material asymptotically approaches simple paramagnetic behavior.
              </p>
            </div>
          </div>
        </div>

        {/* Example 6.3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">
              Teaching Example 6.3 • Material Selection: Soft Iron vs Alnico
            </span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              Advanced Design Analysis
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <strong className="text-white block mb-1">1. Physical Situation:</strong>
              <p className="text-slate-300">
                An instrument designer must select materials for two separate devices:
                <br />
                Device 1: An electromagnet for a scrap metal crane that must lift heavy steel beams when current is turned on, but release them instantly when the switch is opened.
                <br />
                Device 2: A permanent magnet needle for a compass that must withstand stray demagnetizing environmental fields and mechanical shocks for decades.
                <br />
                State which material (Soft Iron or Alnico/Hard Steel) should be selected for each application, justifying your choices with precise reference to Retentivity (<InlineMath math="B_r" />), Coercivity (<InlineMath math="H_c" />), and Permeability (<InlineMath math="\mu_r" />).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">2. Given Properties:</strong>
              <ul className="list-disc list-inside text-slate-400 space-y-0.5 font-mono text-xs">
                <li>Soft Iron: <InlineMath math="B_r \approx 1.2\text{ T}, \quad H_c \approx 80\text{ A/m}, \quad \mu_r \approx 3500" /></li>
                <li>Alnico: <InlineMath math="B_r \approx 0.9\text{ T}, \quad H_c \approx 45,000\text{ A/m}, \quad \mu_r \approx 10" /></li>
              </ul>
            </div>

            <div>
              <strong className="text-white block mb-1">3. Step 1 & 4. Step 2 — Analysis for Device 1 (Electromagnet):</strong>
              <p className="text-slate-300">
                For the electromagnet, two properties are paramount:
                <br />
                (1) <strong className="text-emerald-400">High Permeability (<InlineMath math="\mu_r" />)</strong>: To produce an enormous magnetic flux density with minimal current.
                <br />
                (2) <strong className="text-rose-400">Low Coercivity (<InlineMath math="H_c" />)</strong>: When current is interrupted (<InlineMath math="H = 0" />), the residual field must drop rapidly to zero so the scrap metal falls immediately without sticking.
                <br />
                <strong className="text-white">Decision:</strong> <span className="text-emerald-400 font-bold">Soft Iron</span>.
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">5. Step 3 & 6. Step 4 — Analysis for Device 2 (Permanent Magnet):</strong>
              <p className="text-slate-300">
                For a permanent magnet, the overriding requirement is permanence:
                <br />
                (1) <strong className="text-emerald-400">High Retentivity (<InlineMath math="B_r" />)</strong>: To deliver a strong persistent magnetic field.
                <br />
                (2) <strong className="text-rose-400">Very High Coercivity (<InlineMath math="H_c" />)</strong>: The magnet must resist demagnetization from stray external fields, temperature variations, and mechanical impacts.
                <br />
                <strong className="text-white">Decision:</strong> <span className="text-amber-400 font-bold">Alnico / Hard Steel</span>.
              </p>
            </div>

            {/* Final Result Card */}
            <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-3.5 space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 font-mono block">
                7. Final Result:
              </span>
              <p className="text-emerald-200 font-semibold">
                Device 1 (Electromagnet): <strong className="text-white">Soft Iron</strong> (selected for high <InlineMath math="\mu_r" /> and low <InlineMath math="H_c" />).
                <br />
                Device 2 (Permanent Magnet): <strong className="text-white">Alnico / Hard Steel</strong> (selected for high <InlineMath math="B_r" /> and enormous <InlineMath math="H_c" />).
              </p>
            </div>

            <div>
              <strong className="text-white block mb-1">8. Physical Interpretation:</strong>
              <p className="text-slate-400">
                Soft iron has higher retentivity than steel, but its coercivity is tiny; a slight bump or reverse field wipes out its magnetism. Steel and Alnico have slightly lower retentivity but hold their magnetization tenaciously due to massive coercivity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Misconceptions */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white font-heading flex items-center gap-2.5 border-b border-slate-800 pb-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <span>09. Common Student Misconceptions & Examination Traps</span>
        </h2>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 1: Believing Steel is Chosen for Permanent Magnets Because It Has Higher Retentivity Than Soft Iron
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Soft iron actually has <strong className="text-white">HIGHER retentivity</strong> than steel (<InlineMath math="B_{r,\text{iron}} > B_{r,\text{steel}}" />)! Steel is chosen for permanent magnets solely because it possesses a <strong className="text-rose-400">far higher COERCIVITY (<InlineMath math="H_c" />)</strong>, meaning it cannot easily be demagnetized by thermal agitation, mechanical shocks, or stray environmental fields.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-1.5 text-xs sm:text-sm">
            <span className="font-bold text-rose-400 font-mono uppercase block">
              Trap 2: Confusing Curie’s Law with the Curie–Weiss Law
            </span>
            <p className="text-slate-300">
              <strong className="text-white">Correction:</strong> Curie’s law (<InlineMath math="\chi_m = C/T" />) applies to <strong className="text-cyan-400">pure paramagnets</strong> across all temperatures. The Curie–Weiss law (<InlineMath math="\chi_m = \frac{C}{T - T_C}" />) applies to <strong className="text-amber-400">ferromagnetic substances</strong> only when heated <strong className="text-white">ABOVE their Curie temperature (<InlineMath math="T > T_C" />)</strong>, where exchange interactions are disrupted but residual short-range correlations still persist.
            </p>
          </div>
        </div>
      </section>

      {/* Section 11: Chapter Synthesis */}
      <section className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-3 text-xs sm:text-sm">
        <h3 className="font-bold text-white font-heading text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Chapter 19 Master Synthesis & Key Formulas</span>
        </h3>
        <ul className="list-disc list-inside text-slate-300 space-y-1">
          <li>Magnetic dipole moment: <InlineMath math="\vec{m} = NIA\hat{n} = p(2\vec{\ell})" />.</li>
          <li>Axial far-field: <InlineMath math="B_{\text{axial}} = \frac{\mu_0}{4\pi}\frac{2m}{r^3}" />; Equatorial far-field: <InlineMath math="B_{\text{eq}} = \frac{\mu_0}{4\pi}\frac{m}{r^3}" /> (ratio is 2:1).</li>
          <li>Torque & potential energy: <InlineMath math="\vec{\tau} = \vec{m} \times \vec{B}" /> and <InlineMath math="U = -\vec{m}\cdot\vec{B} = -mB\cos\theta" />.</li>
          <li>Vibration magnetometer: <InlineMath math="T = 2\pi\sqrt{\frac{I_{\text{rot}}}{m B_H}}" />.</li>
          <li>Gauss’s law for magnetism: <InlineMath math="\oint \vec{B} \cdot d\vec{A} = 0" /> and <InlineMath math="\nabla \cdot \vec{B} = 0" /> (No monopoles).</li>
          <li>Constitutive vector relation: <InlineMath math="\vec{B} = \mu_0(\vec{H} + \vec{M}) = \mu_0 \mu_r \vec{H}" />.</li>
          <li>Susceptibility: <InlineMath math="\chi_m = M / H" /> and <InlineMath math="\mu_r = 1 + \chi_m" />.</li>
          <li>Hysteresis thermal loss density per cycle: <InlineMath math="W_{\text{loss}} / V = \oint H\,dB" />.</li>
          <li>Curie-Weiss Law (<InlineMath math="T > T_C" />): <InlineMath math="\chi_m = \frac{C}{T - T_C}" />.</li>
        </ul>
      </section>
    </article>
  );
};
