import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Flame,
  Layers,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { ThermalEquilibriumLab } from './ThermalEquilibriumLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function TemperatureHeatDetailedRead({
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
            Section 01 • Microscopic Origin of Temperature &amp; Thermal Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What is Temperature? Statistical Motion in Classical Mechanics
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          To our daily senses, temperature feels like subjective &quot;hotness&quot; or &quot;coldness.&quot; In classical thermodynamics, <strong>temperature is the fundamental intensive state variable that determines whether two systems are in thermal equilibrium and dictates the direction of spontaneous heat transfer</strong>.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          At the microscopic level for a classical point-mass ideal gas, temperature is directly proportional to the average translational kinetic energy per particle (<InlineMath math="\langle E_k \rangle_{\text{trans}} = \frac{3}{2} k_B T" />). However, in condensed matter (solids and liquids) and polyatomic gases, internal energy is also stored in intermolecular potential energy wells, molecular rotations, and lattice vibrations. Universally across all physical matter, statistical thermodynamics defines absolute temperature via the fundamental entropy-energy conjugate relation:
        </p>
        <div
          className="overflow-x-auto py-2 text-center text-amber-300 font-mono"
          dangerouslySetInnerHTML={{
            __html: renderMath('T = \\left( \\frac{\\partial U}{\\partial S} \\right)_{V, N} \\quad \\iff \\quad \\frac{1}{T} = \\left( \\frac{\\partial S}{\\partial U} \\right)_{V, N}')
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Molecular Agitation</span>
            <p className="text-white/70">In room-temperature air (300 K), nitrogen molecules zip about randomly at an average root-mean-square speed of ~517 m/s (nearly 1,860 km/h), constantly colliding and transferring momentum.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Distinction from Internal Energy</span>
            <p className="text-white/70">A tiny drop of boiling water at 100°C has a higher temperature than an iceberg at 0°C. However, the gigantic iceberg contains vastly more total internal thermal energy due to its enormous mass.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Direction of Heat Flow</span>
            <p className="text-white/70">Heat flows spontaneously from a region of higher temperature to lower temperature, regardless of the relative sizes, densities, or heat capacities of the interacting bodies.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL FORMULATION ───────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Mathematical Foundation: Kinetic Definition of Temperature
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Translational Kinetic Energy &amp; The Boltzmann Constant
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          From the classical kinetic theory of point-mass ideal gases, pressure originates from the elastic collisions of molecules with container walls. Equating the macroscopic equation of state <InlineMath math="P V = n R T" /> to the kinetic expression <InlineMath math="P V = \frac{1}{3} N m \langle v^2 \rangle" /> gives the exact formula for translational kinetic energy:
        </p>

        {/* Kinetic Energy Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Mean Translational Kinetic Energy per Molecule (Ideal Gas Only)
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\langle E_k \\rangle_{\\text{trans}} = \\frac{1}{2} m \\langle v^2 \\rangle = \\frac{3}{2} k_B T')
            }}
          />
          <p className="text-xs text-white/60 font-sans">
            where <InlineMath math="k_B = 1.380649 \times 10^{-23}\text{ J/K}" /> is Boltzmann&apos;s constant and <InlineMath math="T" /> is absolute temperature in Kelvin.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-white/80 font-sans space-y-1">
          <span className="font-bold text-amber-400 block font-heading">Important Conceptual Boundary (IISER IAT Critical):</span>
          <p>
            The relationship <InlineMath math="\langle E_k \rangle_{\text{trans}} = \frac{3}{2} k_B T" /> applies strictly to classical point-mass particles possessing 3 translational degrees of freedom (e.g. monatomic gases He, Ne, Ar).
          </p>
          <p>
            In diatomic or polyatomic gases, molecules also possess rotational and vibrational degrees of freedom. In liquids and solids, particles are bound in deep intermolecular potential energy wells, so total internal energy <InlineMath math="U" /> includes both kinetic vibration and potential bonding energy. Therefore, equating temperature solely to translational kinetic energy is a special-case idealization of dilute point-mass gases, not a universal definition of temperature.
          </p>
        </div>

        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Notice that for a given temperature, the mean kinetic energy is identical for all ideal gas molecules, regardless of their atomic mass! A heavy xenon atom (131 u) has exactly the same average kinetic energy as a light helium atom (4 u) at the same temperature. Consequently, lighter particles must move at higher speeds:
        </p>

        <div
          className="overflow-x-auto py-2 text-center"
          dangerouslySetInnerHTML={{
            __html: renderMath('v_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}} = \\sqrt{\\frac{3 R T}{M}}')
          }}
        />
      </section>

      {/* ── SECTION 03: HEAT VS INTERNAL ENERGY ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • Heat, Internal Energy and the Zeroth Law
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Thermal Equilibrium &amp; The Zeroth Law of Thermodynamics
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Two macroscopic systems in thermal contact are said to be in <strong>thermal equilibrium</strong> if there is no net exchange of thermal energy between them, and their macroscopic thermodynamic coordinates (pressure, volume, temperature) remain invariant with time.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#120F08] to-[#0A0D1F] border border-amber-500/20 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Layers className="w-4 h-4" />
            <span>The Zeroth Law of Thermodynamics (R.H. Fowler, 1931)</span>
          </div>
          <p className="text-sm text-white/90 leading-relaxed font-sans italic border-l-2 border-amber-500 pl-3">
            &quot;If two thermodynamic systems A and B are each separately in thermal equilibrium with a third system C, then system A and system B are also in thermal equilibrium with each other.&quot;
          </p>
          <p className="text-xs text-white/70 font-sans">
            While this law seems intuitive, it is an independent physical axiom that cannot be deduced from the First or Second Laws. The Zeroth Law establishes that there exists a scalar state variable called <strong>temperature</strong>. System C acts as a thermometer: if C reads the same temperature for A and B, then when A and B touch, no heat flows!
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
          Thermal Equilibrium Simulation &amp; Relaxation
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Experiment with heat capacity differences, material specific heats, and observe how energy flows until a shared equilibrium temperature is reached.
        </p>

        <ThermalEquilibriumLab />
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
              Example 01 • Two-Body Thermal Equilibrium
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Energy Conservation
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A 500 g block of copper (<InlineMath math="c_{\text{Cu}} = 390\text{ J/(kg}\cdot\text{K)}" />) at 120°C is placed in thermal contact with 1.0 kg of aluminum (<InlineMath math="c_{\text{Al}} = 900\text{ J/(kg}\cdot\text{K)}" />) at 20°C inside a perfectly insulated enclosure. Calculate the final equilibrium temperature and the total thermal energy transferred.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute individual thermal heat capacities</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{\\text{Cu}} = m_{\\text{Cu}} c_{\\text{Cu}} = (0.500\\text{ kg})(390\\text{ J/(kg·K)}) = 195.0\\text{ J/K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{\\text{Al}} = m_{\\text{Al}} c_{\\text{Al}} = (1.000\\text{ kg})(900\\text{ J/(kg·K)}) = 900.0\\text{ J/K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply thermal energy conservation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{lost}} = Q_{\\text{gained}} \\implies C_{\\text{Cu}} (T_{\\text{Cu}} - T_f) = C_{\\text{Al}} (T_f - T_{\\text{Al}})') }} />
            <p className="text-white/70">195.0 × (120 - T_f) = 900.0 × (T_f - 20)</p>
            <p className="text-white/70">23,400 - 195.0 T_f = 900.0 T_f - 18,000</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('1095.0 T_f = 41400 \\implies T_f = \\frac{41400}{1095.0} = \\mathbf{37.81^\\circ\\text{C}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate energy transferred Q</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q = C_{\\text{Cu}} (120 - 37.81) = 195.0 \\times 82.19 = \\mathbf{16027\\text{ J} \\approx 16.03\\text{ kJ}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Notice how the equilibrium temperature (37.81°C) is much closer to aluminum&apos;s initial temperature (20°C) than copper&apos;s (120°C). This is because aluminum&apos;s heat capacity is 4.6 times larger!
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Microscopic Molecular Speed &amp; Temperature
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Kinetic Theory
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Find the root-mean-square speed <InlineMath math="v_{\text{rms}}" /> of oxygen molecules (O₂, molar mass <InlineMath math="M = 32.0 \times 10^{-3}\text{ kg/mol}" />) at 27.0°C. At what temperature would helium atoms (<InlineMath math="M = 4.0 \times 10^{-3}\text{ kg/mol}" />) have the exact same <InlineMath math="v_{\text{rms}}" />?
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Convert temperature to absolute Kelvin</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_{\\text{O}_2} = 27.0 + 273.15 = 300.15\\text{ K} \\approx 300.0\\text{ K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate rms velocity of oxygen</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('v_{\\text{rms}} = \\sqrt{\\frac{3 R T}{M}} = \\sqrt{\\frac{3 \\times 8.314 \\times 300}{0.032}} = \\mathbf{483.56\\text{ m/s}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Equate speeds to determine helium temperature</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{3 R T_{\\text{He}}}{M_{\\text{He}}} = \\frac{3 R T_{\\text{O}_2}}{M_{\\text{O}_2}} \\implies T_{\\text{He}} = T_{\\text{O}_2} \\left( \\frac{M_{\\text{He}}}{M_{\\text{O}_2}} \\right)') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_{\\text{He}} = 300\\text{ K} \\times \\left( \\frac{4.0}{32.0} \\right) = 300 \\times \\frac{1}{8} = \\mathbf{37.5\\text{ K}} = \\mathbf{-235.65^\\circ\\text{C}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Because helium atoms are 8 times lighter than oxygen molecules, helium requires an extremely low temperature of 37.5 K to slow its thermal velocity down to that of room-temperature oxygen.
          </p>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • The Zeroth Law as a Transitive Calibration Principle
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Axiomatic Foundation
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A constant-volume gas thermometer C reads a pressure of 1.250 atm when in thermal equilibrium with System A, and 1.250 atm when in thermal equilibrium with System B. System A consists of 10.0 moles of neon at 2.00 atm in a 123.1 L vessel (<span className="font-mono text-amber-300">T_A = 300.0 K</span>), and System B consists of 25.0 moles of argon at 5.00 atm in a 123.1 L vessel (<span className="font-mono text-amber-300">T_B = 300.0 K</span>). Prove via the Zeroth Law whether A and B are in thermal equilibrium, verify their state temperatures numerically, and determine whether any net heat will flow if A and B are placed in thermal contact.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Verify thermodynamic temperatures of A and B using the ideal gas equation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_A = \\frac{P_A V_A}{n_A R} = \\frac{(2.00\\text{ atm})(123.1\\text{ L})}{(10.0\\text{ mol})(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))} = \\mathbf{300.0\\text{ K}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_B = \\frac{P_B V_B}{n_B R} = \\frac{(5.00\\text{ atm})(123.1\\text{ L})}{(25.0\\text{ mol})(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))} = \\mathbf{300.0\\text{ K}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply the Zeroth Law of Thermodynamics via Thermometer C</span>
            <p>Thermometer C records the exact same reference pressure (1.250 atm) in both interactions, confirming:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_A = T_C = 300.0\\text{ K} \\quad \\text{and} \\quad T_B = T_C = 300.0\\text{ K} \\implies T_A = T_B') }} />
            <p>Both systems possess the exact same thermodynamic temperature (300.0 K).</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Evaluate heat flux between A and B</span>
            <p className="text-emerald-300 font-sans">Net heat transfer dQ/dt = 0 when A and B touch directly.</p>
            <p className="text-white/70 font-sans">Even though System B has 2.5× higher pressure (5.00 vs 2.00 atm) and 2.5× more particles (25.0 vs 10.0 mol),</p>
            <p className="text-amber-300 font-sans font-bold">No net heat transfer will occur because heat flow depends strictly on temperature difference (ΔT = 0), not on pressure (ΔP) or total internal energy (U).</p>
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
          What Students Often Get Wrong in Competitive Exams
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;Heat is Stored in a Hot Object&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> A body does <em>not</em> contain heat. It contains <strong>internal thermal energy</strong> (the sum of kinetic and potential energies of its microscopic constituents). Heat (<span className="font-mono text-amber-300">Q</span>) is energy <em>in transit</em> across a boundary driven solely by a temperature gradient. Speaking of the &quot;heat in a body&quot; is as physically meaningless as speaking of the &quot;work in a body.&quot;
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Confusing Temperature with Heat Capacity</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Two bodies with the same temperature can store drastically different amounts of thermal energy. Adding 1000 J of heat to 10 g of lead raises its temperature by ~78°C, while adding 1000 J to 10 g of water raises its temperature by only ~24°C! Never assume that equal heat input produces equal temperature changes.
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
          Key Concepts at a Glance
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]/60 font-sans text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 font-mono text-amber-400">
                <th className="p-3">Physical Concept</th>
                <th className="p-3">Governing Formula</th>
                <th className="p-3">SI Unit</th>
                <th className="p-3">Physical Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-semibold text-white">Temperature (T)</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="\langle E_k \rangle_{\text{trans}} = \frac{3}{2} k_B T" /></td>
                <td className="p-3 font-mono">Kelvin (K)</td>
                <td className="p-3">Intensive measure of mean molecular translational kinetic energy.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Heat (Q)</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="Q = m c \Delta T" /></td>
                <td className="p-3 font-mono">Joule (J)</td>
                <td className="p-3">Thermal energy in transit across a boundary due to <InlineMath math="\Delta T" />.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Zeroth Law</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="(T_A = T_C) \wedge (T_B = T_C) \implies T_A = T_B" /></td>
                <td className="p-3 font-mono">Dimensionless axiom</td>
                <td className="p-3">Axiom establishing temperature as a well-defined scalar state variable.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Equilibrium Temperature</td>
                <td className="p-3 font-mono text-amber-300"><InlineMath math="T_{\text{eq}} = \frac{\sum m_i c_i T_i}{\sum m_i c_i}" /></td>
                <td className="p-3 font-mono">°C or K</td>
                <td className="p-3">Weighted thermal average of isolated interacting bodies.</td>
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
            <span>{isCompleted ? 'Module 01 Completed' : 'Mark Module 01 Complete'}</span>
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
              <span>Next: Measurement of Temperature</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
