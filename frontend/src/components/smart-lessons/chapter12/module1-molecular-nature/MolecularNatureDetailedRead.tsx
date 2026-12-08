import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Atom,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { MolecularMotionLab } from './MolecularMotionLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MolecularNatureDetailedRead({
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
      q: 'Why does 1 gram of liquid water expand roughly 1600 times when converting into steam at 100°C and 1 atm?',
      a: 'In liquid water, molecules are tightly packed, separated by roughly their own diameter (~0.3 nm). In the gas phase at atmospheric pressure, the average intermolecular separation increases tenfold (~3 nm). Since volume scales as the cube of separation (d³), the volume increases by approximately 10³ ≈ 1000 to 1600 times!'
    },
    {
      q: 'Does temperature affect the size of individual gas molecules?',
      a: 'No! The physical dimensions of individual atoms and molecules are determined by quantum electromagnetic forces and covalent/ionic bond lengths, which are essentially independent of temperature under ordinary conditions. Temperature affects only the average kinetic energy and vibrational/rotational agitation of the molecules, not their intrinsic size.'
    },
    {
      q: 'How did Jean Perrin’s 1908 Brownian motion experiments definitively prove the existence of atoms?',
      a: 'Perrin tracked microscopic gamboge resin particles suspended in water. Using Einstein’s 1905 diffusion equation ⟨x²⟩ = (2 k_B T / 6 π η r) t, Perrin computed Avogadro’s number N_A = R / k_B using five completely different experimental methods (sedimentation equilibrium, translational displacement, rotational Brownian motion). All five methods yielded N_A ≈ 6 × 10²³ mol⁻¹, providing undeniable proof that thermal fluctuations are caused by discrete colliding water molecules.'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: The Microscopic Substratum
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          From Macroscopic Stillness to Microscopic Chaos
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Look at a sealed glass flask filled with clear air on a laboratory bench. To our coarse human senses, the gas appears motionless, continuous, and placid. Yet, this tranquil appearance is a macroscopic illusion. If our eyes possessed sub-nanometer vision, we would behold a breathtaking tempest:
        </p>
        <blockquote className="border-l-2 border-amber-400 pl-4 py-2 italic text-amber-200 text-xs sm:text-sm font-sans bg-amber-500/5 rounded-r-xl">
          "If, in some cataclysm, all of scientific knowledge were to be destroyed, and only one sentence passed on to the next generation... what statement would contain the most information in the fewest words? I believe it is the <strong>atomic hypothesis</strong>: all things are made of atoms—little particles that move around in perpetual motion, attracting each other when a little distance apart, but repelling upon being squeezed into one another."
          <span className="block mt-1 font-bold not-italic text-amber-400 text-right">— Richard P. Feynman</span>
        </blockquote>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In every cubic centimeter of ordinary room air, more than <InlineMath math="2.5 \times 10^{19}" /> molecules of nitrogen and oxygen hurtle through space at supersonic velocities averaging <InlineMath math="500\text{ m/s}" /> (over <InlineMath math="1800\text{ km/h}" />), colliding with each other billions of times every single second. The Kinetic Theory of Matter is the bridge connecting this chaotic atomic ballet to macroscopic thermodynamic observables such as temperature, pressure, and specific heat.
        </p>
      </section>

      {/* ── SECTION 02: FUNDAMENTAL DEFINITIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental Definitions & Scales
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Quantifying the Nanoscale Universe
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-amber-400 block font-mono text-sm">1. Molecular Size</span>
            <p className="text-white/70 leading-relaxed">
              Typical atomic and diatomic molecular diameters are on the order of an Ångström:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="d \sim 10^{-10}\text{ m} = 0.1\text{ nm} = 1\text{ \AA}" />
            </div>
            <p className="text-white/60">For <InlineMath math="N_2" /> or <InlineMath math="O_2" />, effective collision diameter is <InlineMath math="d \approx 0.3\text{ nm}" />.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-cyan-400 block font-mono text-sm">2. Molecular Mass</span>
            <p className="text-white/70 leading-relaxed">
              Mass of a single molecule <InlineMath math="m" /> equals the molar mass <InlineMath math="M" /> divided by Avogadro constant:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="m = \frac{M}{N_A} \sim 10^{-26}\text{ kg}" />
            </div>
            <p className="text-white/60">For <InlineMath math="N_2" />, <InlineMath math="m = \frac{0.028}{6.022 \times 10^{23}} = 4.65 \times 10^{-26}\text{ kg}" />.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
            <span className="font-bold text-emerald-400 block font-mono text-sm">3. Number Density</span>
            <p className="text-white/70 leading-relaxed">
              Number of molecules per cubic meter (<InlineMath math="n = N/V" />). At STP (Loschmidt constant):
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="n_0 = \frac{P_0}{k_B T_0} \approx 2.69 \times 10^{25}\text{ m}^{-3}" />
            </div>
            <p className="text-white/60">Enormous count guarantees valid statistical averaging!</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: MATHEMATICAL FRAMEWORK ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Mathematical Framework: Intermolecular Forces & Spacing
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Lennard-Jones Potential & Molecular Packing
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Molecules do not act as billiard balls with hard sharp boundaries. Instead, neutral non-polar molecules interact via the celebrated <strong>Lennard-Jones (12-6) potential</strong>:
        </p>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm">
          <div className="text-center">
            <BlockMath math="U(r) = 4\epsilon \left[ \left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^{6} \right]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/80">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-cyan-300 block font-mono">1. Long-Range Attraction (-1/r⁶):</strong>
              <p>Induced dipole-induced dipole interactions (London dispersion forces). Provides the cohesive grip that condenses gases into liquids and solids at lower temperatures.</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-rose-300 block font-mono">2. Short-Range Repulsion (+1/r¹²):</strong>
              <p>Pauli exclusion principle repulsion when electronic clouds overlap. Prevents matter from collapsing in on itself, ensuring incompressibility of solids and liquids.</p>
            </div>
          </div>
          <p className="text-white/70 leading-relaxed">
            The potential possesses a minimum at equilibrium separation <InlineMath math="r_0 = 2^{1/6}\sigma \approx 1.122\sigma" /> with depth <InlineMath math="\epsilon" />. In a solid, atoms sit in this well. In a gas, thermal energy <InlineMath math="k_B T \gg \epsilon" />, allowing molecules to break free and move independently.
          </p>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION & THREE STATES ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Microscopic Anatomy of the Three States of Matter
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Intermolecular Separation Governs Macroscopic States
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-[#0D132D] text-white/90">
              <tr>
                <th className="p-3 border-b border-white/10">Property</th>
                <th className="p-3 border-b border-white/10 text-blue-300">Solid</th>
                <th className="p-3 border-b border-white/10 text-emerald-300">Liquid</th>
                <th className="p-3 border-b border-white/10 text-amber-300">Gas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-[#060916]">
              <tr>
                <td className="p-3 font-bold text-white/90">Intermolecular Spacing (d)</td>
                <td className="p-3 font-mono text-white/70">~0.2 to 0.3 nm</td>
                <td className="p-3 font-mono text-white/70">~0.3 to 0.4 nm</td>
                <td className="p-3 font-mono text-white/70">~3.3 nm (STP)</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white/90">Relative Spacing (d / d_molecule)</td>
                <td className="p-3 font-mono text-white/70">~1.0</td>
                <td className="p-3 font-mono text-white/70">~1.1</td>
                <td className="p-3 font-mono text-white/70">~10 to 12</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white/90">Potential Energy vs Kinetic Energy</td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="|PE| \gg KE" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="|PE| \approx KE" /></td>
                <td className="p-3 font-mono text-white/70"><InlineMath math="KE \gg |PE| \approx 0" /></td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white/90">Degrees of Freedom Active</td>
                <td className="p-3 font-mono text-white/70">3 Vibrational coordinates</td>
                <td className="p-3 font-mono text-white/70">Vibrational + constrained flow</td>
                <td className="p-3 font-mono text-white/70">3 Translational + Rot + Vib</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-white/90">Volume Occupied by Molecules</td>
                <td className="p-3 font-mono text-white/70">~74% (close packing)</td>
                <td className="p-3 font-mono text-white/70">~60%</td>
                <td className="p-3 font-mono text-white/70">&lt; 0.1% (99.9% empty space!)</td>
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
          Molecular Motion & Phase Transition Lab
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Experiment with molecular thermal agitation across Solid, Liquid, and Gas phases. Observe the live interatomic spacing and energy distribution as you heat or cool the system:
        </p>

        <MolecularMotionLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & Experimental Milestones
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          From Brownian Motion to Atmospheric Stratification
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Brownian Motion (1827 / 1905)</span>
            <p className="text-white/80 leading-relaxed">
              Botanist Robert Brown noticed pollen grains suspended in water executing jittery, endless zig-zag dances. In 1905, Albert Einstein proved that this motion is caused by the unbalanced impacts of solvent water molecules striking the grain from opposite sides. The 1D mean squared displacement obeys:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="\langle x^2 \rangle = 2 D t = \frac{2 k_B T}{6 \pi \eta r} t" />
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Barometric Density Distribution</span>
            <p className="text-white/80 leading-relaxed">
              Thermal kinetic agitation competes against Earth gravitational pull <InlineMath math="m g h" />. In an isothermal atmosphere, molecular number density decreases exponentially with height according to the Boltzmann distribution:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="n(h) = n_0 \exp\left(-\frac{m g h}{k_B T}\right) = n_0 \exp\left(-\frac{M g h}{R T}\right)" />
            </div>
            <p className="text-white/60">Scale height <InlineMath math="H = k_B T / (m g) \approx 8.5\text{ km}" /> for Earth’s atmosphere.</p>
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
          Mastering Microscopic Calculations
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Average Molecular Separation</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Foundational Calculation</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Calculate the average separation between the centers of adjacent molecules in an ideal gas at <InlineMath math="T = 300\text{ K}" /> and <InlineMath math="P = 1.00\text{ atm} = 1.013 \times 10^5\text{ Pa}" />. Compare this separation to the effective diameter of an oxygen molecule (<InlineMath math="d \approx 0.30\text{ nm}" />). (Take <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Calculate Molecular Number Density:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="n = \frac{P}{k_B T} = \frac{1.013 \times 10^5\text{ Pa}}{(1.381 \times 10^{-23}\text{ J/K})(300\text{ K})} = \frac{1.013 \times 10^5}{4.143 \times 10^{-21}} \approx 2.445 \times 10^{25}\text{ m}^{-3}" />
            </div>
            <p>2. <strong>Calculate Mean Intermolecular Separation:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="d_{\text{sep}} = n^{-1/3} = (2.445 \times 10^{25})^{-1/3} = (4.090 \times 10^{-26})^{1/3} = (40.90 \times 10^{-27})^{1/3} \approx 3.45 \times 10^{-9}\text{ m} = 3.45\text{ nm}" />
            </div>
            <p>3. <strong>Ratio to Molecular Diameter:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\frac{d_{\text{sep}}}{d} = \frac{3.45\text{ nm}}{0.30\text{ nm}} = 11.5" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Interpretation: The average distance between gas molecules is over 11 times their physical diameter. This confirms that gas molecules spend almost all their time flying in empty space, interacting only during fleeting collisions!
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Fraction of Volume Occupied by Gas Molecules</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Benchmark</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Assuming nitrogen molecules (<InlineMath math="N_2" />) are rigid spheres of radius <InlineMath math="r = 0.15\text{ nm}" />, determine what percentage of the total container volume is physically occupied by the molecules themselves at standard conditions (<InlineMath math="n = 2.69 \times 10^{25}\text{ m}^{-3}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Volume of a Single Spherical Molecule:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="v_{\text{mol}} = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi (0.15 \times 10^{-9}\text{ m})^3 = \frac{4}{3}\pi (3.375 \times 10^{-27}\text{ m}^3) \approx 1.414 \times 10^{-26}\text{ m}^3" />
            </div>
            <p>2. <strong>Total Molecular Volume per Unit Container Volume:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\frac{V_{\text{molecules}}}{V_{\text{container}}} = n \times v_{\text{mol}} = (2.69 \times 10^{25}\text{ m}^{-3})(1.414 \times 10^{-26}\text{ m}^3) \approx 3.80 \times 10^{-4}" />
            </div>
            <p>3. <strong>Expressed as a Percentage:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\text{Percentage} = 3.80 \times 10^{-4} \times 100\% = 0.038\% \approx 0.04\%" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Interpretation: Under standard conditions, only 0.04% of the container is filled by molecular matter; 99.96% of the space is utterly empty vacuum! This justifies the fundamental ideal-gas assumption that molecular volume is negligible compared to container volume.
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
          Common Misconceptions in Molecular Theory
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Confusing Molecular Mass with Molar Mass
            </span>
            <p className="text-white/70 leading-relaxed">
              In equations involving single molecules (e.g. <InlineMath math="\langle K\rangle = \frac{1}{2}m c^2" />), <InlineMath math="m" /> is the mass of ONE molecule in kg (<InlineMath math="m = M/N_A \sim 10^{-26}\text{ kg}" />). In equations involving moles (e.g. <InlineMath math="c_{\text{rms}} = \sqrt{3RT/M}" />), <InlineMath math="M" /> is the molar mass in kg/mol (e.g. <InlineMath math="0.028\text{ kg/mol}" /> for <InlineMath math="N_2" />, NEVER 28 g/mol in SI formulas!).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Believing Gas Molecules Touch Continuously
            </span>
            <p className="text-white/70 leading-relaxed">
              Students often imagine gases like microscopic marbles filling a container. In reality, molecules are separated by ~10 times their own diameters. The time spent in a collision (<InlineMath math="\sim 10^{-13}\text{ s}" />) is negligible compared to the time spent freely flying between collisions (<InlineMath math="\sim 10^{-10}\text{ s}" />).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 01 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Matter consists of discrete particles in continuous thermal agitation. In solids, intermolecular forces bind atoms in fixed lattice sites (<InlineMath math="|PE| \gg KE" />); in liquids, molecules flow with short-range order (<InlineMath math="|PE| \approx KE" />); in gases, molecules fly freely through empty space (<InlineMath math="KE \gg |PE|" />), occupying less than 0.1% of the container volume at standard conditions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <div />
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
                Next: Behaviour of Gases & Gas Laws
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
