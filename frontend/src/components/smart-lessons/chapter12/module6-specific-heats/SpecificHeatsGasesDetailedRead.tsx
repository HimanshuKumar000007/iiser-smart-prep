import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Flame,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { CpCvHeatingLab } from './CpCvHeatingLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function SpecificHeatsGasesDetailedRead({
  isCompleted,
  onToggleComplete,
  onNextConcept,
  onPrevConcept,
  hasNextConcept,
  hasPrevConcept
}: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const FAQS = [
    {
      q: 'Why is C_p always strictly greater than C_v for any gas?',
      a: 'When a gas is heated at constant volume (C_v), all absorbed heat goes entirely into increasing internal energy (Q = ΔU). But when heated at constant pressure (C_p), the gas must expand against external atmospheric resistance to keep pressure constant. The gas does work W = P ΔV on the surroundings. By the First Law, Q = ΔU + W; therefore, extra energy must be supplied to pay for this expansion work: C_p - C_v = R!'
    },
    {
      q: 'Why can the adiabatic index γ of an ideal gas mixture never exceed 5/3 (1.67) or fall below 1?',
      a: 'The highest possible γ is for a monatomic gas (f = 3), where γ = (3+2)/3 = 5/3 ≈ 1.667. As molecular complexity increases (more rotational and vibrational modes), f increases, and γ = 1 + 2/f approaches 1 from above. For any real or mixed gas, γ is bounded strictly between 1 < γ ≤ 1.667.'
    },
    {
      q: 'Why is γ_mix NOT equal to the weighted average of individual γ values?',
      a: 'Because γ is a non-linear quotient: γ = C_p / C_v. You cannot average fractions by averaging their ratios! You must compute total enthalpy change (weighted C_p) and total internal energy change (weighted C_v) independently, and only then divide: γ_mix = (n1 C_p1 + n2 C_p2) / (n1 C_v1 + n2 C_v2).'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: The Cost of Expansion Work
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Does an Open Pot Take Longer to Heat Than a Pressure Cooker?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In a sealed, rigid pressure cooker, the volume of steam is clamped shut (<InlineMath math="V = \text{const}" />). The expanding steam cannot push against anything, so it performs zero mechanical work (<InlineMath math="W = 0" />). Every calorie of flame energy goes 100% into raising molecular kinetic energy, causing the temperature to surge rapidly.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In an open vessel, however, heating occurs at constant atmospheric pressure (<InlineMath math="P = \text{const}" />). As the gas warms, it expands, pushing back the immense column of air overhead. The gas is forced to perform expansion work on the atmosphere. Consequently, a chef must pump in extra heat—specifically, <InlineMath math="R = 8.314\text{ J}" /> per mole per Kelvin—just to pay the energy tax of pushing the sky away!
        </p>
      </section>

      {/* ── SECTION 02: FUNDAMENTAL DEFINITIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental Definitions: Molar Heat Capacities
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Defining C_v, C_p, and the Adiabatic Index γ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 block font-mono text-sm">1. Constant-Volume Molar Heat (C_v)</span>
            <p className="text-white/70">Heat required to raise 1 mole of gas by 1 K at constant volume:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="C_v = \left(\frac{\partial U}{\partial T}\right)_V = \frac{f}{2} R" />
            </div>
            <p className="text-white/60">Strictly measures internal energy storage capacity.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-400 block font-mono text-sm">2. Constant-Pressure Molar Heat (C_p)</span>
            <p className="text-white/70">Heat required to raise 1 mole of gas by 1 K while expanding at constant pressure:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="C_p = C_v + R = \frac{f + 2}{2} R" />
            </div>
            <p className="text-white/60">Enthalpy derivative: <InlineMath math="C_p = (\partial H / \partial T)_P" />.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-2">
            <span className="font-bold text-emerald-400 block font-mono text-sm">3. Adiabatic Index (γ)</span>
            <p className="text-white/70">Ratio of molar specific heats, dictating sound speed and adiabatic curves <InlineMath math="P V^\gamma = \text{const}" />:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="\gamma = \frac{C_p}{C_v} = 1 + \frac{2}{f} = \frac{f + 2}{f}" />
            </div>
            <p className="text-white/60">Monatomic: 1.67; Diatomic: 1.40; Polyatomic: 1.33.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MAYER'S RELATION DERIVATION ──────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Step-by-Step Derivation of Mayer's Relation
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Proving C_p - C_v = R from the First Law
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm text-white/80">
          <p className="leading-relaxed">
            Consider <InlineMath math="n" /> moles of an ideal gas heated by <InlineMath math="dT" />:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
            <p>1. By the First Law of Thermodynamics:</p>
            <div className="text-center py-1 font-mono text-cyan-300">
              <InlineMath math="dQ = dU + dW = dU + P \, dV" />
            </div>
            <p>2. For an ideal gas, Joule's law proves internal energy depends solely on temperature: <InlineMath math="dU = n C_v dT" />. At constant pressure, heat supplied is <InlineMath math="dQ = n C_p dT" />:</p>
            <div className="text-center py-1 font-mono text-cyan-300">
              <InlineMath math="n C_p dT = n C_v dT + P \, dV" />
            </div>
            <p>3. Differentiating the ideal gas equation of state <InlineMath math="P V = n R T" /> at constant pressure:</p>
            <div className="text-center py-1 font-mono text-amber-300">
              <InlineMath math="P \, dV = n R dT" />
            </div>
            <p>4. Substituting <InlineMath math="P \, dV = n R dT" /> into the energy balance:</p>
            <div className="text-center py-1 font-mono text-emerald-300 text-sm font-bold">
              <InlineMath math="n C_p dT = n C_v dT + n R dT \implies C_p - C_v = R" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: GAS MIXTURES ─────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Gas Mixtures & The Dulong-Petit Law
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Exact Mixing Formulas & Solid Lattice Heat
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Non-Reacting Ideal Gas Mixtures</span>
            <p className="text-white/80 leading-relaxed">
              For a mixture of <InlineMath math="n_1" /> moles of gas 1 and <InlineMath math="n_2" /> moles of gas 2, total internal energy is additive: <InlineMath math="U_{\text{mix}} = U_1 + U_2" />. Differentiating with respect to temperature gives:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="C_{v,\text{mix}} = \frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \quad C_{p,\text{mix}} = C_{v,\text{mix}} + R" />
            </div>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="\gamma_{\text{mix}} = \frac{C_{p,\text{mix}}}{C_{v,\text{mix}}} = \frac{n_1 C_{p1} + n_2 C_{p2}}{n_1 C_{v1} + n_2 C_{v2}}" />
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Dulong-Petit Law for Solids (1819)</span>
            <p className="text-white/80 leading-relaxed">
              In a solid crystal lattice, each atom oscillates around a fixed 3D site like 3 independent harmonic oscillators. Each oscillator possesses 2 quadratic terms (kinetic + potential), yielding 6 degrees of freedom:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="C_{\text{solid}} = 6 \times \left(\frac{1}{2} R\right) = 3 R \approx 24.94\text{ J/(mol}\cdot\text{K)}" />
            </div>
            <p className="text-white/60">Independent of atomic mass for copper, gold, aluminum at high temperatures!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE SIMULATION ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Physics Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          C_p vs C_v Dual-Chamber Heating Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Supply identical quantities of heat energy to a rigid constant-volume vessel and a constant-pressure movable piston. Compare temperature rise and expansion work:
        </p>

        <CpCvHeatingLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & Atmospheric Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          From Mountain Altitudes to Rocket De Laval Nozzles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Dry Adiabatic Lapse Rate</span>
            <p className="text-white/80 leading-relaxed">
              When a parcel of air rises up a mountain slope, it expands adiabatically against lower ambient pressure, cooling according to:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="\Gamma = -\frac{dT}{dh} = \frac{g}{c_p} \approx \frac{9.8\text{ m/s}^2}{1005\text{ J/(kg}\cdot\text{K)}} \approx 9.75\text{ K/km}" />
            </div>
            <p className="text-white/60">Explains why mountain peaks are cold even under bright tropical sunlight!</p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Rocket Exhaust Velocity & γ</span>
            <p className="text-white/80 leading-relaxed">
              In a supersonic converging-diverging De Laval rocket nozzle, maximum exhaust velocity is governed by the adiabatic heat capacity ratio:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="v_{\text{max}} = \sqrt{\frac{2 \gamma}{\gamma - 1} \frac{R T_c}{M}}" />
            </div>
            <p className="text-white/60">Lower γ gases yield higher specific impulse by converting internal vibrational energy into thrust!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED NUMERICAL PROBLEMS ────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Fully Solved IISER IAT Benchmark Problems
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Specific Heat & Gas Mixture Calculations
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Effective Adiabatic Index of a Gas Mixture</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Hallmark</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A mixture contains <InlineMath math="n_1 = 1.0\text{ mole}" /> of helium (monatomic, <InlineMath math="f_1 = 3" />) and <InlineMath math="n_2 = 2.0\text{ moles}" /> of oxygen (rigid diatomic, <InlineMath math="f_2 = 5" />). Calculate: (a) Molar heat capacity at constant volume of the mixture <InlineMath math="C_{v,\text{mix}}" />, (b) Molar heat capacity at constant pressure <InlineMath math="C_{p,\text{mix}}" />, (c) The effective adiabatic index <InlineMath math="\gamma_{\text{mix}}" />.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Individual Heat Capacities:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="C_{v1} = 1.5 R, \quad C_{p1} = 2.5 R; \quad C_{v2} = 2.5 R, \quad C_{p2} = 3.5 R" />
            </div>
            <p>2. <strong>Calculate C_v,mix:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="C_{v,\text{mix}} = \frac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2} = \frac{(1.0)(1.5 R) + (2.0)(2.5 R)}{1.0 + 2.0} = \frac{1.5 R + 5.0 R}{3.0} = \frac{6.5 R}{3.0} = \frac{13}{6} R \approx 2.167 R = 18.01\text{ J/(mol}\cdot\text{K)}" />
            </div>
            <p>3. <strong>Calculate C_p,mix via Mayer's Relation:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="C_{p,\text{mix}} = C_{v,\text{mix}} + R = \frac{13}{6} R + R = \frac{19}{6} R \approx 3.167 R = 26.33\text{ J/(mol}\cdot\text{K)}" />
            </div>
            <p>4. <strong>Calculate Adiabatic Index:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\gamma_{\text{mix}} = \frac{C_{p,\text{mix}}}{C_{v,\text{mix}}} = \frac{\frac{19}{6} R}{\frac{13}{6} R} = \frac{19}{13} \approx 1.4615 \approx 1.462" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Notice: Direct averaging of γ values would predict (1.667 + 2 × 1.40) / 3 = 1.489, which is completely WRONG! Always average C_p and C_v first.
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Polytropic Molar Heat Capacity</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Advanced Process Application</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            One mole of a rigid diatomic gas (<InlineMath math="C_v = \frac{5}{2}R" />) undergoes a polytropic process governed by <InlineMath math="P V^2 = \text{const}" />. Calculate the molar heat capacity <InlineMath math="C" /> of the gas during this expansion.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Master Formula for Polytropic Heat Capacity (PV^x = C):</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="C = C_v + \frac{R}{1 - x}" />
            </div>
            <p>2. <strong>Substitute x = 2 and C_v = (5/2) R:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="C = \frac{5}{2} R + \frac{R}{1 - 2} = \frac{5}{2} R - R = \frac{3}{2} R = 1.5 \times (8.31446\text{ J/(mol}\cdot\text{K)}) = 12.47\text{ J/(mol}\cdot\text{K)}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Interpretation: The gas requires only 12.47 J/(mol·K) of heat to warm up because work done by expansion is negative relative to isotherm, supplementing the thermal reservoir.
            </span>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: IISER EXAM TRAPS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • IISER Trap Alerts & Conceptual Pitfalls
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Three Lethal Traps in Heat Capacity Calculations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Averaging γ Directly
            </span>
            <p className="text-white/70 leading-relaxed">
              Never write <InlineMath math="\gamma_{\text{mix}} = \frac{n_1 \gamma_1 + n_2 \gamma_2}{n_1 + n_2}" />! This mathematical fallacy appears on almost every IISER physics paper. Always calculate <InlineMath math="C_{p,\text{mix}}" /> and <InlineMath math="C_{v,\text{mix}}" /> first!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Molar vs Gram Heat
            </span>
            <p className="text-white/70 leading-relaxed">
              Capital <InlineMath math="C_p" /> is molar heat capacity in J/(mol·K). Lowercase <InlineMath math="c_p" /> is specific heat capacity per gram in J/(kg·K) or cal/(g·K). For hydrogen, <InlineMath math="c_p" /> is enormous (<InlineMath math="\approx 14,300\text{ J/(kg}\cdot\text{K)}" />) because of its tiny molar mass!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Mayer's Relation in Cal
            </span>
            <p className="text-white/70 leading-relaxed">
              In SI units: <InlineMath math="C_p - C_v = R" />. If specific heat is expressed in calories/gram: <InlineMath math="c_p - c_v = \frac{R}{M \cdot J}" /> where <InlineMath math="J = 4.184\text{ J/cal}" /> is the mechanical equivalent of heat.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 06 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Molar heat capacities follow <InlineMath math="C_v = \frac{f}{2}R" /> and Mayer's relation <InlineMath math="C_p - C_v = R" />. The heat capacity ratio <InlineMath math="\gamma = \frac{C_p}{C_v} = \frac{f+2}{f}" /> strictly decreases as molecular complexity increases. Gas mixtures require calculating <InlineMath math="C_{p,\text{mix}}" /> and <InlineMath math="C_{v,\text{mix}}" /> by mole fractions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Law of Equipartition of Energy
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`px-5 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </button>
            )}
            {hasNextConcept && (
              <button
                onClick={onNextConcept}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-sans text-xs font-extrabold transition flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                Next: Mean Free Path & Molecular Collisions
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
