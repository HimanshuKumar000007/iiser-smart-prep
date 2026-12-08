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
import { GasPVTLab } from './GasPVTLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function GasBehaviourDetailedRead({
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
      q: 'Why must temperature ALWAYS be expressed in Kelvin when applying gas laws?',
      a: 'The gas laws (such as V ∝ T and P ∝ T) describe direct proportionality originating from microscopic translational kinetic energy ⟨K⟩ = (3/2)kB T. Kinetic energy is intrinsically non-negative and vanishes only at absolute zero (0 K = -273.15°C). Using Celsius temperatures would yield absurdities such as zero volume at 0°C or negative volume at -10°C!'
    },
    {
      q: 'Under what physical conditions does a real gas behave most ideally?',
      a: 'A real gas closely approximates an ideal gas at LOW PRESSURE (where volume is large, so molecular volume is negligible: V >> nb) and HIGH TEMPERATURE (where molecular kinetic energy dwarfs intermolecular attractive potential: k_B T >> ε).'
    },
    {
      q: 'How does Dalton’s Law of Partial Pressures arise from kinetic theory?',
      a: 'In an ideal gas, molecules are point-like and exert no forces on one another. Therefore, molecules of gas A strike the container walls completely independently of molecules of gas B. The total force on the wall is simply the sum of individual momentum transfers: P_total = P_A + P_B + ...'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: Macroscopic Regularity
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Surprising Simplicity of the Gaseous State
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Solids and liquids exhibit vastly complicated mechanical and thermal behaviors: iron, rubber, water, and olive oil each have unique, complex equations of state governed by intricate crystalline bonds or hydrogen-bonding networks. In stark contrast, <em>all gases</em>—whether monatomic helium, diatomic nitrogen, or greenhouse carbon dioxide—behave in nearly the exact same universal manner under ordinary conditions!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Why? Because in a gas, molecules are so far apart that their individual chemical structures, bond polarities, and intermolecular forces are almost completely irrelevant. Gaseous behavior is dictated almost entirely by the geometry of space, Newtonian momentum conservation, and thermal agitation.
        </p>
      </section>

      {/* ── SECTION 02: FUNDAMENTAL DEFINITIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental State Variables & Universal Constants
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Four Macroscopic Coordinates of a Gas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-amber-400 block font-mono text-sm">Pressure (P)</span>
            <p className="text-white/70">Normal compressive force exerted per unit area by colliding molecules:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="1\text{ atm} = 1.01325 \times 10^5\text{ Pa}" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-cyan-400 block font-mono text-sm">Volume (V)</span>
            <p className="text-white/70">The spatial volume of the container enclosing the gas:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="1\text{ m}^3 = 1000\text{ L} = 10^6\text{ cm}^3" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-emerald-400 block font-mono text-sm">Temperature (T)</span>
            <p className="text-white/70">Thermodynamic absolute temperature in Kelvin:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="T\text{ (K)} = T\text{ (°C)} + 273.15" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-purple-400 block font-mono text-sm">Quantity (n, N)</span>
            <p className="text-white/70">Number of moles <InlineMath math="n = m/M" /> or molecules <InlineMath math="N = n N_A" />:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-purple-300 text-center">
              <InlineMath math="N_A = 6.022 \times 10^{23}\text{ mol}^{-1}" />
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 font-sans text-xs space-y-2">
          <strong className="text-amber-300 block font-mono">The Universal Gas Constants:</strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-white/80">
            <div>
              <strong>Universal Gas Constant (R):</strong>
              <div className="font-mono text-amber-400 text-sm mt-0.5">
                <InlineMath math="R = 8.31446\text{ J/(mol}\cdot\text{K)} = 0.08206\text{ L}\cdot\text{atm/(mol}\cdot\text{K)}" />
              </div>
            </div>
            <div>
              <strong>Boltzmann Constant (k_B):</strong>
              <div className="font-mono text-cyan-400 text-sm mt-0.5">
                <InlineMath math="k_B = \frac{R}{N_A} = 1.38065 \times 10^{-23}\text{ J/K}" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MATHEMATICAL FRAMEWORK ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Mathematical Framework: The Classical Gas Laws
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Synthesizing Boyle, Charles, and Avogadro
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-amber-400 block font-mono text-sm">Boyle's Law (1662)</span>
            <p className="text-white/70">At constant temperature and quantity:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="P \propto \frac{1}{V} \iff P_1 V_1 = P_2 V_2" />
            </div>
            <p className="text-white/60">P-V curve is a rectangular hyperbola (isotherm).</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-cyan-400 block font-mono text-sm">Charles's Law (1787)</span>
            <p className="text-white/70">At constant pressure and quantity:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="V \propto T \iff \frac{V_1}{T_1} = \frac{V_2}{T_2}" />
            </div>
            <p className="text-white/60">V-T curve is a straight line passing through absolute zero.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-emerald-400 block font-mono text-sm">Pressure Law (Gay-Lussac)</span>
            <p className="text-white/70">At constant volume and quantity:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="P \propto T \iff \frac{P_1}{T_1} = \frac{P_2}{T_2}" />
            </div>
            <p className="text-white/60">P-T isochore extrapolates to zero pressure at T = 0 K.</p>
          </div>
        </div>

        {/* Ideal Gas Equation & Density Form */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/30 font-sans space-y-3">
          <span className="font-mono font-bold text-amber-400 text-sm block">
            The Master Ideal Gas Equation & Its Density Representation
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-white/90 block font-mono">1. Standard Molar & Molecular Form:</strong>
              <div className="text-center py-1">
                <InlineMath math="P V = n R T = N k_B T" />
              </div>
              <p className="text-white/70">Connects macroscopic bulk properties to microscopic particle count.</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-white/90 block font-mono">2. Mass Density Representation:</strong>
              <div className="text-center py-1">
                <InlineMath math="P = \frac{\rho R T}{M} \iff \rho = \frac{P M}{R T}" />
              </div>
              <p className="text-white/70">Since <InlineMath math="n = m/M" /> and <InlineMath math="\rho = m/V" />. Molar mass <InlineMath math="M" /> must be in kg/mol.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION & REAL GAS LIMITATIONS ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Microscopic Mechanisms & Real Gas Deviations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Why Do Real Gases Deviate at High Pressure and Low Temperature?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The ideal gas equation assumes two physical approximations:
          <br />1. The molecules themselves possess zero physical volume.
          <br />2. There are zero intermolecular forces between molecules.
        </p>

        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3 text-xs sm:text-sm">
          <span className="font-mono font-bold text-rose-300 block">
            The Van der Waals Equation of State (1873):
          </span>
          <div className="text-center py-2">
            <BlockMath math="\left( P + \frac{a n^2}{V^2} \right) (V - n b) = n R T" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/80">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-300 block font-mono">Correction 1: Finite Volume (V - nb)</strong>
              <p>Molecules are not point masses; each mole excludes volume <InlineMath math="b = 4 N_A (\frac{4}{3}\pi r^3)" />. At high pressure, free room is restricted, increasing collision rate and driving <InlineMath math="Z > 1" />.</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-cyan-300 block font-mono">Correction 2: Attractive Cohesion (+an²/V²)</strong>
              <p>Molecules approaching the wall feel an inward electrostatic drag from interior neighbors, softening wall impacts. The measured pressure is lower than ideal by <InlineMath math="a(n/V)^2" />.</p>
            </div>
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
          Piston Chamber P–V–T State Simulator
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Manipulate volume, temperature, and gas quantity. Toggle between the ideal gas model and van der Waals real-gas behavior to observe compressibility deviations:
        </p>

        <GasPVTLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & Engineering Calculations
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Real-World Applications of Gas Behavior
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Scuba Diving & Pulmonary Barotrauma</span>
            <p className="text-white/80 leading-relaxed">
              Every 10 meters of ocean depth adds approximately 1 atm of hydrostatic pressure. At 20 m depth, ambient pressure is 3 atm. If a diver inhales compressed air and ascends to the surface without exhaling, Boyle’s law dictates that the gas volume in their lungs will expand threefold (<InlineMath math="V_f = 3 V_i" />), causing catastrophic lung rupture!
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Hot Air Balloon Aerostatic Buoyancy</span>
            <p className="text-white/80 leading-relaxed">
              By Charles’s law, heating the air inside a balloon envelope at constant atmospheric pressure decreases its density: <InlineMath math="\rho_{\text{hot}} = \frac{P M}{R T_{\text{hot}}} < \rho_{\text{ambient}}" />. The net buoyant upward Archimedes force <InlineMath math="F_B = (\rho_{\text{cold}} - \rho_{\text{hot}}) V g" /> lifts the basket.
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
          Gas Law Numericals & Mixing Calculations
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Connected Gas Bulbs with Thermal Partition</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Classic</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Two identical rigid glass bulbs of volume <InlineMath math="V = 1.0\text{ L}" /> each are connected by a thin tube of negligible volume. Initially, both bulbs are filled with an ideal gas at <InlineMath math="T_0 = 300\text{ K}" /> and pressure <InlineMath math="P_0 = 1.00\text{ atm}" />. One bulb is maintained at <InlineMath math="300\text{ K}" />, while the other is heated to <InlineMath math="T_2 = 400\text{ K}" />. What is the new common equilibrium pressure <InlineMath math="P_f" /> in the system?
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Total Initial Moles in System:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="n_{\text{total}} = n_1 + n_2 = \frac{P_0 V}{R T_0} + \frac{P_0 V}{R T_0} = \frac{2 P_0 V}{R T_0}" />
            </div>
            <p>2. <strong>Moles in Final State (Both bulbs at common pressure P_f):</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="n_{\text{final}} = \frac{P_f V}{R T_1} + \frac{P_f V}{R T_2} = \frac{P_f V}{R} \left( \frac{1}{T_1} + \frac{1}{T_2} \right)" />
            </div>
            <p>3. <strong>Equating Initial and Final Moles (Mole Conservation):</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\frac{2 P_0 V}{R T_0} = \frac{P_f V}{R} \left( \frac{T_1 + T_2}{T_1 T_2} \right) \implies P_f = 2 P_0 \frac{T_1 T_2}{T_0 (T_1 + T_2)}" />
            </div>
            <p>4. <strong>Substituting Given Numerical Values (T_0 = T_1 = 300 K, T_2 = 400 K):</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-emerald-300">
              <InlineMath math="P_f = 2 (1.00\text{ atm}) \frac{(300)(400)}{(300)(300 + 400)} = 2 \times \frac{120000}{300 \times 700} = 2 \times \frac{400}{700} = \frac{8}{7}\text{ atm} \approx 1.143\text{ atm}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Interpretation: Gas flows from the heated bulb into the cooler bulb until pressures equalize. The heated bulb now holds less gas (<InlineMath math="3/7" /> of total moles) than the cold bulb (<InlineMath math="4/7" /> of total moles).
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Gas Density and Molar Mass</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Atmospheric Physics</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            A sample of an unknown gas has a density of <InlineMath math="\rho = 1.96\text{ g/L} = 1.96\text{ kg/m}^3" /> at <InlineMath math="T = 273.15\text{ K}" /> and <InlineMath math="P = 1.00\text{ atm} = 1.01325 \times 10^5\text{ Pa}" />. Determine the molar mass of the gas and identify its most likely molecular composition.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Solve Ideal Gas Density Equation for M:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="P = \frac{\rho R T}{M} \implies M = \frac{\rho R T}{P}" />
            </div>
            <p>2. <strong>Substitute SI Values:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="M = \frac{(1.96\text{ kg/m}^3)(8.31446\text{ J/(mol}\cdot\text{K)})(273.15\text{ K})}{1.01325 \times 10^5\text{ Pa}} = \frac{4451.4}{101325} \approx 0.04393\text{ kg/mol} \approx 44.0\text{ g/mol}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Conclusion: The molar mass is 44.0 g/mol, which corresponds precisely to Carbon Dioxide (<InlineMath math="CO_2" />, <InlineMath math="12 + 2 \times 16 = 44\text{ g/mol}" />) or Propane (<InlineMath math="C_3H_8" />).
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
          Three Lethal Mistakes in Gas Law Questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Using Celsius
            </span>
            <p className="text-white/70 leading-relaxed">
              If temperature rises from 20°C to 40°C, does volume double? <strong>ABSOLUTELY NOT!</strong> In Kelvin, <InlineMath math="T_1 = 293.15\text{ K}" /> and <InlineMath math="T_2 = 313.15\text{ K}" />. Volume increases by only <InlineMath math="313.15/293.15 \approx 6.8\%" />, not 100%!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Simple Averaging
            </span>
            <p className="text-white/70 leading-relaxed">
              When mixing gases from two vessels, students frequently compute <InlineMath math="(P_1 + P_2)/2" />. This is invalid unless both vessels share identical volume AND temperature! You must always conserve total mole count <InlineMath math="n_{\text{total}} = n_1 + n_2" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Units of R and M
            </span>
            <p className="text-white/70 leading-relaxed">
              If using <InlineMath math="R = 8.314\text{ J/(mol}\cdot\text{K)}" />, molar mass <InlineMath math="M" /> must be in kg/mol (e.g. <InlineMath math="M = 0.032\text{ kg/mol}" /> for <InlineMath math="O_2" />). Substituting 32 yields an answer erroneous by a factor of 1000!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 02 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            The ideal gas equation of state <InlineMath math="P V = n R T = N k_B T" /> unifies Boyle's, Charles's, and Avogadro's laws. Real gases deviate at high pressures and low temperatures due to finite molecular size (<InlineMath math="b" />) and attractive cohesion (<InlineMath math="a" />), as described by van der Waals equation.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Molecular Nature of Matter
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
                Next: Kinetic Theory & Pressure Derivation
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
