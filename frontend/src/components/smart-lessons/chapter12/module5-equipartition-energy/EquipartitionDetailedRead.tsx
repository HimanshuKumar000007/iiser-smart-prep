import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Zap,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { EnergyPartitionLab } from './EnergyPartitionLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function EquipartitionDetailedRead({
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
      q: 'Why does each vibrational normal mode contribute TWO degrees of freedom (1 kB T) instead of ONE (1/2 kB T)?',
      a: 'A simple harmonic molecular vibration involves TWO independent quadratic terms in its Hamiltonian energy expression: kinetic energy of relative atomic motion (1/2 μ v_rel²) AND potential energy of bond stretching (1/2 k x²). By the equipartition theorem, each quadratic term independently carries (1/2) kB T, giving (1/2 + 1/2) kB T = 1 kB T per molecule (or R T per mole)!'
    },
    {
      q: 'Why are rotational degrees of freedom frozen out in hydrogen (H2) below 70 K?',
      a: 'Quantum mechanics dictates that rotational energy levels are quantized: E_J = J(J+1) ħ² / (2I). For light hydrogen molecules with very small moment of inertia I, the energy gap between the ground state J=0 and first excited state J=1 is ΔE ≈ 0.015 eV ≈ 170 K. When k_B T << ΔE, thermal collisions lack sufficient kinetic energy to excite rotations, forcing H2 to behave as a monatomic gas (f = 3)!'
    },
    {
      q: 'Does all molecular motion completely vanish at absolute zero (T = 0 K)?',
      a: 'In classical physics, yes; but in modern quantum mechanics, NO! By the Heisenberg Uncertainty Principle (Δx Δp ≥ ħ/2), a particle cannot have simultaneously zero position uncertainty and zero momentum. Every chemical bond retains quantum zero-point vibrational energy E_0 = (1/2) ħ ω even at T = 0 K!'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: Molecular Energy Vaults
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Where Does Thermal Energy Hide Inside Molecules?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When you pump <InlineMath math="1000\text{ J}" /> of heat into an insulated container of helium gas, its temperature skyrockets. But when you pump the exact same <InlineMath math="1000\text{ J}" /> into the same number of moles of water vapor or methane gas, the temperature barely budges! Why?
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Temperature reflects <em>only translational kinetic energy</em>. A monatomic helium atom can only move along the x, y, and z axes; every joule of absorbed heat goes directly into making it dart faster. But a polyatomic molecule is an articulated structure: it can translate through space, spin like a tumbling dumbbell around multiple axes, and vibrate its chemical bonds like miniature springs. The <strong>Law of Equipartition of Energy</strong> governs how thermal energy distributes itself fairly among all these internal storage compartments.
        </p>
      </section>

      {/* ── SECTION 02: DEGREES OF FREEDOM ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental Definitions: Degrees of Freedom (f)
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Classifying Molecular Coordinates of Motion
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The <strong>degrees of freedom (<InlineMath math="f" />)</strong> of a physical system is the number of independent coordinates or velocity components required to completely specify its instantaneous position and dynamic configuration.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 block font-mono text-sm">1. Translational (f_trans = 3)</span>
            <p className="text-white/70 leading-relaxed">
              Every free particle or molecule moving through 3D space possesses 3 independent translational velocities:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="E_{\text{trans}} = \frac{1}{2}m v_x^2 + \frac{1}{2}m v_y^2 + \frac{1}{2}m v_z^2" />
            </div>
            <p className="text-white/60">Universal for all gases (monatomic, diatomic, polyatomic).</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-400 block font-mono text-sm">2. Rotational (f_rot)</span>
            <p className="text-white/70 leading-relaxed">
              Rotation of the molecular frame about its principal axes of inertia:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 space-y-1">
              <div>Monatomic: <InlineMath math="f_{\text{rot}} = 0" /> (negligible <InlineMath math="I" />)</div>
              <div>Linear (<InlineMath math="N_2, CO_2" />): <InlineMath math="f_{\text{rot}} = 2" /></div>
              <div>Non-linear (<InlineMath math="H_2O, CH_4" />): <InlineMath math="f_{\text{rot}} = 3" /></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-2">
            <span className="font-bold text-purple-400 block font-mono text-sm">3. Vibrational (f_vib)</span>
            <p className="text-white/70 leading-relaxed">
              Periodic stretching and bending oscillations of chemical bonds:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-purple-300 text-center">
              <InlineMath math="E_{\text{vib}} = \frac{1}{2}\mu \dot{r}^2 + \frac{1}{2}k x^2" />
            </div>
            <p className="text-white/60">Contributes <strong>2 quadratic terms</strong> per normal mode!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MATHEMATICAL FRAMEWORK ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Classical Law of Equipartition of Energy
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Boltzmann Equipartition Theorem
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm">
          <blockquote className="border-l-2 border-emerald-400 pl-4 py-2 italic text-emerald-200 text-xs sm:text-sm font-sans bg-emerald-500/5 rounded-r-xl">
            "In any classical dynamical system in thermal equilibrium at absolute temperature T, the average energy associated with each independent quadratic variable in the energy function is exactly <InlineMath math="\frac{1}{2} k_B T" /> per molecule, or <InlineMath math="\frac{1}{2} R T" /> per mole."
          </blockquote>

          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-purple-500/10 border border-amber-500/30 text-center font-mono space-y-2">
            <span className="text-xs text-white/60 block font-heading uppercase tracking-wider">
              Total Internal Energy Master Formula:
            </span>
            <div className="text-base sm:text-xl font-bold text-amber-300">
              <BlockMath math="U = \frac{f}{2} n R T = \frac{f}{2} N k_B T" />
            </div>
            <p className="text-xs text-white/80 font-sans">
              where <InlineMath math="f = f_{\text{trans}} + f_{\text{rot}} + 2 f_{\text{vib, modes}}" /> is the total effective count of active quadratic energy modes.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: MOLECULAR GEOMETRIES TABLE ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Systematic Master Breakdown by Molecular Geometry
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Degrees of Freedom Across Gas Categories
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-[#0D132D] text-white/90">
              <tr>
                <th className="p-3 border-b border-white/10">Gas Category</th>
                <th className="p-3 border-b border-white/10">Examples</th>
                <th className="p-3 border-b border-white/10">Trans</th>
                <th className="p-3 border-b border-white/10">Rot</th>
                <th className="p-3 border-b border-white/10">Vib</th>
                <th className="p-3 border-b border-white/10 text-amber-300 font-bold">Total f</th>
                <th className="p-3 border-b border-white/10 text-cyan-300 font-bold">U (per mole)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#060916]">
              <tr>
                <td className="p-3 font-bold text-blue-300">Monatomic</td>
                <td className="p-3 font-mono text-white/70">He, Ne, Ar, Kr</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-amber-300 font-bold">3</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="\frac{3}{2}RT" /></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-amber-300">Diatomic (Rigid)</td>
                <td className="p-3 font-mono text-white/70">N2, O2, CO, HCl (room T)</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">2</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-amber-300 font-bold">5</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="\frac{5}{2}RT" /></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-purple-300">Diatomic (Vibrating)</td>
                <td className="p-3 font-mono text-white/70">N2, O2, Cl2 (high T &gt; 1000 K)</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">2</td>
                <td className="p-3 font-mono text-white/70">2 (1 mode)</td>
                <td className="p-3 font-mono text-amber-300 font-bold">7</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="\frac{7}{2}RT" /></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-emerald-300">Linear Polyatomic</td>
                <td className="p-3 font-mono text-white/70">CO2, C2H2, CS2 (rigid)</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">2</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-amber-300 font-bold">5</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="\frac{5}{2}RT" /></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-rose-300">Non-linear Polyatomic</td>
                <td className="p-3 font-mono text-white/70">H2O, NH3, CH4 (rigid)</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">3</td>
                <td className="p-3 font-mono text-white/70">0</td>
                <td className="p-3 font-mono text-amber-300 font-bold">6</td>
                <td className="p-3 font-mono text-cyan-300"><InlineMath math="3RT" /></td>
              </tr>
            </tbody>
          </table>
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
          Degrees of Freedom & Energy Partition Explorer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between monatomic, diatomic, and non-linear molecules. Observe quantum freezing below 70 K and vibrational activation above 1000 K:
        </p>

        <EnergyPartitionLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & Atmospheric Greenhouse Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Is Carbon Dioxide a Greenhouse Gas While Nitrogen Is Not?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Homonuclear Diatomic Transparency (N2, O2)</span>
            <p className="text-white/80 leading-relaxed">
              Diatomic nitrogen and oxygen molecules possess identical nuclei (<InlineMath math="N \equiv N" /> and <InlineMath math="O = O" />) with completely symmetric electron sharing. Vibrating or stretching these bonds produces zero fluctuating electric dipole moment (<InlineMath math="\mu = 0" />). Consequently, they cannot absorb thermal infrared photons radiated from Earth’s surface!
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Infrared Active Bending in CO2</span>
            <p className="text-white/80 leading-relaxed">
              Although carbon dioxide (<InlineMath math="O=C=O" />) is linear and has zero static dipole moment in equilibrium, its degenerate transverse bending vibrational normal mode (<InlineMath math="\nu_2 = 667\text{ cm}^{-1} \implies \lambda = 15\ \mu\text{m}" />) creates a dynamic oscillating dipole. This matches the exact peak emission of terrestrial thermal radiation, trapping heat in the troposphere!
            </p>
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
          Equipartition & Internal Energy Calculations
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Vibrational Mode Activation</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Hallmark</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A sample containing <InlineMath math="2.0\text{ moles}" /> of chlorine gas (<InlineMath math="Cl_2" />) is heated from <InlineMath math="300\text{ K}" /> to <InlineMath math="1200\text{ K}" />. At <InlineMath math="300\text{ K}" />, vibrations are completely dormant (<InlineMath math="f = 5" />). At <InlineMath math="1200\text{ K}" />, its single vibrational normal mode is fully excited. Calculate the total internal energy of the gas sample at <InlineMath math="1200\text{ K}" />. (Take <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Determine Active Degrees of Freedom at 1200 K:</strong></p>
            <p>Translation = 3; Rotation = 2; Vibrational mode = 2 (1 kinetic + 1 potential energy term):</p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="f_{\text{total}} = 3 + 2 + 2 = 7" />
            </div>
            <p>2. <strong>Calculate Total Internal Energy:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="U = \frac{f}{2} n R T = \frac{7}{2} (2.0\text{ mol}) (8.31446\text{ J/(mol}\cdot\text{K)}) (1200\text{ K})" />
            </div>
            <p>3. <strong>Multiply Terms:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="U = 7 \times 8.31446 \times 1200 = 7 \times 9977.35 = 69,841\text{ J} \approx 69.84\text{ kJ}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Final Answer: Total internal energy at 1200 K is 69.84 kJ (compared to only 49.89 kJ if vibrations had remained frozen).
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Ratio of Rotational to Translational Energy</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Equipartition Partitioning</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            For rigid diatomic nitrogen gas (<InlineMath math="N_2" />) in thermal equilibrium at temperature <InlineMath math="T" />, determine the numerical ratio of the total rotational kinetic energy to the total translational kinetic energy (<InlineMath math="E_{\text{rot}} / E_{\text{trans}}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. By the equipartition theorem, each active quadratic term contributes <InlineMath math="\frac{1}{2} k_B T" />:</p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="E_{\text{trans}} = 3 \times \left(\frac{1}{2} n R T\right) = \frac{3}{2} n R T" />
              <br />
              <InlineMath math="E_{\text{rot}} = 2 \times \left(\frac{1}{2} n R T\right) = n R T" />
            </div>
            <p>2. Taking the ratio:</p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\frac{E_{\text{rot}}}{E_{\text{trans}}} = \frac{n R T}{\frac{3}{2} n R T} = \frac{2}{3} \approx 0.667 = 66.7\%" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Interpretation: Rotational energy accounts for exactly 40% (2/5) of the total internal energy, while translation accounts for 60% (3/5).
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
          Three Critical Traps in Degrees of Freedom
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Counting Vib as 1 DOF
            </span>
            <p className="text-white/70 leading-relaxed">
              The #1 mistake on the IISER IAT! Students count 1 vibrational mode as adding 1 to <InlineMath math="f" />. A normal mode has kinetic AND potential energy; it adds <strong>2 to f</strong>, so <InlineMath math="f = 5 + 2 = 7" />!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Linear vs Bent Polyatomic
            </span>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="CO_2" /> is triatomic, but because it is LINEAR, its moment of inertia about the bond axis is negligible, giving <InlineMath math="f_{\text{rot}} = 2" /> (total <InlineMath math="f = 5" />). Non-linear <InlineMath math="H_2O" /> has <InlineMath math="f_{\text{rot}} = 3" /> (<InlineMath math="f = 6" />).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Zero-Point Energy
            </span>
            <p className="text-white/70 leading-relaxed">
              Equipartition fails near absolute zero. In real quantum systems, thermal energy cannot freeze below the ground-state zero-point vibrational energy <InlineMath math="E_0 = \frac{1}{2}\hbar\omega" />. Molecular motion does not disappear completely at 0 K!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 05 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            The Law of Equipartition states that every active quadratic term carries <InlineMath math="\frac{1}{2} k_B T" /> of average energy in thermal equilibrium: <InlineMath math="U = \frac{f}{2} n R T" />. Monatomic gases have <InlineMath math="f = 3" />; rigid diatomics have <InlineMath math="f = 5" />; vibrating diatomics have <InlineMath math="f = 7" />; non-linear polyatomics have <InlineMath math="f = 6" />.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Molecular Speeds & Maxwell Distribution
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
                Next: Specific Heat Capacities of Gases
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
