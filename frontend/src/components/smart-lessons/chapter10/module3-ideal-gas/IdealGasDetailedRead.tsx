import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Wind,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { IdealGasLab } from './IdealGasLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function IdealGasDetailedRead({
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
      {/* ── SECTION 01: PHYSICAL INTUITION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • The Ideal Gas Approximation in Statistical Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What is an Ideal Gas? Postulates and Approximations
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In reality, every gas molecule possesses a finite non-zero volume and experiences mutual attractive and repulsive intermolecular forces (van der Waals interactions). However, when a gas is at <strong>sufficiently low pressure and high temperature</strong>, the average distance between particles is vast compared to their molecular diameter, and their kinetic energy overwhelmingly exceeds any interatomic potential energy.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Under these dilute conditions, all real gases (He, Ne, N₂, O₂, H₂) converge asymptotically to a single universal model: the <strong>Ideal Gas</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Point-Like Particles</span>
            <p className="text-white/70">The volume occupied by the gas molecules themselves is negligibly small compared to the total volume of the container (<InlineMath math="V_{\text{molecules}} \ll V_{\text{container}}" />).</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Zero Intermolecular Forces</span>
            <p className="text-white/70">Molecules exert no forces of attraction or repulsion on one another, except during instantaneous, perfectly elastic collisions.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-mono font-bold text-emerald-400">Pure Kinetic Internal Energy</span>
            <p className="text-white/70">Because potential energy is zero (<InlineMath math="U_{\text{pot}} = 0" />), the total internal energy depends strictly and solely on absolute temperature: <InlineMath math="U = U(T)" />.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: EMPIRICAL GAS LAWS ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Historical Foundations: The Four Empirical Gas Laws
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Unifying Boyle, Charles, Gay-Lussac and Avogadro
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          {/* Boyle's Law */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-400 font-mono">Boyle&apos;s Law (1662) — Isothermal</span>
              <span className="font-mono text-white/50">T = const, n = const</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              At constant temperature, the absolute pressure of a fixed mass of gas is inversely proportional to its volume:
            </p>
            <div
              className="py-1 text-center font-mono text-amber-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('P \\propto \\frac{1}{V} \\implies P_1 V_1 = P_2 V_2 = \\text{constant}')
              }}
            />
            <p className="text-white/50 text-[11px]">The P-V curve is a rectangular hyperbola (isotherm).</p>
          </div>

          {/* Charles's Law */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-cyan-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-400 font-mono">Charles&apos;s Law (1787) — Isobaric</span>
              <span className="font-mono text-white/50">P = const, n = const</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature in Kelvin:
            </p>
            <div
              className="py-1 text-center font-mono text-cyan-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('V \\propto T \\implies \\frac{V_1}{T_1} = \\frac{V_2}{T_2} = \\text{constant}')
              }}
            />
            <p className="text-white/50 text-[11px]">The V-T curve is a straight line passing through absolute zero (isobar).</p>
          </div>

          {/* Gay-Lussac's Law */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-purple-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-400 font-mono">Gay-Lussac&apos;s Law (1802) — Isochoric</span>
              <span className="font-mono text-white/50">V = const, n = const</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              At constant volume, the pressure of a fixed mass of gas is directly proportional to its absolute temperature:
            </p>
            <div
              className="py-1 text-center font-mono text-purple-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('P \\propto T \\implies \\frac{P_1}{T_1} = \\frac{P_2}{T_2} = \\text{constant}')
              }}
            />
            <p className="text-white/50 text-[11px]">The P-T curve is an isochoric straight line.</p>
          </div>

          {/* Avogadro's Hypothesis */}
          <div className="p-4 rounded-xl bg-[#070D1F] border border-emerald-500/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-emerald-400 font-mono">Avogadro&apos;s Principle (1811)</span>
              <span className="font-mono text-white/50">P = const, T = const</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Equal volumes of all gases under identical conditions of temperature and pressure contain equal numbers of molecules:
            </p>
            <div
              className="py-1 text-center font-mono text-emerald-300 text-sm"
              dangerouslySetInnerHTML={{
                __html: renderMath('V \\propto n \\implies \\frac{V_1}{n_1} = \\frac{V_2}{n_2}')
              }}
            />
            <p className="text-white/50 text-[11px]">At standard temperature and pressure (STP: 0°C, 1 atm), 1 mole = 22.414 L.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: IDEAL GAS EQUATION ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Combined Equation of State
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation of PV = nRT = N k_B T
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Combining Boyle&apos;s, Charles&apos;s, and Avogadro&apos;s laws yields the master equation of state for ideal gases:
        </p>

        {/* Ideal Gas Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            The Ideal Gas Equation of State
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('P V = n R T = N k_B T')
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/70 text-left pt-2 font-mono">
            <div>
              <span className="text-amber-400 font-bold block font-sans">Macroscopic Formulation (moles):</span>
              <p>R = 8.314462 J/(mol·K)</p>
              <p>R = 0.08206 L·atm/(mol·K)</p>
              <p>R = 1.987 cal/(mol·K)</p>
            </div>
            <div>
              <span className="text-cyan-400 font-bold block font-sans">Microscopic Formulation (particles):</span>
              <p>k_B = R / N_A = 1.380649 × 10⁻²³ J/K</p>
              <p>N = n N_A (N_A = 6.02214 × 10²³ mol⁻¹)</p>
            </div>
          </div>
        </div>

        {/* Absolute Zero Origin */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Physical Definition of Absolute Zero (0 Kelvin)
          </span>
          <p className="text-white/70 leading-relaxed">
            If we plot the pressure of different constant-volume gas thermometers (<span className="font-mono text-amber-300">P</span> vs <span className="font-mono text-amber-300">t</span> in °C) for various gases (oxygen, nitrogen, hydrogen, helium), every single straight line extrapolates backwards to intersect the zero-pressure axis (<span className="font-mono text-amber-300">P = 0</span>) at the exact same temperature: <strong>-273.15°C</strong>! This universal convergence temperature defines <strong>0 K (Absolute Zero)</strong>. It is the absolute thermodynamic lower bound where translational kinetic energy of classical particles ceases.
          </p>
        </div>
      </section>

      {/* ── SECTION 04: INTERACTIVE LAB ────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          P-V-T Chamber &amp; Dynamic Indicator Diagram
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Manipulate volume, temperature, and moles inside the piston chamber. Watch the state point trace out isothermal hyperbolas and observe real-time pressure readouts.
        </p>

        <IdealGasLab />
      </section>

      {/* ── SECTION 05: SOLVED EXAMPLES ────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Worked Instructional Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions (IISER IAT Standards)
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Isobaric Gas Expansion &amp; Thermodynamic Work
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              State Equations
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A frictionless piston encloses 3.0 moles of ideal helium gas at an initial temperature of 27.0°C under a constant external atmospheric pressure of <span className="font-mono text-amber-300">1.013 × 10⁵ Pa</span>. The gas is heated slowly until its volume doubles. Find: (a) the final temperature of the gas, and (b) the work done by the gas during expansion.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Convert initial temperature to Kelvin</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_1 = 27.0 + 273.15 = 300.15\\text{ K} \\approx 300.0\\text{ K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply Charles&apos;s Law for volume doubling (V₂ = 2 V₁)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{V_1}{T_1} = \\frac{V_2}{T_2} \\implies T_2 = T_1 \\left( \\frac{V_2}{V_1} \\right) = 300.0\\text{ K} \\times \\left( \\frac{2 V_1}{V_1} \\right) = 300.0\\text{ K} \\times 2 = \\mathbf{600.0\\text{ K}} = \\mathbf{326.85^\\circ\\text{C}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate work done W = P ΔV</span>
            <p className="text-white/70 font-sans">From ideal gas law: P ΔV = n R ΔT</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = n R (T_2 - T_1) = 3.0\\text{ mol} \\times 8.314\\text{ J/(mol·K)} \\times (600.0 - 300.0\\text{ K})') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('W = 3.0 \\times 8.314 \\times 300.0 = \\mathbf{7,482.6\\text{ J} \\approx 7.48\\text{ kJ}}') }} />
          </div>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Rigid Tank Pressure Rise (Isochoric)
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Gay-Lussac
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A rigid, non-expanding sealed steel canister holds nitrogen gas at a gauge pressure of <span className="font-mono text-amber-300">2.50 × 10⁵ Pa</span> when the ambient temperature is 20.0°C. If the canister is engulfed in a fire reaching 450.0°C, what is the new gauge pressure inside? (Standard atmospheric pressure <span className="font-mono text-amber-300">P_atm = 1.01 × 10⁵ Pa</span>).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Convert gauge pressures and temperatures to absolute</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{1, \\text{abs}} = P_{\\text{gauge}} + P_{\\text{atm}} = 2.50 \\times 10^5 + 1.01 \\times 10^5 = 3.51 \\times 10^5\\text{ Pa}') }} />
            <p className="text-white/70">T₁ = 20.0 + 273.15 = 293.15 K</p>
            <p className="text-white/70">T₂ = 450.0 + 273.15 = 723.15 K</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply Gay-Lussac&apos;s Law (V = constant)</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies P_{2, \\text{abs}} = P_{1, \\text{abs}} \\times \\left( \\frac{T_2}{T_1} \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{2, \\text{abs}} = (3.51 \\times 10^5\\text{ Pa}) \\times \\left( \\frac{723.15\\text{ K}}{293.15\\text{ K}} \\right) = \\mathbf{8.658 \\times 10^5\\text{ Pa}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate new gauge pressure</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P_{2, \\text{gauge}} = P_{2, \\text{abs}} - P_{\\text{atm}} = 8.658 \\times 10^5 - 1.01 \\times 10^5 = \\mathbf{7.648 \\times 10^5\\text{ Pa} \\approx 7.65\\text{ bar}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Density of an Ideal Gas
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Equation of State
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Derive the formula for gas density <span className="font-mono text-amber-300">ρ</span> in terms of pressure, molar mass <span className="font-mono text-amber-300">M</span>, and temperature. Hence, find the density of dry air (<span className="font-mono text-amber-300">M = 28.97 g/mol</span>) at standard atmospheric pressure (<span className="font-mono text-amber-300">1.013 × 10⁵ Pa</span>) and room temperature (25.0°C).
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Express moles in terms of mass m and molar mass M</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('n = \\frac{m}{M} \\implies P V = \\left( \\frac{m}{M} \\right) R T \\implies \\rho = \\frac{m}{V} = \\frac{P M}{R T}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Substitute numerical values</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('P = 1.01325 \\times 10^5\\text{ Pa}, \\quad M = 28.97 \\times 10^{-3}\\text{ kg/mol}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T = 25.0 + 273.15 = 298.15\\text{ K}, \\quad R = 8.314\\text{ J/(mol·K)}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\rho = \\frac{P M}{R T} = \\frac{(1.01325 \\times 10^5\\text{ Pa})(0.02897\\text{ kg/mol})}{(8.314\\text{ J/(mol·K)})(298.15\\text{ K})} = \\mathbf{1.184\\text{ kg/m}^3}') }} />
          </div>
        </div>
      </section>

      {/* ── SECTION 06: MISCONCEPTIONS ─────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Common Misconceptions &amp; IISER IAT Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Exam Traps in Gas Laws
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Using Celsius in PV = nRT</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              If temperature increases from 20°C to 40°C, the temperature does <strong>NOT</strong> double! In absolute Kelvin, it increases from 293.15 K to 313.15 K—a modest 6.8% increase! Always convert temperatures to Kelvin before applying gas law ratios.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Believing Real Gas Volume Drops to Zero at 0 K</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              While the ideal gas equation extrapolates <span className="font-mono text-red-300">V \to 0</span> at 0 K, real gases liquefy and then solidify long before reaching absolute zero. Real molecules possess finite excluded volume (<span className="font-mono text-amber-300">b</span> in the van der Waals equation).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: SUMMARY TABLE ──────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Module Synthesis
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Summary of Thermodynamic Paths for Ideal Gases
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]/60 font-sans text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 font-mono text-amber-400">
                <th className="p-3">Process Name</th>
                <th className="p-3">Constant Variable</th>
                <th className="p-3">Governing Law</th>
                <th className="p-3">Mathematical Relation</th>
                <th className="p-3">Work Done (W)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-mono">
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Isothermal</td>
                <td className="p-3">T = constant</td>
                <td className="p-3 font-sans">Boyle&apos;s Law</td>
                <td className="p-3 text-amber-300"><InlineMath math="P_1 V_1 = P_2 V_2" /></td>
                <td className="p-3 text-cyan-300"><InlineMath math="n R T \ln(V_2 / V_1)" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Isobaric</td>
                <td className="p-3">P = constant</td>
                <td className="p-3 font-sans">Charles&apos;s Law</td>
                <td className="p-3 text-amber-300"><InlineMath math="\frac{V_1}{T_1} = \frac{V_2}{T_2}" /></td>
                <td className="p-3 text-cyan-300"><InlineMath math="P (V_2 - V_1) = n R \Delta T" /></td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Isochoric</td>
                <td className="p-3">V = constant</td>
                <td className="p-3 font-sans">Gay-Lussac&apos;s Law</td>
                <td className="p-3 text-amber-300"><InlineMath math="\frac{P_1}{T_1} = \frac{P_2}{T_2}" /></td>
                <td className="p-3 text-purple-300">0 J</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">General State</td>
                <td className="p-3">n = constant</td>
                <td className="p-3 font-sans">Combined Gas Law</td>
                <td className="p-3 text-amber-300"><InlineMath math="\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}" /></td>
                <td className="p-3 text-white/60">Path dependent</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ── NAVIGATION & COMPLETION FOOTER ─────────────────────────────────── */}
      <footer className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-heading">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleComplete}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Module 03 Completed' : 'Mark Module 03 Complete'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {hasPrevConcept && (
            <button
              onClick={onPrevConcept}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold border border-white/10 transition-all cursor-pointer"
            >
              Previous Module
            </button>
          )}
          {hasNextConcept && (
            <button
              onClick={onNextConcept}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs sm:text-sm font-bold shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            >
              <span>Next: Thermal Expansion &amp; Thermal Stress</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
