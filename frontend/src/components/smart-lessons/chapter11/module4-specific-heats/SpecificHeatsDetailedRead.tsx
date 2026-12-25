import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ShieldCheck,
  Compass
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { GasSpecificHeatLab } from './GasSpecificHeatLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SpecificHeatsDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const renderMath = (latex: string, isBlock = true) => {
    try {
      return katex.renderToString(latex, {
        displayMode: isBlock,
        throwOnError: false,
        output: 'html'
      });
    } catch {
      return `<code class="font-mono text-amber-300">{"${latex}"}</code>`;
    }
  };

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL MOTIVATION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Motivation: Heat Capacities in Gases
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Does a Gas Have Infinitely Many Heat Capacities?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          For solids and liquids, heating causes virtually negligible volume expansion, so their heat capacity is treated as an essentially unique material constant. But a gas is profoundly compressible: when heated, it can expand freely, be rigidly confined, or even be compressed simultaneously!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Depending on how the gas is constrained, the heat required per degree of temperature rise (<span className="font-mono text-amber-300" dangerouslySetInnerHTML={{ __html: renderMath('C = \\frac{\\delta Q}{n dT}', false) }} />) can take <strong>any value from -∞ to +∞</strong>! If heat is added while the gas expands so violently that it does more work than the heat absorbed, its temperature actually drops, resulting in a <em>negative heat capacity</em>!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">1. Isochoric Heat Capacity (C_v)</span>
            <p className="text-white/70">Rigid container (<span className="font-mono text-cyan-300">dV = 0</span>). All heat goes into internal energy: <span className="font-mono text-cyan-300">C_v = (1/n)(∂U/∂T)_V</span>.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">2. Isobaric Heat Capacity (C_p)</span>
            <p className="text-white/70">Movable piston (<span className="font-mono text-amber-300">P = const</span>). Heat must raise <span className="font-mono text-amber-300">ΔU</span> AND do expansion work (<span className="font-mono text-amber-300">PΔV</span>).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="font-mono font-bold text-purple-400">3. Adiabatic Process (C = 0)</span>
            <p className="text-white/70">No heat exchange (<span className="font-mono text-purple-300">δQ = 0</span>) while temperature changes: <span className="font-mono text-purple-300">C = 0 / dT = 0</span>.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: DERIVATION OF MAYER'S RELATION ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Derivation: Mayer&apos;s Relation C_p - C_v = R
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          First-Law Mathematical Proof of Mayer&apos;s Equation
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Why is <span className="font-mono text-amber-300">C_p</span> strictly greater than <span className="font-mono text-cyan-300">C_v</span>? Let us heat one mole of an ideal gas through temperature change <span className="font-mono text-amber-300">dT</span> under two distinct constraints:
        </p>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Step-by-Step Derivation
          </span>
          <p className="text-white/80">
            <strong>Case 1: Constant Volume (dV = 0):</strong>
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\delta Q_v = dU + \\delta W = dU + 0 = n C_v \\, dT') }} />

          <p className="text-white/80">
            <strong>Case 2: Constant Pressure (P = constant):</strong>
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('\\delta Q_p = dU + \\delta W = dU + P \\, dV') }} />

          <p className="text-white/80">
            From the ideal gas equation of state <span className="font-mono text-amber-300">P V = n R T</span>, differentiating at constant pressure yields:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('P \\, dV = n R \\, dT') }} />

          <p className="text-white/80">
            Substitute <span className="font-mono text-amber-300">dU = n C_v dT</span> and <span className="font-mono text-amber-300">P dV = n R dT</span> into the expression for <span className="font-mono text-amber-300">δQ_p</span>:
          </p>
          <div dangerouslySetInnerHTML={{ __html: renderMath('n C_p \\, dT = n C_v \\, dT + n R \\, dT') }} />

          <div
            className="py-1 text-center font-mono text-emerald-300 font-bold text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\mathbf{C_p - C_v = R} \\quad \\text{and for mass-specific heats: } \\mathbf{c_p - c_v = \\frac{R}{M} = r}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 03: DEGREES OF FREEDOM & EQUIPARTITION ──────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Equipartition Theorem &amp; Molecular Degrees of Freedom
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Lattice &amp; Molecular Partitioning: γ = 1 + 2/f
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The classical <strong>Equipartition Theorem</strong> of Maxwell and Boltzmann states that in thermal equilibrium, every independent quadratic coordinate in the Hamiltonian contributes an average energy of <span className="font-mono text-amber-300"><InlineMath math="\frac{1}{2} k_B T" /></span> per molecule, or <span className="font-mono text-amber-300"><InlineMath math="\frac{1}{2} R T" /></span> per mole.
        </p>

        {/* Master Degrees of Freedom Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-white/5 text-amber-400 border-b border-white/10">
              <tr>
                <th className="p-3">Gas Molecular Structure</th>
                <th className="p-3">Active Degrees of Freedom (f)</th>
                <th className="p-3">C_v</th>
                <th className="p-3">C_p</th>
                <th className="p-3">γ = C_p / C_v</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-sans font-bold text-white">Monatomic (He, Ne, Ar)</td>
                <td className="p-3">3 translational</td>
                <td className="p-3 text-cyan-300">(3/2)R ≈ 12.47 J/(mol·K)</td>
                <td className="p-3 text-amber-300">(5/2)R ≈ 20.79 J/(mol·K)</td>
                <td className="p-3 text-emerald-400 font-bold">5/3 ≈ 1.667</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-bold text-white">Rigid Diatomic (N₂, O₂, H₂ at 300K)</td>
                <td className="p-3">3 trans + 2 rot = 5</td>
                <td className="p-3 text-cyan-300">(5/2)R ≈ 20.79 J/(mol·K)</td>
                <td className="p-3 text-amber-300">(7/2)R ≈ 29.10 J/(mol·K)</td>
                <td className="p-3 text-emerald-400 font-bold">7/5 = 1.400</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-bold text-white">Vibrating Diatomic (High T &gt; 1000K)</td>
                <td className="p-3">3 trans + 2 rot + 2 vib = 7</td>
                <td className="p-3 text-cyan-300">(7/2)R ≈ 29.10 J/(mol·K)</td>
                <td className="p-3 text-amber-300">(9/2)R ≈ 37.41 J/(mol·K)</td>
                <td className="p-3 text-emerald-400 font-bold">9/7 ≈ 1.286</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-bold text-white">Polyatomic Non-linear (H₂O, CH₄)</td>
                <td className="p-3">3 trans + 3 rot = 6</td>
                <td className="p-3 text-cyan-300">3 R ≈ 24.94 J/(mol·K)</td>
                <td className="p-3 text-amber-300">4 R ≈ 33.26 J/(mol·K)</td>
                <td className="p-3 text-emerald-400 font-bold">4/3 ≈ 1.333</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── SECTION 04: GAS MIXTURES ─────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Non-Reacting Ideal Gas Mixtures
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How to Calculate Effective Heat Capacities of Gas Mixtures
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When <span className="font-mono text-amber-300">n_1</span> moles of gas 1 (<span className="font-mono text-cyan-300"><InlineMath math="C_{v1}, C_{p1}" /></span>) are mixed with <span className="font-mono text-amber-300">n_2</span> moles of gas 2 (<span className="font-mono text-cyan-300"><InlineMath math="C_{v2}, C_{p2}" /></span>), total internal energy is strictly additive: <span className="font-mono text-amber-300"><InlineMath math="U_{\text{mix}} = U_1 + U_2" /></span>.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-cyan-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono block">
            Mixture Averaging Formulas
          </span>
          <div
            className="overflow-x-auto py-2 text-cyan-300 text-lg font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('C_{v, \\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad C_{p, \\text{mix}} = \\frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 + n_2}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-amber-300 font-mono text-sm font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\gamma_{\\text{mix}} = \\frac{C_{p, \\text{mix}}}{C_{v, \\text{mix}}} = \\frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 C_{v1} + n_2 C_{v2}}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LAB ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Dual-Chamber C_p vs C_v Comparative Lab
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Compare identical amounts of gas heated under constant volume vs constant pressure. Observe how work done in Chamber B accounts for Mayer&apos;s difference.
        </p>

        <GasSpecificHeatLab />
      </section>

      {/* ── SECTION 06: WORKED EXAMPLES ──────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Fully Solved IISER IAT-Level Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Effective γ of a Binary Gas Mixture
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Mixture Calculation
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A container encloses 2.0 moles of helium (<span className="font-mono text-amber-300">γ_1 = 5/3</span>) and 3.0 moles of oxygen (<span className="font-mono text-amber-300">γ_2 = 7/5</span>) in non-reacting thermal equilibrium. Find: (a) the effective molar heat capacity at constant volume <span className="font-mono text-cyan-300"><InlineMath math="C_{v, \text{mix}}" /></span>, and (b) the effective adiabatic index <span className="font-mono text-amber-300"><InlineMath math="\gamma_{\text{mix}}" /></span>.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Identify individual heat capacities</span>
            <p>For helium (monatomic): C_v1 = 1.5 R, C_p1 = 2.5 R.</p>
            <p>For oxygen (rigid diatomic): C_v2 = 2.5 R, C_p2 = 3.5 R.</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate C_v(mix)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{v, \\text{mix}} = \\frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2} = \\frac{2.0(1.5 R) + 3.0(2.5 R)}{2.0 + 3.0} = \\frac{3.0 R + 7.5 R}{5.0} = \\frac{10.5 R}{5.0} = \\mathbf{2.10 R}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{v, \\text{mix}} = 2.10 \\times 8.314\\text{ J/(mol·K)} = \\mathbf{17.46\\text{ J/(mol·K)}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate C_p(mix) and gamma(mix)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{p, \\text{mix}} = C_{v, \\text{mix}} + R = 2.10 R + R = \\mathbf{3.10 R} = 25.77\\text{ J/(mol·K)}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\gamma_{\\text{mix}} = \\frac{C_{p, \\text{mix}}}{C_{v, \\text{mix}}} = \\frac{3.10 R}{2.10 R} = \\frac{31}{21} = \\mathbf{1.476}') }} />
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Isobaric vs Isochoric Heating Time
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Energy Ratio
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A constant thermal power source supplying 500 W heats 1.0 mole of ideal nitrogen gas (<span className="font-mono text-amber-300">γ = 1.40</span>) through 40.0°C. Compare the time required to achieve this temperature rise when the gas is heated: (a) at constant volume, and (b) at constant pressure.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate heat required at constant volume</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_v = n C_v \\Delta T = (1.0\\text{ mol})(2.5 \\times 8.314\\text{ J/(mol·K)})(40.0\\text{ K}) = (20.785)(40.0) = \\mathbf{831.4\\text{ J}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('t_v = \\frac{Q_v}{P_{\\text{power}}} = \\frac{831.4\\text{ J}}{500\\text{ W}} = \\mathbf{1.663\\text{ s}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate heat required at constant pressure</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_p = n C_p \\Delta T = n (\\gamma C_v) \\Delta T = \\gamma Q_v = 1.40 \\times 831.4\\text{ J} = \\mathbf{1164.0\\text{ J}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('t_p = \\frac{Q_p}{P_{\\text{power}}} = \\frac{1164.0\\text{ J}}{500\\text{ W}} = \\mathbf{2.328\\text{ s}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Compare heating time ratio</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{t_p}{t_v} = \\frac{Q_p}{Q_v} = \\gamma = \\mathbf{1.40}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 07: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Common Misconceptions &amp; Exam Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Common Mistakes in Specific Heats
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Directly Averaging γ Values of Mixtures</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Never calculate mixture γ as <span className="font-mono text-amber-300">(γ_1 + γ_2)/2</span>! Because γ is a ratio (<span className="font-mono text-amber-300">C_p/C_v</span>), you must compute the mole-weighted average of <span className="font-mono text-cyan-300">C_p</span> and <span className="font-mono text-cyan-300">C_v</span> separately, and then divide: <span className="font-mono text-emerald-300"><InlineMath math="\gamma_{\text{mix}} = \frac{C_{p, \text{mix}}}{C_{v, \text{mix}}}" /></span>.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Molar C with Mass-Specific c</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Molar heat capacity <span className="font-mono text-amber-300">C</span> has units <span className="font-mono">J/(mol·K)</span>, while mass-specific heat capacity <span className="font-mono text-amber-300">c</span> has units <span className="font-mono">J/(kg·K)</span>. In Mayer&apos;s equation: <span className="font-mono text-amber-300">C_p - C_v = R</span>, but for mass-specific heats: <span className="font-mono text-cyan-300">c_p - c_v = R/M</span>!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: SUMMARY & ACTIVE RECALL ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • Module Summary &amp; Active Recall
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Key Takeaways &amp; Self-Check Knowledge Probe
        </h2>

        <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2 font-mono text-xs">
          <span className="text-amber-400 font-bold block font-heading">Core Mathematical Summary:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/80">
            <div>• Mayer Relation: <span className="text-amber-300">C_p - C_v = R</span></div>
            <div>• Adiabatic Index: <span className="text-cyan-300">γ = 1 + 2/f</span></div>
            <div>• Monatomic: <span className="text-amber-300">C_v = 1.5 R, γ = 1.67</span></div>
            <div>• Diatomic (300K): <span className="text-emerald-300">C_v = 2.5 R, γ = 1.40</span></div>
          </div>
        </div>

        {/* Bottom Completion Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Module 04 Complete?</h5>
              <p className="text-xs text-white/50">Mark this module completed to update your progress</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleComplete}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'
                  : 'bg-amber-500 text-black hover:bg-amber-400 shadow-lg shadow-amber-500/20'
              }`}
            >
              {isCompleted ? 'Module Completed' : 'Mark Module Complete'}
            </button>
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
