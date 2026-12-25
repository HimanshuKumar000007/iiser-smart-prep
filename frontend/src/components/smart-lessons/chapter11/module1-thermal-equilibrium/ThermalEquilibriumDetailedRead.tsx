import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Thermometer,
  Layers,
  Sparkles,
  ShieldCheck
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

export function ThermalEquilibriumDetailedRead({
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
            Section 01 • Physical Motivation &amp; The Concept of Equilibrium
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What Does It Mean for Two Bodies to Reach Thermal Equilibrium?
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          When a glowing red iron horseshoe is plunged into a wooden bucket of cold well water, a violent hiss of steam erupts. Molecules in the iron lattice, agitating with tremendous vibrational kinetic energy, collide violently with water molecules across the boundary interface. Momentum is transferred continuously from the hotter body to the colder body. Within minutes, the boiling ceases, the water and horseshoe settle into silence, and no further observable changes take place.
        </p>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          This final quiescent condition is <strong>thermal equilibrium</strong>. Macroscopically, two bodies are in thermal equilibrium when they are in thermal contact (separated by a diathermic wall that permits energy flow) and their state variables—such as pressure, density, and electrical resistivity—remain invariant with time, with <strong>zero net heat flux between them</strong> (<span className="font-mono text-amber-300"><InlineMath math="\frac{dQ}{dt} = 0" /></span>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">1. Thermal Equilibrium</span>
            <p className="text-white/70">No temperature gradient across the boundary (<span className="font-mono text-amber-300">T_1 = T_2</span>). Net heat exchange is zero.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">2. Mechanical Equilibrium</span>
            <p className="text-white/70">No net unbalanced macroscopic forces (<span className="font-mono text-cyan-300">P_1 = P_2</span>). No acceleration of boundaries.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-mono font-bold text-emerald-400">3. Complete Thermodynamic Equilibrium</span>
            <p className="text-white/70">Simultaneous satisfaction of thermal, mechanical, and chemical equilibrium across all internal phases.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: TEMPERATURE & THERMAL CONTACT ────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • Temperature as a Scalar State Variable
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Temperature: The Universal Arbiter of Heat Transfer
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In physics, <strong>temperature is the intensive scalar property that determines whether two systems in thermal contact are in thermal equilibrium</strong>. If system A and system B have different temperatures, heat flows spontaneously from the body with higher temperature to the body with lower temperature, regardless of their masses, heat capacities, internal energies, or pressures.
        </p>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Thermodynamic Entropy Definition of Temperature
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('T = \\left( \\frac{\\partial U}{\\partial S} \\right)_{V, N} \\iff \\frac{1}{T} = \\left( \\frac{\\partial S}{\\partial U} \\right)_{V, N}')
            }}
          />
          <p className="text-xs text-white/70 font-sans max-w-2xl mx-auto">
            Absolute temperature is universally defined in fundamental thermodynamics as the partial derivative of internal energy with respect to entropy at constant volume and particle number (or equivalently, the rate of increase of entropy with internal energy).
          </p>
        </div>
      </section>

      {/* ── SECTION 03: THE ZEROTH LAW ───────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Zeroth Law of Thermodynamics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          The Transitive Axiom of Temperature Measurement
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Formulated by Ralph H. Fowler in 1931, the Zeroth Law was named &quot;Zeroth&quot; because, although established logically after the First and Second Laws had already been codified, it is logically antecedent to both: without it, the concept of temperature cannot be operationally defined.
        </p>

        {/* Zeroth Law Statement Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#120F08] to-[#0A0D1F] border border-amber-500/30 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Layers className="w-4 h-4" />
            <span>Formal Axiomatic Statement of the Zeroth Law</span>
          </div>
          <p className="text-sm text-white/90 leading-relaxed font-sans italic border-l-2 border-amber-500 pl-3">
            &quot;If two thermodynamic systems A and B are each separately in thermal equilibrium with a third system C, then system A and system B are also in thermal equilibrium with each other.&quot;
          </p>
          <div
            className="overflow-x-auto py-1 text-center font-mono text-cyan-300 text-sm font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('T_A = T_C \\quad \\text{and} \\quad T_B = T_C \\implies T_A = T_B')
            }}
          />
          <p className="text-xs text-white/70 font-sans">
            Why is this profound? Mathematically, thermal equilibrium is an <strong>equivalence relation</strong> satisfying reflexivity (<span className="font-mono text-amber-300">A ~ A</span>), symmetry (<span className="font-mono text-amber-300">A ~ B ⟹ B ~ A</span>), and transitivity (<span className="font-mono text-amber-300">A ~ C and B ~ C ⟹ A ~ B</span>). System C acts as a calibrated <strong>thermometer</strong>!
          </p>
        </div>
      </section>

      {/* ── SECTION 04: STEP-BY-STEP DERIVATION: MIXTURE TEMPERATURE ─────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 04 • Mathematical Derivation: Two-Body Equilibrium
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Derivation of the Equilibrium Temperature in an Adiabatic Enclosure
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Consider body 1 of mass <span className="font-mono text-amber-300">m_1</span>, specific heat capacity <span className="font-mono text-amber-300">c_1</span>, at initial temperature <span className="font-mono text-amber-300">T_1</span> placed in thermal contact with body 2 of mass <span className="font-mono text-amber-300">m_2</span>, specific heat capacity <span className="font-mono text-amber-300">c_2</span>, at initial temperature <span className="font-mono text-amber-300">T_2</span> (<span className="font-mono text-amber-300">T_1 &gt; T_2</span>). The combined assembly is enclosed within a rigid adiabatic boundary (<span className="font-mono text-amber-300" dangerouslySetInnerHTML={{ __html: renderMath('Q_{\\text{ext}} = 0, W = 0', false) }} />).
        </p>

        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Step-by-Step Energy Conservation Proof
          </span>
          <p className="text-white/80">
            <strong>Step 1: Express heat lost by the hotter body 1:</strong>
          </p>
          <div
            className="py-1 text-orange-300 font-mono text-center"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q_{\\text{lost}} = m_1 c_1 (T_1 - T_f) = C_1 (T_1 - T_f)')
            }}
          />
          <p className="text-white/80">
            <strong>Step 2: Express heat gained by the colder body 2:</strong>
          </p>
          <div
            className="py-1 text-cyan-300 font-mono text-center"
            dangerouslySetInnerHTML={{
              __html: renderMath('Q_{\\text{gained}} = m_2 c_2 (T_f - T_2) = C_2 (T_f - T_2)')
            }}
          />
          <p className="text-white/80">
            <strong>Step 3: Equate heat lost to heat gained by energy conservation (First Law):</strong>
          </p>
          <div
            className="py-1 text-amber-300 font-mono text-center"
            dangerouslySetInnerHTML={{
              __html: renderMath('m_1 c_1 (T_1 - T_f) = m_2 c_2 (T_f - T_2)')
            }}
          />
          <p className="text-white/80">
            <strong>Step 4: Expand and collect terms involving final temperature T_f:</strong>
          </p>
          <div
            className="py-1 text-emerald-300 font-mono text-center font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('m_1 c_1 T_1 + m_2 c_2 T_2 = (m_1 c_1 + m_2 c_2) T_f \\implies \\mathbf{T_f = \\frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2}}')
            }}
          />
        </div>
      </section>

      {/* ── SECTION 05: INTERACTIVE LABORATORY ───────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 05 • Interactive Laboratory
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Thermal Relaxation &amp; Equilibrium Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Experiment with different masses, specific heats, and thermal conductances. Observe the exponential temperature relaxation curve toward a shared equilibrium with an energy audit.
        </p>

        <ThermalEquilibriumLab />
      </section>

      {/* ── SECTION 06: SCIENTIFIC APPLICATIONS ──────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 06 • Physical Applications &amp; Engineering Realities
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Where Thermal Equilibrium Governs Modern Science
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-amber-400 font-mono text-sm block">1. Operational Thermometer Response Time</span>
            <p className="text-white/70 leading-relaxed">
              When a fever thermometer is placed under a patient&apos;s tongue, it does not immediately read body temperature! Heat flows across the glass envelope until the mercury bulb and oral tissue reach mutual thermal equilibrium. The time required depends on thermal contact resistance and bulb heat capacity.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="font-bold text-cyan-400 font-mono text-sm block">2. Adiabatic Bomb Calorimetry</span>
            <p className="text-white/70 leading-relaxed">
              In chemical thermodynamics, combustion reactions release rapid heat inside an insulated calorimeter. The measured rise in water temperature reflects complete equilibrium after uniform stirring, allowing exact determination of reaction enthalpies (<span className="font-mono text-cyan-300">ΔH</span>).
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: WORKED EXAMPLES ──────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Fully Solved IISER IAT-Level Examples
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Step-by-Step Mathematical Solutions (IISER IAT Standards)
        </h2>

        {/* Example 1 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 01 • Two-Body Equilibrium with Unequal Heat Capacities
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Equilibrium Mixture
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A 0.40 kg block of pure copper (<span className="font-mono text-amber-300"><InlineMath math="c_{\text{Cu}} = 385\text{ J/(kg}\cdot\text{K)}" /></span>) at an initial temperature of 95.0°C is dropped into a thermally insulated container holding 1.20 kg of water (<span className="font-mono text-amber-300"><InlineMath math="c_w = 4184\text{ J/(kg}\cdot\text{K)}" /></span>) initially at 20.0°C. Neglecting the heat capacity of the vessel, determine: (a) the final equilibrium temperature, and (b) the total heat transferred.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Compute total heat capacities</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_{\\text{Cu}} = m_{\\text{Cu}} c_{\\text{Cu}} = (0.40\\text{ kg})(385\\text{ J/(kg·K)}) = 154.0\\text{ J/K}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C_w = m_w c_w = (1.20\\text{ kg})(4184\\text{ J/(kg·K)}) = 5020.8\\text{ J/K}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Calculate final equilibrium temperature</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = \\frac{C_{\\text{Cu}} T_{\\text{Cu}} + C_w T_w}{C_{\\text{Cu}} + C_w} = \\frac{(154.0)(95.0) + (5020.8)(20.0)}{154.0 + 5020.8}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_f = \\frac{14630 + 100416}{5174.8} = \\frac{115046}{5174.8} = \\mathbf{22.23^\\circ\\text{C}} = \\mathbf{295.38\\text{ K}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Calculate heat transferred</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('Q = C_{\\text{Cu}}(T_{\\text{Cu}} - T_f) = 154.0 \\times (95.0 - 22.23) = 154.0 \\times 72.77 = \\mathbf{11,206.6\\text{ J} \\approx 11.21\\text{ kJ}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: Even though copper starts at 95°C, the water warms by only 2.23°C! Water&apos;s heat capacity is nearly 33 times greater than the copper block, dominating the equilibrium state.
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Three-Body Sequential Thermal Mixing (IISER IAT Classic)
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Multi-Stage Interaction
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            Three liquids A, B, and C of equal masses <span className="font-mono text-amber-300">m</span> have initial temperatures 15°C, 25°C, and 35°C respectively. When liquid A and liquid B are mixed, their equilibrium temperature is 21°C. When liquid B and liquid C are mixed, their equilibrium temperature is 32°C. Determine the equilibrium temperature when liquid A and liquid C are mixed.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Relate specific heats c_A and c_B from the first mixture</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('m c_A (21 - 15) = m c_B (25 - 21) \\implies 6 c_A = 4 c_B \\implies c_B = 1.5 c_A') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Relate specific heats c_B and c_C from the second mixture</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('m c_B (32 - 25) = m c_C (35 - 32) \\implies 7 c_B = 3 c_C \\implies c_C = \\frac{7}{3} c_B = \\frac{7}{3}(1.5 c_A) = 3.5 c_A') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Solve for equilibrium temperature T_AC when A and C are mixed</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('m c_A (T_{AC} - 15) = m c_C (35 - T_{AC}) \\implies c_A (T_{AC} - 15) = 3.5 c_A (35 - T_{AC})') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_{AC} - 15 = 122.5 - 3.5 T_{AC} \\implies 4.5 T_{AC} = 137.5 \\implies \\mathbf{T_{AC} = 30.56^\\circ\\text{C}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • The Zeroth Law as an Axiomatic Consistency Criterion
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Conceptual Proof
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            An ideal constant-volume gas thermometer C contains helium. When placed in thermal contact with System A, thermometer C stabilizes at a gas pressure of <span className="font-mono text-amber-300">1.250 atm</span>. When subsequently placed in thermal contact with System B, thermometer C stabilizes at the identical pressure of <span className="font-mono text-amber-300">1.250 atm</span>. System A consists of 10.0 moles of neon at 2.00 atm in a 123.1 L vessel, while System B consists of 25.0 moles of argon at 5.00 atm in a 123.1 L vessel. Prove via the Zeroth Law whether A and B are in thermal equilibrium, and calculate whether any heat flows if A and B are placed in direct contact.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Calculate state temperatures of A and B</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_A = \\frac{P_A V_A}{n_A R} = \\frac{(2.00\\text{ atm})(123.1\\text{ L})}{(10.0\\text{ mol})(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))} = \\mathbf{300.0\\text{ K}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_B = \\frac{P_B V_B}{n_B R} = \\frac{(5.00\\text{ atm})(123.1\\text{ L})}{(25.0\\text{ mol})(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))} = \\mathbf{300.0\\text{ K}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Apply the Zeroth Law of Thermodynamics</span>
            <p>Because thermometer C records the exact same pressure (1.250 atm) in both cases:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_A = T_C = 300.0\\text{ K} \\quad \\text{and} \\quad T_B = T_C = 300.0\\text{ K} \\implies T_A = T_B') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Evaluate heat flux between A and B</span>
            <p className="text-emerald-300 font-sans">Net heat transfer dQ/dt = 0 when A and B touch directly.</p>
            <p className="text-amber-300 font-sans font-bold">No heat will flow because thermal equilibrium depends strictly on temperature difference (ΔT = 0), not pressure (ΔP) or internal energy (U).</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 08: COMMON MISCONCEPTIONS ────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 08 • Common Misconceptions &amp; IISER IAT Traps
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          What Students Get Wrong in Competitive Examinations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: &quot;Thermal Equilibrium Means Equal Internal Energies&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> Two bodies in thermal equilibrium have the <em>same temperature</em>, but rarely the same internal energy! A 100 kg vat of water at 20°C and a 1 g iron nail at 20°C are in perfect thermal equilibrium, yet the vat contains nearly 100,000 times more total internal energy.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: &quot;Equal Masses of Different Liquids Reach Midpoint Temperature&quot;</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              <strong>Reality:</strong> The final temperature <span className="font-mono text-amber-300">T_f</span> is a <em>heat-capacity-weighted average</em>, not an arithmetic midpoint of initial temperatures. If equal masses of water and oil are mixed, the final temperature settles much closer to water&apos;s initial temperature because water&apos;s specific heat is twice as large.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 09: SUMMARY & SELF-CHECK ─────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 09 • Module Summary &amp; Active Recall
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Key Takeaways &amp; Self-Check Knowledge Probe
        </h2>

        {/* Formula Summary Box */}
        <div className="p-4 rounded-xl bg-[#070D1F] border border-amber-500/20 space-y-2 font-mono text-xs">
          <span className="text-amber-400 font-bold block font-heading">Core Mathematical Takeaways:</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-white/80">
            <div>• Equilibrium Criterion: <span className="text-amber-300">dQ/dt = 0 ⟺ T_1 = T_2</span></div>
            <div>• Mixture Formula: <span className="text-cyan-300">T_f = (Σ m_i c_i T_i) / (Σ m_i c_i)</span></div>
            <div>• Zeroth Law: <span className="text-amber-300">A ~ C and B ~ C ⟹ A ~ B</span></div>
            <div>• Temperature Definition: <span className="text-cyan-300">1/T = (∂S/∂U)_(V,N)</span></div>
          </div>
        </div>

        {/* Self-check questions */}
        <div className="space-y-3 pt-2 font-sans text-xs">
          <span className="font-bold text-white text-sm block font-heading">Active Recall Probe:</span>
          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <span className="font-bold text-amber-300 block">Q1: Can two systems have different pressures and still be in thermal equilibrium?</span>
            <p className="text-white/70">Yes! Thermal equilibrium requires only equal temperature (T_1 = T_2). Mechanical equilibrium requires equal pressure. Two vessels at different pressures separated by a rigid diathermic wall remain in perfect thermal equilibrium.</p>
          </div>
          <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
            <span className="font-bold text-amber-300 block">Q2: Why was the Zeroth Law given the number zero?</span>
            <p className="text-white/70">Because the First and Second Laws had already been famous and established for decades when R.H. Fowler realized that temperature itself required an axiomatic basis that logically preceded both laws.</p>
          </div>
        </div>

        {/* Bottom Completion Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isCompleted ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'}`}>
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Module 01 Complete?</h5>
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
