import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Compass,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';
import { MaxwellBoltzmannLab } from './MaxwellBoltzmannLab';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function MolecularSpeedsDetailedRead({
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
      q: 'Why is the root-mean-square speed c_rms always strictly greater than the average speed ⟨c⟩?',
      a: 'This is a mathematical property of any non-uniform distribution (Cauchy-Schwarz inequality). Squaring values gives greater weight to high-speed molecules. Since molecular speeds are dispersed from 0 to several thousand m/s, the mean of the squares ⟨c²⟩ is strictly greater than the square of the mean ⟨c⟩², so c_rms = √(⟨c²⟩) > ⟨c⟩.'
    },
    {
      q: 'Why is the speed of sound in an ideal gas strictly less than the RMS molecular speed?',
      a: 'The speed of sound is given by the Laplace formula v_sound = √(γ R T / M). Comparing this to c_rms = √(3 R T / M) reveals that v_sound / c_rms = √(γ / 3). For diatomic air (γ = 1.40), √(1.40 / 3) ≈ 0.683. Sound is a collective acoustic disturbance propagated through molecular collisions; sound cannot travel faster than the individual molecules that carry it!'
    },
    {
      q: 'How does Graham’s Law of Effusion separate isotopes of Uranium (U-235 vs U-238)?',
      a: 'When uranium is converted into gaseous uranium hexafluoride (UF6), the lighter ²³⁵UF6 (M = 349 g/mol) moves slightly faster than the heavier ²³⁸UF6 (M = 352 g/mol). The ratio of their effusion speeds through a porous membrane is √(352 / 349) ≈ 1.0043. Cascading this tiny 0.43% enrichment through thousands of centrifuge stages yields weapons-grade or reactor-grade fuel.'
    }
  ];

  return (
    <article className="w-full mx-auto box-border space-y-8 sm:space-y-12 pb-16 font-heading">
      {/* ── SECTION 01: PHYSICAL INTUITION ───────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Physical Intuition: The Spectrum of Velocities
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Not All Gas Molecules Travel at the Same Speed
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When we calculate that nitrogen molecules in room air have an average speed of approximately <InlineMath math="500\text{ m/s}" />, does this mean that every single nitrogen molecule is moving at 500 m/s? <strong>Absolutely not!</strong>
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In any macroscopic gas, molecules undergo billions of chaotic collisions per second. In some collisions, a molecule is struck from behind and accelerated to tremendous speeds exceeding <InlineMath math="2000\text{ m/s}" />; in other glancing collisions, a molecule loses almost all its momentum and briefly crawls at a few <InlineMath math="\text{m/s}" />. Rather than a single uniform speed, thermal chaos produces a stable, beautifully sculpted continuous probability distribution: the <strong>Maxwell-Boltzmann distribution</strong>.
        </p>
      </section>

      {/* ── SECTION 02: THE THREE CHARACTERISTIC SPEEDS ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Fundamental Definitions: The Three Characteristic Speeds
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Root-Mean-Square, Average, and Most Probable Speeds
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="font-bold text-cyan-400 block font-mono text-sm">1. Root-Mean-Square (c_rms)</span>
            <p className="text-white/70">The square root of the average squared speed. Directly dictates thermodynamic pressure and kinetic energy:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="c_{\text{rms}} = \sqrt{\frac{3 R T}{M}} = \sqrt{\frac{3 k_B T}{m}}" />
            </div>
            <p className="text-white/60">Numerical factor: <InlineMath math="\sqrt{3} \approx 1.732" /></p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="font-bold text-amber-400 block font-mono text-sm">2. Average / Mean Speed (⟨c⟩)</span>
            <p className="text-white/70">The simple arithmetic mean of all molecular speeds, governing collision rates and molecular transport:</p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="\langle c \rangle = \sqrt{\frac{8 R T}{\pi M}} = \sqrt{\frac{8 k_B T}{\pi m}}" />
            </div>
            <p className="text-white/60">Numerical factor: <InlineMath math="\sqrt{8/\pi} \approx 1.596" /></p>
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-2">
            <span className="font-bold text-emerald-400 block font-mono text-sm">3. Most Probable Speed (c_mp)</span>
            <p className="text-white/70">The speed possessed by the greatest fraction of molecules (peak of the distribution curve):</p>
            <div className="p-2 rounded bg-black/40 font-mono text-emerald-300 text-center">
              <InlineMath math="c_{\text{mp}} = \sqrt{\frac{2 R T}{M}} = \sqrt{\frac{2 k_B T}{m}}" />
            </div>
            <p className="text-white/60">Numerical factor: <InlineMath math="\sqrt{2} \approx 1.414" /></p>
          </div>
        </div>

        {/* Speed Ordering Highlight */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-cyan-500/10 border border-amber-500/30 font-mono text-center space-y-2">
          <span className="text-xs text-white/60 block font-heading uppercase tracking-wider">
            Universal IISER Speed Hierarchy Ratio:
          </span>
          <div className="text-sm sm:text-base font-bold text-amber-300">
            <InlineMath math="c_{\text{mp}} : \langle c \rangle : c_{\text{rms}} = \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3} \approx 1.000 : 1.128 : 1.225" />
          </div>
          <p className="text-xs text-white/80 font-sans">
            Always strictly ordered: <InlineMath math="c_{\text{mp}} < \langle c \rangle < c_{\text{rms}}" />. (Memory key: <strong>P-A-R</strong> in reverse alphabetical order: Probable &lt; Average &lt; RMS!).
          </p>
        </div>
      </section>

      {/* ── SECTION 03: MAXWELL-BOLTZMANN DISTRIBUTION ───────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Maxwell-Boltzmann Distribution Function
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Mathematical Architecture of the Speed Curve
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In 1859, James Clerk Maxwell derived the probability density function <InlineMath math="f(c)" /> governing molecular speeds in thermal equilibrium:
        </p>

        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3 text-xs sm:text-sm">
          <div className="text-center py-2">
            <BlockMath math="f(c) = 4 \pi \left( \frac{M}{2 \pi R T} \right)^{3/2} c^2 \exp\left( -\frac{M c^2}{2 R T} \right)" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-white/80">
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-amber-300 block font-mono">1. Geometric Phase-Space Factor (c²):</strong>
              <p>The surface area of a spherical shell of radius <InlineMath math="c" /> in 3D velocity space is <InlineMath math="4\pi c^2" />. As <InlineMath math="c \to 0" />, the probability vanishes parabolically because there is virtually zero phase volume near zero speed.</p>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <strong className="text-cyan-300 block font-mono">2. Boltzmann Exponential Cutoff (exp(-E/kBT)):</strong>
              <p>As <InlineMath math="c" /> becomes very large, the kinetic energy <InlineMath math="E = \frac{1}{2}m c^2" /> becomes enormous. The Boltzmann factor <InlineMath math="\exp(-m c^2 / 2 k_B T)" /> suppresses the probability exponentially, creating an asymptotic high-speed tail.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 04: DERIVATION OF PEAK SPEED ─────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Mathematical Derivation: Finding Most Probable Speed
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Calculus Optimization: Setting df/dc = 0
        </h2>

        <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 font-sans space-y-3 text-xs sm:text-sm text-white/80">
          <p className="leading-relaxed">
            To find the peak of the Maxwell distribution (the most probable speed <InlineMath math="c_{\text{mp}}" />), we take the first derivative of <InlineMath math="f(c)" /> with respect to <InlineMath math="c" /> and set it to zero:
          </p>
          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2">
            <p>1. Differentiating <InlineMath math="f(c) = A \cdot c^2 e^{-\beta c^2}" /> where <InlineMath math="\beta = \frac{M}{2 R T}" />:</p>
            <div className="text-center py-1 font-mono text-cyan-300">
              <InlineMath math="\frac{df}{dc} = A \left[ 2 c e^{-\beta c^2} + c^2 (-2 \beta c) e^{-\beta c^2} \right] = A c e^{-\beta c^2} \left[ 2 - 2 \beta c^2 \right] = 0" />
            </div>
            <p>2. Setting the bracketed term to zero (<InlineMath math="c \ne 0" />):</p>
            <div className="text-center py-1 font-mono text-amber-300">
              <InlineMath math="2 - 2 \beta c_{\text{mp}}^2 = 0 \implies c_{\text{mp}}^2 = \frac{1}{\beta} = \frac{2 R T}{M}" />
            </div>
            <p>3. Taking the square root:</p>
            <div className="text-center py-1 font-mono text-emerald-300 text-sm font-bold">
              <InlineMath math="c_{\text{mp}} = \sqrt{\frac{2 R T}{M}} = \sqrt{\frac{2 k_B T}{m}}" />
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
          Maxwell-Boltzmann Speed Distribution Explorer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Toggle between hydrogen, helium, nitrogen, oxygen, and carbon dioxide. Sweep temperature from 100 K to 1200 K to watch the peak flatten and shift rightward, and compare against planetary escape velocities:
        </p>

        <MaxwellBoltzmannLab />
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
          Why Does the Moon Have No Atmosphere While Earth Has Air?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">1. The Jeans Atmospheric Escape Threshold</span>
            <p className="text-white/80 leading-relaxed">
              For a planet or moon to retain an atmospheric gas over astronomical timescales (~4.5 billion years), the escape velocity <InlineMath math="v_e = \sqrt{2GM/R}" /> must satisfy the empirical criterion:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-cyan-300 text-center">
              <InlineMath math="v_e \ge 6 \times c_{\text{rms}}" />
            </div>
            <p className="text-white/70">On the Moon, <InlineMath math="v_e = 2.38\text{ km/s}" />. At lunar daytime temperatures (370 K), even heavy gases like <InlineMath math="N_2" /> and <InlineMath math="O_2" /> have significant high-speed tails exceeding <InlineMath math="v_e" />, leaking completely into outer space!</p>
          </div>

          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">2. Graham’s Law of Gaseous Effusion</span>
            <p className="text-white/80 leading-relaxed">
              The rate of gas escape through a pinhole into a vacuum is proportional to the average speed <InlineMath math="\langle c \rangle" />. Therefore, effusion rate <InlineMath math="r" /> is inversely proportional to the square root of molar mass:
            </p>
            <div className="p-2 rounded bg-black/40 font-mono text-amber-300 text-center">
              <InlineMath math="\frac{r_1}{r_2} = \sqrt{\frac{M_2}{M_1}} = \sqrt{\frac{\rho_2}{\rho_1}}" />
            </div>
            <p className="text-white/70">Hydrogen effuses <InlineMath math="\sqrt{32/2} = 4" /> times faster than oxygen!</p>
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
          Mastering Speed Ratios & Effusion Calculations
        </h2>

        {/* Problem 1 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 01 • Speed Matching Between Distinct Gases</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">IISER IAT Classic</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            At what temperature will the root-mean-square speed of oxygen molecules (<InlineMath math="O_2" />, <InlineMath math="M = 32\text{ g/mol}" />) equal the most probable speed of helium atoms (<InlineMath math="He" />, <InlineMath math="M = 4\text{ g/mol}" />) at <InlineMath math="T_1 = 300\text{ K}" />?
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Write Formulas for Both Speeds:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="c_{\text{rms}}(O_2) = \sqrt{\frac{3 R T_2}{M_{O_2}}}, \quad c_{\text{mp}}(He) = \sqrt{\frac{2 R T_1}{M_{He}}}" />
            </div>
            <p>2. <strong>Equate and Square Both Sides:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\frac{3 R T_2}{M_{O_2}} = \frac{2 R T_1}{M_{He}} \implies \frac{3 T_2}{32} = \frac{2 (300)}{4}" />
            </div>
            <p>3. <strong>Solve for T_2:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="\frac{3 T_2}{32} = 150 \implies T_2 = \frac{150 \times 32}{3} = 50 \times 32 = 1600\text{ K}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Final Answer: Oxygen must be heated to 1600 K (1326.85°C) for its RMS speed to match the most probable speed of helium at room temperature!
            </span>
          </div>
        </div>

        {/* Problem 2 */}
        <div className="p-5 rounded-xl bg-[#090D22] border border-white/10 font-sans space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Example 02 • Gas Effusion Time Ratio</span>
            <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Graham's Law Application</span>
          </div>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            It takes <InlineMath math="t_1 = 30\text{ s}" /> for a certain volume of an unknown gas to effuse through a pinhole under constant pressure and temperature. Under identical conditions, the same volume of oxygen (<InlineMath math="O_2" />, <InlineMath math="M = 32\text{ g/mol}" />) takes <InlineMath math="t_2 = 20\text{ s}" /> to effuse. Calculate the molar mass of the unknown gas.
          </p>
          <div className="p-4 rounded-lg bg-black/40 border border-white/5 space-y-2 text-xs text-white/80">
            <strong className="text-emerald-400 block font-mono">Step-by-Step Solution:</strong>
            <p>1. <strong>Relation Between Effusion Time and Rate:</strong></p>
            <p>Effusion rate <InlineMath math="r = V/t" />, so effusion time <InlineMath math="t \propto 1/r \propto \sqrt{M}" />:</p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\frac{t_1}{t_2} = \sqrt{\frac{M_1}{M_2}}" />
            </div>
            <p>2. <strong>Substitute Values:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-cyan-300">
              <InlineMath math="\frac{30\text{ s}}{20\text{ s}} = 1.5 = \sqrt{\frac{M_1}{32\text{ g/mol}}}" />
            </div>
            <p>3. <strong>Square Both Sides:</strong></p>
            <div className="p-2 rounded bg-black/60 font-mono text-amber-300">
              <InlineMath math="1.5^2 = 2.25 = \frac{M_1}{32} \implies M_1 = 2.25 \times 32 = 72.0\text{ g/mol}" />
            </div>
            <span className="text-emerald-400 font-bold block">
              Final Answer: The molar mass of the unknown gas is 72.0 g/mol (such as gaseous pentane, C5H12).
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
          Three Classic Pitfalls in Molecular Speeds
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 1: Confusing 2, 8/π, and 3
            </span>
            <p className="text-white/70 leading-relaxed">
              Remember the coefficients under the square root: Most Probable has <InlineMath math="2" />, Mean has <InlineMath math="8/\pi \approx 2.55" />, RMS has <InlineMath math="3" />. Never use factor 3 for average speed!
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 2: Temperature Scaling Error
            </span>
            <p className="text-white/70 leading-relaxed">
              If temperature increases fourfold (e.g. 300 K to 1200 K), molecular speeds do NOT quadruple! Speeds scale as <InlineMath math="\sqrt{T}" />, so speeds increase by only a factor of <InlineMath math="\sqrt{4} = 2" />.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
            <span className="font-bold text-rose-400 font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Trap 3: Direct Velocity Averaging
            </span>
            <p className="text-white/70 leading-relaxed">
              The average <em>vector velocity</em> of an isotropic gas in a closed container is strictly zero: <InlineMath math="\langle \mathbf{v} \rangle = 0" /> (otherwise the gas would have bulk motion). Average <em>scalar speed</em> <InlineMath math="\langle c \rangle" /> is strictly non-zero!
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: CHAPTER SUMMARY & NAVIGATION ─────────────────────────── */}
      <section className="space-y-6 pt-4 border-t border-white/10">
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-cyan-500/10 to-transparent border border-amber-500/20 space-y-4">
          <h3 className="text-xl font-extrabold text-white font-heading">
            Module 04 Key Takeaway Synthesis
          </h3>
          <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">
            Molecular speeds follow the Maxwell-Boltzmann distribution, governed by the universal hierarchy <InlineMath math="c_{\text{mp}} < \langle c \rangle < c_{\text{rms}}" /> with ratio <InlineMath math="\sqrt{2} : \sqrt{8/\pi} : \sqrt{3} \approx 1 : 1.128 : 1.225" />. Speeds scale proportionally with <InlineMath math="\sqrt{T}" /> and inversely with <InlineMath math="\sqrt{M}" />.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-sans text-xs font-bold transition flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
            >
              ← Previous: Kinetic Theory & Pressure Derivation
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
                Next: Law of Equipartition of Energy
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
