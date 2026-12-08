import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Compass,
  Crown,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { MeanFreePathLab } from './MeanFreePathLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MeanFreePathDetailedRead({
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
      q: 'If air molecules travel at ~500 m/s, why does it take tens of seconds to smell perfume sprayed across a room?',
      a: 'Because a molecule does not travel in an uninterrupted straight line! In air at STP, a perfume molecule collides roughly 7 billion times per second. Between each collision, it travels only ~68 nanometers before bouncing in a completely random new direction. This tortuous 3D random walk (diffusion) means net displacement scales only with the square root of time: ⟨x²⟩ = 2Dt!'
    },
    {
      q: 'Why does mean free path λ remain completely constant when a gas is heated inside a rigid, sealed container?',
      a: 'The fundamental formula for mean free path is λ = 1 / (√2 π d² n). In a rigid, sealed vessel of fixed volume V and fixed molecule count N, the number density n = N / V is strictly invariant. Even though pressure rises (P ∝ T), the ratio T/P remains constant, so λ does not change at all!'
    },
    {
      q: 'Why does dynamic gas viscosity remain independent of pressure at ordinary conditions?',
      a: 'According to Maxwell’s kinetic formula, viscosity is η ≈ (1/3) ρ ⟨c⟩ λ. As pressure increases, gas density increases proportionally (ρ ∝ P). But simultaneously, the mean free path decreases in exact inverse proportion (λ ∝ 1/P). The two opposing pressure effects cancel out identically (ρ × λ = const), leaving gas viscosity independent of pressure!'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: The Drunken Molecular Walk
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Supersonic Speed in Nanometer Shuffles
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          A passenger jet flying at <InlineMath math="900\text{ km/h}" /> covers a kilometer in four seconds. A nitrogen molecule in your room flies at over <InlineMath math="1800\text{ km/h}" /> (<InlineMath math="500\text{ m/s}" />). Yet, after an entire minute, that exact nitrogen molecule has migrated only a few centimeters from its starting location!
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          The reason is relentless molecular traffic. The molecule cannot take more than a microscopic leap before crashing head-on into a neighbor. The average distance traversed between two consecutive impacts is called the <strong>mean free path (<InlineMath math="\lambda" />)</strong>. Understanding this quantity unlocks the physics of gaseous diffusion, thermal conductivity, and dynamic viscosity.
        </p>
      </section>

      {/* ── SECTION 02: FUNDAMENTAL DEFINITIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental Definitions: Cross-Section & Collision Rate
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Collision Geometry of Spherical Molecules
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1.5">
            <span className="font-bold text-cyan-400 block font-mono text-sm">1. Collision Diameter (d)</span>
            <p className="text-white/70">Distance between centers of two molecules at closest contact:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="d \approx 0.30\text{ nm} = 3.0\text{ \AA}" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1.5">
            <span className="font-bold text-amber-400 block font-mono text-sm">2. Cross-Section (σ)</span>
            <p className="text-white/70">Circular target area swept out for collision centered on particle:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="\sigma = \pi d^2 \sim 10^{-19}\text{ m}^2" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-1.5">
            <span className="font-bold text-emerald-400 block font-mono text-sm">3. Collision Freq (ν)</span>
            <p className="text-white/70">Number of collisions suffered by a molecule per second:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="\nu = \frac{\langle c \rangle}{\lambda} \sim 7\text{ GHz (STP)}" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-1.5">
            <span className="font-bold text-purple-400 block font-mono text-sm">4. Mean Free Time (τ)</span>
            <p className="text-white/70">Average time between consecutive collisions:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-purple-300 text-center">
              <InlineMath math="\tau = \frac{1}{\nu} \sim 1.4 \times 10^{-10}\text{ s}" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: STEP-BY-STEP DERIVATION ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Step-by-Step Derivation of Mean Free Path
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Deriving λ = 1 / (√2 π d² n) with Relative Motion
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-4 text-xs sm:text-sm text-white/80">
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
            <p>1. <strong>Swept Collision Cylinder (Stationary Target Approximation):</strong></p>
            <p>Imagine a test molecule of diameter <InlineMath math="d" /> moving at average speed <InlineMath math="\langle v \rangle" /> while all other molecules are temporarily frozen in space. The test molecule collides with any molecule whose center lies within a radius <InlineMath math="d" /> of its path. In time <InlineMath math="\Delta t" />, it sweeps out an effective collision cylinder of volume:</p>
            <div className="text-center py-1 font-mono text-cyan-300">
              <InlineMath math="V_{\text{swept}} = \pi d^2 \langle v \rangle \Delta t" />
            </div>

            <p>2. <strong>Number of Collisions in Time Δt:</strong></p>
            <p>If the number density of surrounding molecules is <InlineMath math="n = N/V" />, the number of collisions is:</p>
            <div className="text-center py-1 font-mono text-cyan-300">
              <InlineMath math="N_{\text{coll}} = n V_{\text{swept}} = n \pi d^2 \langle v \rangle \Delta t" />
            </div>

            <p>3. <strong>The Crucial Relative Velocity Correction (√2 Factor):</strong></p>
            <p>In reality, target molecules are NOT stationary; they move in all directions with a Maxwellian distribution. For two particles moving with isotropic velocities <InlineMath math="\mathbf{v}_1" /> and <InlineMath math="\mathbf{v}_2" />:</p>
            <div className="text-center py-1 font-mono text-amber-300">
              <InlineMath math="\langle |\mathbf{v}_1 - \mathbf{v}_2|^2 \rangle = \langle v_1^2 \rangle + \langle v_2^2 \rangle - 2 \langle \mathbf{v}_1 \cdot \mathbf{v}_2 \rangle = 2 \langle v^2 \rangle \implies \langle v_{\text{rel}} \rangle = \sqrt{2} \langle v \rangle" />
            </div>
            <p>The effective speed of approach is <InlineMath math="\sqrt{2} \approx 1.414" /> times faster than the average speed, increasing collision frequency by <InlineMath math="\sqrt{2}" />!</p>

            <p>4. <strong>Exact Collision Frequency & Mean Free Path:</strong></p>
            <div className="text-center py-1 font-mono text-emerald-300">
              <InlineMath math="\nu = \sqrt{2} \pi d^2 \langle v \rangle n" />
            </div>
            <p>Since mean free path is distance divided by collisions: <InlineMath math="\lambda = \frac{\langle v \rangle \Delta t}{N_{\text{coll}}} = \frac{\langle v \rangle}{\nu}" />:</p>
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center text-sm font-bold text-emerald-300 font-mono">
              <BlockMath math="\lambda = \frac{1}{\sqrt{2} \pi d^2 n} = \frac{k_B T}{\sqrt{2} \pi d^2 P}" />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: PARAMETRIC DEPENDENCE & TRANSPORT ───────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Parametric Dependencies & Transport Phenomena
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How λ Scales with P, T, and Governs Fluid Transport
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-bold text-cyan-400 block font-mono">1. Pressure Scaling</span>
            <p className="text-white/70">At constant temperature, mean free path is inversely proportional to pressure:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="\lambda \propto \frac{1}{P} \quad (T = \text{const})" />
            </div>
            <p className="text-white/60">Doubling pressure halves the mean distance between hits.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-bold text-amber-400 block font-mono">2. Temperature Scaling</span>
            <p className="text-white/70">At constant pressure, gas expands, so separation increases linearly:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="\lambda \propto T \quad (P = \text{const})" />
            </div>
            <p className="text-white/60">Heating isobarically spreads molecules farther apart.</p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-bold text-emerald-400 block font-mono">3. Rigid Sealed Vessel</span>
            <p className="text-white/70">In a fixed container volume, density <InlineMath math="n" /> is strictly constant:</p>
            <div className="p-1.5 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="\lambda = \text{CONSTANT} \quad (V = \text{const})" />
            </div>
            <p className="text-white/60">Heating changes only collision rate, never λ!</p>
          </div>
        </div>

        {/* Qualitative Transport Link */}
        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 font-sans text-xs space-y-2">
          <strong className="text-purple-300 block font-mono text-sm">
            Qualitative Link to Molecular Transport Phenomena:
          </strong>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-white/80">
            <div>
              <strong>Diffusion (Mass Transport):</strong>
              <div className="font-mono text-purple-300 mt-0.5">
                <InlineMath math="D \sim \frac{1}{3}\langle c \rangle \lambda \propto \frac{T^{3/2}}{P}" />
              </div>
            </div>
            <div>
              <strong>Viscosity (Momentum Transport):</strong>
              <div className="font-mono text-amber-300 mt-0.5">
                <InlineMath math="\eta \sim \frac{1}{3}\rho \langle c \rangle \lambda \propto \frac{\sqrt{m T}}{d^2}" />
              </div>
            </div>
            <div>
              <strong>Thermal Conduction (Energy Transport):</strong>
              <div className="font-mono text-cyan-300 mt-0.5">
                <InlineMath math="K \sim \frac{1}{3}\rho c_v \langle c \rangle \lambda \propto \frac{c_v \sqrt{T}}{d^2 \sqrt{m}}" />
              </div>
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
          Mean Free Path & Molecular Collision Lab
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Track the golden tracer molecule as it ricochets through the cyan background gas. Adjust pressure and molecular diameter to see free paths stretch or shrink:
        </p>

        <MeanFreePathLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Scientific Applications & High Vacuum Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          High-Vacuum Physics & Dewar Thermal Flasks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. Dewar Vacuum Flasks (Thermos Bottles)</span>
            <p className="text-white/80 leading-relaxed">
              Between the double walls of a thermos flask, air pressure is evacuated to <InlineMath math="P \sim 10^{-3}\text{ Pa}" />. At this pressure, the mean free path <InlineMath math="\lambda \sim 7\text{ meters}" />! Because <InlineMath math="\lambda" /> is vastly larger than the 5 mm gap between the walls, molecules cannot transfer thermal energy by inter-molecular collisions. Conduction and convection cease completely!
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Semiconductor Cleanroom Ion Implantation</span>
            <p className="text-white/80 leading-relaxed">
              In manufacturing computer microchips, beams of boron or arsenic ions are accelerated into silicon wafers. High vacuum (<InlineMath math="P < 10^{-5}\text{ Pa}" />) ensures <InlineMath math="\lambda > 100\text{ meters}" />, guaranteeing that ions travel from source to wafer without scattering off stray gas molecules.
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
          Mean Free Path & Collision Frequency Numericals
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Atmospheric Air at STP</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Benchmark Conditions</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            Estimate the mean free path <InlineMath math="\lambda" /> and collision frequency <InlineMath math="\nu" /> of nitrogen molecules (<InlineMath math="N_2" />) in air at <InlineMath math="T = 273.15\text{ K}" /> and <InlineMath math="P = 1.013 \times 10^5\text{ Pa}" />. Assume effective molecular collision diameter <InlineMath math="d = 0.30\text{ nm} = 3.0 \times 10^{-10}\text{ m}" />. (Take <InlineMath math="k_B = 1.381 \times 10^{-23}\text{ J/K}" />, <InlineMath math="M = 0.028\text{ kg/mol}" />).
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Calculate Molecular Number Density:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="n = \frac{P}{k_B T} = \frac{1.01325 \times 10^5\text{ Pa}}{(1.38065 \times 10^{-23}\text{ J/K})(273.15\text{ K})} \approx 2.687 \times 10^{25}\text{ m}^{-3}" />
            </div>
            <p>2. <strong>Calculate Mean Free Path:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\lambda = \frac{1}{\sqrt{2} \pi d^2 n} = \frac{1}{1.4142 \times \pi \times (3.0 \times 10^{-10}\text{ m})^2 \times (2.687 \times 10^{25}\text{ m}^{-3})}" />
              <br />
              <InlineMath math="\lambda = \frac{1}{1.4142 \times 3.1416 \times 9.0 \times 10^{-20} \times 2.687 \times 10^{25}} = \frac{1}{1.0746 \times 10^7} \approx 9.30 \times 10^{-8}\text{ m} = 93.0\text{ nm}" />
            </div>
            <p>3. <strong>Calculate Average Speed & Collision Frequency:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\langle c \rangle = \sqrt{\frac{8 R T}{\pi M}} = \sqrt{\frac{8 \times 8.31446 \times 273.15}{\pi \times 0.028}} = \sqrt{\frac{18169.6}{0.08796}} = \sqrt{206555} \approx 454.5\text{ m/s}" />
              <br />
              <InlineMath math="\nu = \frac{\langle c \rangle}{\lambda} = \frac{454.5\text{ m/s}}{9.30 \times 10^{-8}\text{ m}} \approx 4.89 \times 10^9\text{ s}^{-1} \approx 4.89\text{ GHz}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Physical Check: Each molecule travels ~93 nm between hits and suffers nearly 5 billion collisions every second!
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Thermal Expansion in a Sealed Vessel</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER Concept Trap</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            An ideal gas in a rigid sealed container has a mean free path of <InlineMath math="\lambda_1 = 80\text{ nm}" /> and collision frequency <InlineMath math="\nu_1 = 5.0\text{ GHz}" /> at <InlineMath math="T_1 = 300\text{ K}" />. If the gas is heated to <InlineMath math="T_2 = 1200\text{ K}" />, determine its new mean free path <InlineMath math="\lambda_2" /> and collision frequency <InlineMath math="\nu_2" />.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Evaluate Mean Free Path in Sealed Container:</strong></p>
            <p>In a rigid, sealed container of fixed volume <InlineMath math="V" />, the number density <InlineMath math="n = N/V" /> is strictly constant. Because <InlineMath math="\lambda = \frac{1}{\sqrt{2}\pi d^2 n}" /> depends only on <InlineMath math="n" /> and <InlineMath math="d" />:</p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\lambda_2 = \lambda_1 = 80\text{ nm} \quad (\text{UNCHANGED!})" />
            </div>
            <p>2. <strong>Evaluate Collision Frequency:</strong></p>
            <p>Collision frequency <InlineMath math="\nu = \frac{\langle c \rangle}{\lambda}" />. Since <InlineMath math="\langle c \rangle \propto \sqrt{T}" /> and <InlineMath math="\lambda = \text{const}" />:</p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\frac{\nu_2}{\nu_1} = \frac{\langle c_2 \rangle}{\langle c_1 \rangle} = \sqrt{\frac{T_2}{T_1}} = \sqrt{\frac{1200}{300}} = \sqrt{4} = 2.0" />
              <br />
              <InlineMath math="\nu_2 = 2.0 \times \nu_1 = 2.0 \times 5.0\text{ GHz} = 10.0\text{ GHz}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Final Answer: Mean free path remains 80 nm, while collision frequency doubles to 10.0 GHz!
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
          Three Classic Pitfalls in Mean Free Path
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Assuming λ ∝ T in a Tank
            </span>
            <p className="text-white/70 leading-relaxed">
              Students see <InlineMath math="\lambda = \frac{k_B T}{\sqrt{2}\pi d^2 P}" /> and assume heating always increases <InlineMath math="\lambda" />. In a rigid container, <InlineMath math="P" /> increases proportionally with <InlineMath math="T" />, keeping <InlineMath math="T/P = \text{const}" />. Mean free path NEVER changes inside a closed rigid tank!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Forgetting the √2 Factor
            </span>
            <p className="text-white/70 leading-relaxed">
              Omitting the <InlineMath math="\sqrt{2}" /> relative speed correction yields an answer erroneous by 41.4%! The formula without <InlineMath math="\sqrt{2}" /> applies only if target molecules were frozen solid in space.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Number Density vs Moles
            </span>
            <p className="text-white/70 leading-relaxed">
              In <InlineMath math="\lambda = \frac{1}{\sqrt{2}\pi d^2 n}" />, <InlineMath math="n" /> is NUMBER DENSITY in molecules per m³ (<InlineMath math="\sim 10^{25}\text{ m}^{-3}" />), NOT mole count <InlineMath math="n_{\text{mol}}" />! Always verify units: <InlineMath math="n = \frac{P}{k_B T} = \frac{\rho N_A}{M}" />.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER COMPLETION & CONGRATULATIONS ─────────────────── */}
      <section className="space-y-6 pt-6 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-emerald-500/20 border border-amber-500/40 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20">
            <Crown className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-heading">
            Congratulations! You Have Mastered Kinetic Theory
          </h3>
          <p className="text-xs sm:text-sm text-white/85 font-sans max-w-2xl mx-auto leading-relaxed">
            You have journeyed from microscopic matter constitution and intermolecular Lennard-Jones forces, through the rigorous derivation of gas pressure from container-wall momentum impulse, Maxwell-Boltzmann velocity distributions, and energy equipartition across rotational and vibrational degrees of freedom, all the way to heat capacity ratios and mean free paths.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Specific Heat Capacities of Gases
            </button>
          )}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {onToggleComplete && (
              <button
                onClick={onToggleComplete}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-sans text-xs font-bold transition flex items-center justify-center gap-2 border ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold border-emerald-400 shadow-lg shadow-emerald-500/20 cursor-pointer'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-950" />
                {isCompleted ? 'Chapter 12 Completed' : 'Complete Chapter 12'}
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
