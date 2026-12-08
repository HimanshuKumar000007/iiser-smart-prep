import React from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { DiodeBiasingLab } from './DiodeBiasingLab';
import { 
  Zap, 
  Activity, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Flame, 
  Sparkles,
  Info,
  Scale,
  Sliders,
  RotateCw,
  Layers
} from 'lucide-react';

export const DiodeBiasingDetailedRead: React.FC = () => {
  return (
    <div className="space-y-12 text-slate-200 leading-relaxed font-sans">
      {/* Module Header Badge */}
      <div className="border-b border-slate-800 pb-8">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30">
            Module 05 • Core Syllabus
          </span>
          <span className="text-xs text-slate-400 font-mono">
            NCERT Class 12 Physics • Chapter 14.6
          </span>
          <span className="text-xs text-amber-300 font-mono">
            Estimated Study Time: 60 Minutes
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
          Semiconductor Diode: Biasing, V–I Characteristics, and Dynamic Resistance
        </h1>
        <p className="text-base sm:text-lg text-slate-300 max-w-4xl">
          The semiconductor diode is the quintessential asymmetric conductor of modern electronics. Master the physics of forward biasing, reverse saturation, knee voltage, Shockley carrier injection, static versus dynamic AC resistance, and DC circuit analysis.
        </p>
      </div>

      {/* Section 1: Diode Definition & Circuit Symbol */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            01
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Semiconductor Diode: Structure and Circuit Symbol
          </h2>
        </div>

        <p>
          A <strong>semiconductor diode</strong> (or junction diode) is essentially a two-terminal p–n junction with metallic contacts provided at the ends for connecting to an external electrical circuit. The terminal connected to the p-region is called the <strong>Anode</strong> (<InlineMath math="A" />), and the terminal connected to the n-region is called the <strong>Cathode</strong> (<InlineMath math="K" />).
        </p>

        <div className="bg-[#0B1021] p-5 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              Standard Circuit Schematic Symbol
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed max-w-md">
              The arrowhead of the triangular symbol points in the direction of conventional current flow under forward bias (from <strong>p to n</strong>). The vertical cathode bar perpendicular to the triangle represents the potential barrier blocking reverse current flow.
            </p>
          </div>

          {/* SVG Symbol */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 160 60" className="w-44 h-16">
              {/* Anode Wire */}
              <line x1="10" y1="30" x2="60" y2="30" stroke="#f43f5e" strokeWidth="2.5" />
              <circle cx="10" cy="30" r="3" fill="#f43f5e" />
              <text x="25" y="20" fill="#f43f5e" fontSize="10" fontWeight="bold">p (Anode)</text>

              {/* Triangle */}
              <polygon points="60,15 60,45 95,30" fill="#10b981" stroke="#e2e8f0" strokeWidth="1.5" />

              {/* Cathode bar */}
              <line x1="95" y1="12" x2="95" y2="48" stroke="#38bdf8" strokeWidth="3" />

              {/* Cathode Wire */}
              <line x1="95" y1="30" x2="150" y2="30" stroke="#38bdf8" strokeWidth="2.5" />
              <circle cx="150" cy="30" r="3" fill="#38bdf8" />
              <text x="105" y="20" fill="#38bdf8" fontSize="10" fontWeight="bold">n (Cathode)</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2: Forward Biasing Physics */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            02
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Forward Biasing Physics: Lowering the Potential Barrier
          </h2>
        </div>

        <p>
          A p–n junction diode is said to be <strong>forward biased</strong> when the positive terminal of an external DC voltage source is connected to the p-side (Anode) and the negative terminal is connected to the n-side (Cathode).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div className="bg-slate-900/70 p-4 rounded-xl border border-emerald-500/30">
            <h4 className="text-sm font-semibold text-emerald-400 mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> 1. Reduction of Barrier Height
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The external electric field <InlineMath math="\vec{E}_{\text{ext}}" /> (from p to n) opposes the internal built-in field <InlineMath math="\vec{E}_{\text{bi}}" /> (from n to p). Consequently, the effective potential barrier across the depletion layer decreases from its equilibrium value <InlineMath math="V_0" /> to:
            </p>
            <div className="my-2">
              <BlockMath math="V_{\text{net}} = V_0 - V" />
            </div>
            <p className="text-xs text-slate-400">
              where <InlineMath math="V" /> is the externally applied forward bias voltage.
            </p>
          </div>

          <div className="bg-slate-900/70 p-4 rounded-xl border border-emerald-500/30">
            <h4 className="text-sm font-semibold text-emerald-400 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4" /> 2. Narrowing of Depletion Layer
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Because the net potential barrier is lowered, the width of the space-charge depletion layer shrinks as:
            </p>
            <div className="my-2">
              <BlockMath math="W(V) = W_0 \sqrt{1 - \frac{V}{V_0}}" />
            </div>
            <p className="text-xs text-slate-400">
              For <InlineMath math="V \ge V_k" />, the space-charge layer collapses almost completely, offering negligible impedance to charge transport.
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          The Knee Voltage (Threshold / Cut-in Voltage <InlineMath math="V_k" />)
        </h3>
        <p className="text-sm text-slate-300">
          The forward V–I characteristic exhibits two distinct behavioral regimes:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300 ml-2">
          <li>
            <strong>Below Knee Voltage (<InlineMath math="V < V_k" />):</strong> The applied voltage is insufficient to overcome the built-in barrier. The majority carriers lack sufficient kinetic energy to surmount the potential hill, resulting in an imperceptible current (<InlineMath math="< 1\text{ \mu A}" />).
          </li>
          <li>
            <strong>Beyond Knee Voltage (<InlineMath math="V > V_k" />):</strong> The barrier is effectively flattened. Vast numbers of electrons from the n-side and holes from the p-side cross the metallurgical junction. This process is called <strong>minority carrier injection</strong>. Once past the knee, current surges exponentially and then rises quasi-linearly:
          </li>
        </ol>

        <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-700 font-mono text-center my-2 text-xs">
          <span className="text-cyan-400 font-bold">Silicon Diode Knee: <InlineMath math="V_k \approx 0.7\text{ V}" /></span>
          <span className="text-slate-500 mx-3">|</span>
          <span className="text-purple-400 font-bold">Germanium Diode Knee: <InlineMath math="V_k \approx 0.3\text{ V}" /></span>
        </div>
      </section>

      {/* Section 3: Reverse Biasing Physics */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            03
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            Reverse Biasing Physics: Barrier Elevation and Reverse Saturation Current
          </h2>
        </div>

        <p>
          A p–n junction diode is <strong>reverse biased</strong> when the positive terminal of the external voltage source is connected to the n-side (Cathode) and the negative terminal is connected to the p-side (Anode).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div className="bg-slate-900/70 p-4 rounded-xl border border-rose-500/30">
            <h4 className="text-sm font-semibold text-rose-400 mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> 1. Elevation of Potential Barrier
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The external electric field aligns in the same direction as the built-in electric field (from n to p). Consequently, the net potential barrier increases to:
            </p>
            <div className="my-2">
              <BlockMath math="V_{\text{net}} = V_0 + |V_R|" />
            </div>
            <p className="text-xs text-slate-400">
              The barrier becomes an insurmountable cliff for majority carriers, completely halting diffusion current (<InlineMath math="I_{\text{diff}} \to 0" />).
            </p>
          </div>

          <div className="bg-slate-900/70 p-4 rounded-xl border border-rose-500/30">
            <h4 className="text-sm font-semibold text-rose-400 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4" /> 2. Widening of Depletion Layer
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The external voltage pulls majority electrons further away from the junction on the n-side and holes away on the p-side, uncovering more uncompensated ions:
            </p>
            <div className="my-2">
              <BlockMath math="W(V_R) = W_0 \sqrt{1 + \frac{|V_R|}{V_0}}" />
            </div>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Origin of Reverse Saturation Current (<InlineMath math="I_s" />)
        </h3>
        <p className="text-sm text-slate-300">
          Although majority carriers cannot cross, thermally generated minority carriers (electrons in the p-region and holes in the n-region) generated within a diffusion length of the depletion edge easily slide down the elevated electric field.
        </p>
        <p className="text-sm text-slate-300">
          Because the rate of thermal generation depends solely on temperature and not on the external voltage, this reverse current quickly saturates at a minute, constant value called the <strong>Reverse Saturation Current</strong> (<InlineMath math="I_s" /> or <InlineMath math="I_0" />):
        </p>
        <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 font-mono ml-4 my-2">
          <li>For Silicon: <InlineMath math="I_s \sim 10^{-12}\text{ A} - 10^{-9}\text{ A}" /> (pico-amperes to nano-amperes, practically zero!)</li>
          <li>For Germanium: <InlineMath math="I_s \sim 10^{-6}\text{ A}" /> (micro-amperes, much leakier!)</li>
        </ul>

        <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/20 border border-amber-500/40 p-4 rounded-xl text-xs text-slate-300">
          <strong className="text-amber-300 block mb-1">Temperature Sensitivity of <InlineMath math="I_s" />:</strong>
          The reverse saturation current is intensely sensitive to temperature. For both Silicon and Germanium:
          <BlockMath math="I_s(T_2) = I_s(T_1) \times 2^{\left(\frac{T_2 - T_1}{10}\right)}" />
          <InlineMath math="I_s" /> approximately <strong>doubles for every <InlineMath math="10^\circ\text{C}" /> rise in temperature</strong>!
        </div>
      </section>

      {/* Section 4: Shockley Equation & Diode Resistances */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            04
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">
            The Shockley Diode Equation and Dynamic (AC) Resistance
          </h2>
        </div>

        <p>
          The quantitative relationship governing the complete current-voltage characteristic of an ideal p–n junction diode under both forward and reverse bias is given by the <strong>Shockley Diode Equation</strong>:
        </p>

        <div className="bg-slate-900/90 p-4 rounded-xl border border-cyan-500/40 my-3 text-center">
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-mono block mb-1">
            Shockley Ideal Diode Equation
          </span>
          <BlockMath math="I = I_s \left[\exp\left(\frac{q V}{\eta k_B T}\right) - 1\right] = I_s \left[\exp\left(\frac{V}{\eta V_T}\right) - 1\right]" />
          <div className="mt-2 text-xs text-slate-400 space-y-1">
            <p>• <InlineMath math="V" /> is the applied voltage across the junction (positive for forward bias, negative for reverse bias).</p>
            <p>• <InlineMath math="V_T = \frac{k_B T}{q} \approx 25.9\text{ mV}" /> at <InlineMath math="300\text{ K}" /> (Thermal Voltage).</p>
            <p>• <InlineMath math="\eta" /> is the ideality emission coefficient: <InlineMath math="\eta = 1" /> for Germanium; for Silicon <InlineMath math="\eta \approx 1 - 2" />.</p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          Static (DC) Resistance vs Dynamic (AC) Resistance
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <h4 className="text-sm font-semibold text-white mb-1">
              Static (DC) Resistance (<InlineMath math="R_{\text{DC}}" />)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              The ratio of DC voltage to DC current at a specific operating point on the V–I curve:
            </p>
            <BlockMath math="R_{\text{DC}} = \frac{V_D}{I_D}" />
          </div>

          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <h4 className="text-sm font-semibold text-white mb-1">
              Dynamic (AC) Resistance (<InlineMath math="r_{\text{ac}}" /> or <InlineMath math="r_d" />)
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-2">
              The reciprocal of the slope of the V–I curve for small signal fluctuations:
            </p>
            <BlockMath math="r_d = \frac{\Delta V}{\Delta I} = \left(\frac{dI}{dV}\right)^{-1} \approx \frac{\eta V_T}{I_D}" />
            <p className="text-xs text-amber-300 mt-2 font-mono">
              At 300 K (<InlineMath math="\eta = 1" />): <InlineMath math="r_d \approx \frac{26\text{ mV}}{I_D\text{ (mA)}}" />
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Simulation 28.05 */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
            05
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              Virtual Laboratory: Simulation 28.05
            </h2>
            <p className="text-xs text-slate-400">
              Interactive Diode Biasing, Depletion Reaction, Dynamic Resistance & DC Load Rig
            </p>
          </div>
        </div>

        <DiodeBiasingLab />
      </section>

      {/* Solved Examples Section */}
      <section className="space-y-8">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
            06
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-wide">
              IISER IAT Calibrated Worked Teaching Examples
            </h2>
            <p className="text-xs text-slate-400">
              Rigorous 8-component analytical solutions verifying every physical principle
            </p>
          </div>
        </div>

        {/* Example 5.1 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 5.1 • DC Circuit Analysis
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Series Circuit with Forward Resistance
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Current, Voltage Distribution, and Power Dissipation in a Diode Circuit
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A silicon diode with a cut-in (knee) voltage of <InlineMath math="V_k = 0.70\text{ V}" /> and an internal forward resistance of <InlineMath math="r_f = 10\text{ \Omega}" /> is connected in series with a load resistor of <InlineMath math="R = 210\text{ \Omega}" /> across a DC battery source of <InlineMath math="V_S = 5.10\text{ V}" />.
            <br />
            (a) Determine the forward current <InlineMath math="I" /> flowing through the circuit.
            <br />
            (b) Calculate the terminal voltage drop across the diode (<InlineMath math="V_D" />) and across the load resistor (<InlineMath math="V_R" />).
            <br />
            (c) Calculate the electrical power dissipated as heat in the diode.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              Applying Kirchhoff's Voltage Law (KVL) around the single-loop circuit:
            </p>
            <BlockMath math="V_S - V_k - I (r_f + R) = 0 \implies I = \frac{V_S - V_k}{R + r_f}" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Circuit current:</strong></p>
            <BlockMath math="I = \frac{5.10\text{ V} - 0.70\text{ V}}{210\text{ \Omega} + 10\text{ \Omega}} = \frac{4.40\text{ V}}{220\text{ \Omega}} = 0.020\text{ A} = 20.0\text{ mA}" />

            <p><strong>Part (b): Voltage drops:</strong></p>
            <BlockMath math="V_R = I \times R = 0.020\text{ A} \times 210\text{ \Omega} = 4.20\text{ V}" />
            <BlockMath math="V_D = V_k + I \times r_f = 0.70\text{ V} + (0.020\text{ A} \times 10\text{ \Omega}) = 0.70\text{ V} + 0.20\text{ V} = 0.90\text{ V}" />
            <p className="text-xs text-slate-400">
              Check: <InlineMath math="V_D + V_R = 0.90\text{ V} + 4.20\text{ V} = 5.10\text{ V} = V_S" /> (KVL perfectly verified).
            </p>

            <p><strong>Part (c): Power dissipated in diode:</strong></p>
            <BlockMath math="P_D = V_D \times I = 0.90\text{ V} \times 0.020\text{ A} = 0.018\text{ W} = 18.0\text{ mW}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="I = 20.0\text{ mA}" /></div>
              <div><InlineMath math="V_D = 0.90\text{ V},\; V_R = 4.20\text{ V}" /></div>
              <div><InlineMath math="P_D = 18.0\text{ mW}" /></div>
            </div>
          </div>
        </div>

        {/* Example 5.2 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 5.2 • Dynamic Resistance
            </span>
            <span className="text-xs text-slate-400 font-mono">
              AC Small-Signal Resistance Calculation
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Determination of AC Dynamic Resistance from V–I Slope
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> The V–I characteristic of a forward-biased silicon diode shows that when the applied voltage across the junction is increased from <InlineMath math="V_1 = 0.72\text{ V}" /> to <InlineMath math="V_2 = 0.76\text{ V}" />, the forward current increases from <InlineMath math="I_1 = 12\text{ mA}" /> to <InlineMath math="I_2 = 28\text{ mA}" />.
            <br />
            (a) Calculate the AC dynamic resistance <InlineMath math="r_d" /> over this operating region.
            <br />
            (b) Calculate the DC static resistance <InlineMath math="R_{\text{DC}}" /> at the second operating point (<InlineMath math="V_2 = 0.76\text{ V}" />, <InlineMath math="I_2 = 28\text{ mA}" />) and compare it with the dynamic resistance.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              Dynamic resistance represents the slope of the chord connecting the two operating points: <InlineMath math="r_d = \frac{\Delta V}{\Delta I}" />. Static resistance is the ratio of DC coordinates: <InlineMath math="R_{\text{DC}} = \frac{V}{I}" />.
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): Dynamic Resistance:</strong></p>
            <BlockMath math="\Delta V = V_2 - V_1 = 0.76\text{ V} - 0.72\text{ V} = 0.04\text{ V} = 40\text{ mV}" />
            <BlockMath math="\Delta I = I_2 - I_1 = 28\text{ mA} - 12\text{ mA} = 16\text{ mA} = 16 \times 10^{-3}\text{ A}" />
            <BlockMath math="r_d = \frac{0.04\text{ V}}{16 \times 10^{-3}\text{ A}} = 2.5\text{ \Omega}" />

            <p><strong>Part (b): Static Resistance at second point:</strong></p>
            <BlockMath math="R_{\text{DC}} = \frac{V_2}{I_2} = \frac{0.76\text{ V}}{28 \times 10^{-3}\text{ A}} \approx 27.14\text{ \Omega}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="r_d = 2.50\text{ \Omega}" /> (AC dynamic resistance)</div>
              <div><InlineMath math="R_{\text{DC}} = 27.14\text{ \Omega}" /> (DC static resistance)</div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800">
            <strong className="text-amber-300">Examiner Takeaway:</strong> Notice that <InlineMath math="R_{\text{DC}}" /> is more than <strong>10 times larger</strong> than <InlineMath math="r_d" />! Because the forward characteristic curves upward steeply, the tangent slope is very steep, making the incremental AC resistance much smaller than the absolute DC chord resistance.
          </div>
        </div>

        {/* Example 5.3 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 5.3 • Thermal Sensitivity
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Temperature Escalation of Reverse Saturation Current
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Reverse Current Escalation with Operating Temperature
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> A silicon diode has a reverse saturation current of <InlineMath math="I_s = 5.0\text{ nA}" /> at room temperature <InlineMath math="T_1 = 25^\circ\text{C}" />. Knowing that the reverse saturation current of silicon doubles for every <InlineMath math="10^\circ\text{C}" /> increase in junction temperature:
            <br />
            (a) Find the reverse saturation current at <InlineMath math="T_2 = 65^\circ\text{C}" />.
            <br />
            (b) Find the reverse saturation current at the maximum rated junction temperature of <InlineMath math="T_3 = 125^\circ\text{C}" />.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              The reverse saturation current obeys the thermal doubling rule:
            </p>
            <BlockMath math="I_s(T) = I_s(T_1) \times 2^{\left(\frac{\Delta T}{10}\right)}" />

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): At <InlineMath math="65^\circ\text{C}" />:</strong></p>
            <BlockMath math="\Delta T = 65^\circ\text{C} - 25^\circ\text{C} = 40^\circ\text{C} \implies \frac{\Delta T}{10} = 4" />
            <BlockMath math="I_s(65^\circ\text{C}) = 5.0\text{ nA} \times 2^4 = 5.0\text{ nA} \times 16 = 80.0\text{ nA}" />

            <p><strong>Part (b): At <InlineMath math="125^\circ\text{C}" />:</strong></p>
            <BlockMath math="\Delta T = 125^\circ\text{C} - 25^\circ\text{C} = 100^\circ\text{C} \implies \frac{\Delta T}{10} = 10" />
            <BlockMath math="I_s(125^\circ\text{C}) = 5.0\text{ nA} \times 2^{10} = 5.0\text{ nA} \times 1024 = 5120\text{ nA} = 5.12\text{ \mu A}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="I_s(65^\circ\text{C}) = 80.0\text{ nA}" /></div>
              <div><InlineMath math="I_s(125^\circ\text{C}) = 5.12\text{ \mu A}" /> (Over a 1000-fold increase!)</div>
            </div>
          </div>
        </div>

        {/* Example 5.4 */}
        <div className="bg-[#0B1020] rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Example 5.4 • Combinational Circuit
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Dual-Diode Logic Branch Analysis
            </span>
          </div>

          <h3 className="text-lg font-bold text-white">
            Analysis of Parallel Opposing-Diode Circuit
          </h3>

          <p className="text-sm text-slate-300">
            <strong>Problem Statement:</strong> Two identical silicon diodes <InlineMath math="D_1" /> and <InlineMath math="D_2" /> (each with <InlineMath math="V_k = 0.70\text{ V}" /> and negligible reverse leakage) are connected in parallel with series resistors as shown: Branch 1 contains diode <InlineMath math="D_1" /> (anode connected to input node A) in series with <InlineMath math="R_1 = 100\text{ \Omega}" />. Branch 2 contains diode <InlineMath math="D_2" /> (cathode connected to input node A) in series with <InlineMath math="R_2 = 200\text{ \Omega}" />. Both branches tie to ground (<InlineMath math="0\text{ V}" />) at their other ends.
            <br />
            (a) If node A is connected to <InlineMath math="+5.70\text{ V}" />, determine which diode conducts, the current through both branches, and the total current from source A.
            <br />
            (b) If node A is connected to <InlineMath math="-5.70\text{ V}" />, repeat the calculation.
          </p>

          <div className="space-y-3 text-sm text-slate-300">
            <h4 className="font-semibold text-white">1. Physical Principle:</h4>
            <p>
              A silicon diode conducts only when its anode is at least <InlineMath math="0.70\text{ V}" /> higher in potential than its cathode. Otherwise, it acts as an open circuit (<InlineMath math="I = 0" />).
            </p>

            <h4 className="font-semibold text-white">2. Mathematical Derivation:</h4>
            <p><strong>Part (a): When <InlineMath math="V_A = +5.70\text{ V}" />:</strong></p>
            <p>
              • Diode <InlineMath math="D_1" />: Anode at <InlineMath math="+5.70\text{ V}" />, cathode at ground through <InlineMath math="R_1" />. Since <InlineMath math="V_A > 0.7\text{ V}" />, <InlineMath math="D_1" /> is <strong>Forward Biased (ON)</strong>.
            </p>
            <BlockMath math="I_1 = \frac{V_A - V_k}{R_1} = \frac{5.70\text{ V} - 0.70\text{ V}}{100\text{ \Omega}} = \frac{5.00\text{ V}}{100\text{ \Omega}} = 50.0\text{ mA}" />
            <p>
              • Diode <InlineMath math="D_2" />: Cathode at <InlineMath math="+5.70\text{ V}" />, anode at ground through <InlineMath math="R_2" />. <InlineMath math="D_2" /> is <strong>Reverse Biased (OFF)</strong>.
            </p>
            <BlockMath math="I_2 = 0\text{ mA}" />
            <BlockMath math="I_{\text{total}} = I_1 + I_2 = 50.0\text{ mA} + 0 = 50.0\text{ mA}" />

            <p><strong>Part (b): When <InlineMath math="V_A = -5.70\text{ V}" />:</strong></p>
            <p>
              • Diode <InlineMath math="D_1" />: Anode at <InlineMath math="-5.70\text{ V}" />, cathode at ground. <InlineMath math="D_1" /> is <strong>Reverse Biased (OFF)</strong>: <InlineMath math="I_1 = 0\text{ mA}" />.
            </p>
            <p>
              • Diode <InlineMath math="D_2" />: Cathode at <InlineMath math="-5.70\text{ V}" />, anode at ground (<InlineMath math="0\text{ V}" />). Since the anode is at higher potential than the cathode by <InlineMath math="0 - (-5.70) = +5.70\text{ V} > 0.7\text{ V}" />, <InlineMath math="D_2" /> is <strong>Forward Biased (ON)</strong>!
            </p>
            <BlockMath math="I_2 = \frac{0 - V_k - V_A}{R_2} = \frac{0 - 0.70\text{ V} - (-5.70\text{ V})}{200\text{ \Omega}} = \frac{5.00\text{ V}}{200\text{ \Omega}} = 25.0\text{ mA}" />
            <BlockMath math="I_{\text{total}} = 25.0\text{ mA} \text{ (flowing from ground into node A)}" />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-1">
              <CheckCircle2 className="w-4 h-4" /> Final Verified Answers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm text-white mt-2">
              <div><InlineMath math="V_A = +5.7\text{ V}: I_1 = 50\text{ mA},\; I_2 = 0\text{ mA}" /></div>
              <div><InlineMath math="V_A = -5.7\text{ V}: I_1 = 0\text{ mA},\; I_2 = 25\text{ mA}" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* Traps & Pitfalls */}
      <section className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-amber-950/20 border border-amber-500/30 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          IISER IAT Traps and Conceptual Pitfalls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 1: Assuming diode voltage drop is always exactly 0.7 V</strong>
            In forward conduction, <InlineMath math="V_D" /> is approximately 0.7 V, but as current rises to high levels (tens of milliamps to amps), the internal bulk ohmic resistance (<InlineMath math="r_f" />) causes <InlineMath math="V_D" /> to climb to 0.8 V or 0.9 V.
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 2: Connecting a diode directly across a voltage source</strong>
            Never connect a forward-biased diode directly across a battery without a current-limiting series resistor! Because the dynamic resistance beyond 0.7 V is near zero, enormous current will flow, causing immediate thermal breakdown (burning out the device).
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 3: Zener vs Avalanche Breakdown</strong>
            Remember: Zener breakdown occurs in <strong>heavily doped</strong> thin junctions at low voltages (<InlineMath math="< 5\text{ V}" />) via quantum tunneling. Avalanche breakdown occurs in <strong>lightly doped</strong> wide junctions at higher voltages (<InlineMath math="> 6\text{ V}" />) via impact ionization!
          </div>
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
            <strong className="text-white block mb-1">Trap 4: Static vs Dynamic Resistance</strong>
            Do not confuse <InlineMath math="R_{\text{DC}} = V/I" /> with <InlineMath math="r_d = dV/dI" />! Dynamic resistance describes the AC signal behavior and is typically orders of magnitude smaller than static resistance in the forward conduction region.
          </div>
        </div>
      </section>

      {/* Summary Checklist */}
      <section className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
        <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-amber-400" />
          Module 05 Mastery Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Forward bias lowers the potential barrier to <InlineMath math="V_0 - V" /> and narrows the depletion width.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Knee voltage: <InlineMath math="V_k \approx 0.7\text{ V}" /> for Silicon, <InlineMath math="0.3\text{ V}" /> for Germanium.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Reverse bias raises the barrier to <InlineMath math="V_0 + |V_R|" /> and widens the depletion width.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Reverse saturation current <InlineMath math="I_s" /> is carried solely by thermally generated minority carriers and doubles every <InlineMath math="10^\circ\text{C}" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Shockley equation: <InlineMath math="I = I_s [\exp(V / \eta V_T) - 1]" />.</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
            <span>Dynamic AC resistance: <InlineMath math="r_d \approx \frac{\eta V_T}{I} \approx \frac{26\text{ mV}}{I\text{ (mA)}}" /> at room temperature.</span>
          </div>
        </div>
      </section>
    </div>
  );
};
