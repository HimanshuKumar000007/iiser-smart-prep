import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Gauge,
  Sliders,
  Sparkles
} from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { TemperatureScaleLab } from './TemperatureScaleLab';
import { InlineMath, BlockMath } from '../MathView';

interface Props {
  isCompleted?: boolean;
  onToggleComplete?: () => void;
  onNextConcept?: () => void;
  onPrevConcept?: () => void;
  hasNextConcept?: boolean;
  hasPrevConcept?: boolean;
}

export function ThermometryDetailedRead({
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
      {/* ── SECTION 01: THERMOMETRIC PROPERTIES ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 01 • Thermometric Properties &amp; Measurement Physics
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How Thermometers Work: Measurable Physical Proxies
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          Temperature cannot be measured by a direct mechanical probe like a ruler. Instead, thermometry relies on a <strong>thermometric property</strong>—any macroscopic physical quantity that varies continuously, reproducibly, and monotonically with temperature.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-sans text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="font-mono font-bold text-amber-400">Liquid Column Length</span>
            <p className="text-white/70">Mercury or colored alcohol expands along a uniform capillary bore: <InlineMath math="L_t = L_0(1 + \gamma t)" />.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="font-mono font-bold text-cyan-400">Gas Pressure (Const V)</span>
            <p className="text-white/70">Pressure of a low-density gas at fixed volume: <InlineMath math="P_t = P_0(1 + \beta t)" />. Primary international calibration standard.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/20 space-y-1">
            <span className="font-mono font-bold text-emerald-400">Electrical Resistance</span>
            <p className="text-white/70">Platinum resistance thermometer (PRT): <InlineMath math="R_t = R_0(1 + \alpha t + \beta t^2)" />. High precision from -200°C to +600°C.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="font-mono font-bold text-purple-400">Thermoelectric EMF</span>
            <p className="text-white/70">Seebeck voltage in a thermocouple junction pair: <InlineMath math="E = a t + b t^2" />. Rapid response and extreme temperature ranges.</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 02: MATHEMATICAL CALIBRATION ────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 02 • The Universal Two-Point Linear Calibration Formula
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Interpolation Between Fixed Calibration Reference Points
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          To establish any linear temperature scale, two easily reproducible natural phase-equilibrium states are chosen as <strong>fixed points</strong>:
        </p>

        <ul className="list-disc list-inside text-sm text-white/80 space-y-1 font-sans pl-2">
          <li><strong>Lower Fixed Point (LFP):</strong> Ice point—the temperature of pure melting ice in equilibrium with air-saturated water at standard atmospheric pressure (101.325 kPa).</li>
          <li><strong>Upper Fixed Point (UFP):</strong> Steam point—the temperature of pure boiling water in equilibrium with dry steam at standard atmospheric pressure.</li>
        </ul>

        {/* Master Calibration Formula Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            The Fundamental Scale Conversion Equation
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{T - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\text{constant across all linear scales}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-white text-sm"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{C - 0}{100 - 0} = \\frac{F - 32}{212 - 32} = \\frac{K - 273.15}{373.15 - 273.15} = \\frac{X - \\text{LFP}_X}{\\text{UFP}_X - \\text{LFP}_X}')
            }}
          />
          <div
            className="overflow-x-auto py-1 text-cyan-300 font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100} = \\frac{R - 491.67}{180}')
            }}
          />
        </div>

        {/* Coincidence Derivation */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 font-sans text-xs">
          <span className="font-bold text-amber-300 block font-heading text-sm">
            Derivation: Coincidence Temperature of Celsius and Fahrenheit
          </span>
          <p className="text-white/70">
            At what temperature do the Celsius and Fahrenheit scales register the exact same numerical value? Let <InlineMath math="C = F = \theta" />:
          </p>
          <div
            className="py-1 text-amber-300 font-mono"
            dangerouslySetInnerHTML={{
              __html: renderMath('\\frac{\\theta}{100} = \\frac{\\theta - 32}{180} \\implies \\frac{\\theta}{5} = \\frac{\\theta - 32}{9} \\implies 9\\theta = 5\\theta - 160 \\implies 4\\theta = -160 \\implies \\mathbf{\\theta = -40^\\circ}')
            }}
          />
          <p className="text-white/80 font-semibold">
            Thus, exactly at <span className="text-amber-400 font-mono">-40°C = -40°F</span>, both thermometers read identically.
          </p>
        </div>
      </section>

      {/* ── SECTION 03: MODERN DEFINITION OF THE KELVIN ─────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 03 • The Kelvin: 2019 SI Redefinition &amp; Triple Point Calibration
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Current SI Definition of the Kelvin (26th CGPM, 20 May 2019)
        </h2>
        <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
          In modern metrology, the SI base unit of thermodynamic temperature—the <strong>kelvin (K)</strong>—is no longer defined by an empirical property of water. Since <strong>20 May 2019</strong> (the landmark 26th General Conference on Weights and Measures, CGPM), the kelvin is defined by fixing the exact numerical value of the fundamental Boltzmann constant:
        </p>

        {/* 2019 SI Definition Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070D1F] border border-amber-500/30 space-y-2 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-mono block">
            Official 2019 BIPM Definition of the Kelvin
          </span>
          <div
            className="overflow-x-auto py-2 text-amber-300 text-lg font-bold"
            dangerouslySetInnerHTML={{
              __html: renderMath('k_B = 1.380\\,649 \\times 10^{-23} \\text{ J}\\cdot\\text{K}^{-1} = 1.380\\,649 \\times 10^{-23} \\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}\\cdot\\text{K}^{-1}')
            }}
          />
          <p className="text-xs text-white/70 font-sans max-w-2xl mx-auto">
            This links temperature directly to microscopic energy (<InlineMath math="E = k_B T" />) using fundamental quantum constants (<InlineMath math="h, c, \Delta\nu_{\text{Cs}}" />), liberating the temperature scale from any particular chemical substance or isotopic composition.
          </p>
        </div>

        {/* Historical Context: Triple Point */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 font-sans text-xs">
          <span className="font-bold text-cyan-300 block font-heading text-sm">
            Historical Foundation &amp; ITS-90 Practical Realization: The Triple Point of Water
          </span>
          <p className="text-white/80 leading-relaxed">
            Prior to May 2019, from 1954 onwards, the kelvin was defined as exactly <span className="font-mono text-amber-300">1 / 273.16</span> of the thermodynamic temperature of the <strong>Triple Point of Water</strong>. The triple point is the unique invariant state where solid ice, liquid water, and saturated water vapor coexist in simultaneous three-phase equilibrium in an evacuated cell:
          </p>

          <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-around gap-3 text-center font-mono">
            <div>
              <span className="text-xs text-cyan-300/70 block">Triple Point Temperature</span>
              <span className="text-base font-bold text-cyan-300">T_tr = 273.16 K (0.01°C)</span>
            </div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div>
              <span className="text-xs text-cyan-300/70 block">Saturated Vapor Pressure</span>
              <span className="text-base font-bold text-cyan-300">P_tr = 611.657 Pa (~4.587 mmHg)</span>
            </div>
          </div>

          <p className="text-white/70">
            <strong>Key Distinction for Students:</strong> Under the post-2019 definition, <InlineMath math="k_B" /> is exact without uncertainty, while the triple point of water is an experimentally realized reference on the International Temperature Scale (ITS-90) with an ultra-low experimental uncertainty (<InlineMath math="T_{\text{tr}} = 273.1600 \pm 0.0001\text{ K}" />).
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
          Synchronized Multi-Scale Thermometry Simulator
        </h2>
        <p className="text-sm text-white/70 font-sans">
          Explore benchmark temperatures, observe synchronized mercury column height, and test custom arbitrary scales.
        </p>

        <TemperatureScaleLab />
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
              Example 01 • Faulty Thermometer Calibration
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Scale Interpolation
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            A faulty mercury thermometer has its lower fixed point marked as -2.0°C and its upper fixed point marked as 98.0°C. If this thermometer reads 28.0°C in an oil bath, calculate the true temperature of the bath in degrees Celsius, Kelvin, and Fahrenheit.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Set up the linear calibration equation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{T_{\\text{faulty}} - \\text{LFP}_{\\text{faulty}}}{\\text{UFP}_{\\text{faulty}} - \\text{LFP}_{\\text{faulty}}} = \\frac{C - 0}{100 - 0}') }} />
            <p className="text-white/70 font-sans">Given: T_faulty = 28.0°C, LFP = -2.0°C, UFP = 98.0°C</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Solve for true Celsius temperature C</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\frac{28.0 - (-2.0)}{98.0 - (-2.0)} = \\frac{C}{100} \\implies \\frac{30.0}{100.0} = \\frac{C}{100}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('C = \\frac{30.0}{100.0} \\times 100 = \\mathbf{30.00^\\circ\\text{C}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Convert to Kelvin and Fahrenheit</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_K = C + 273.15 = 30.00 + 273.15 = \\mathbf{303.15\\text{ K}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T_F = \\frac{9}{5} C + 32 = \\frac{9}{5}(30.00) + 32 = 54.0 + 32 = \\mathbf{86.00^\\circ\\text{F}}') }} />
          </div>
          <p className="text-xs text-white/50 italic">
            Physical Insight: The faulty thermometer under-reads by 2°C at the bottom and under-reads by 2°C at the top. The span between markings is 100 units, so it simply shifts all readings downward by 2°C uniformly.
          </p>
        </div>

        {/* Example 2 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 02 • Platinum Resistance Thermometer (PRT)
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Electrical Thermometry
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            The electrical resistance of the platinum wire of a resistance thermometer is measured as <span className="font-mono text-amber-300">R_0 = 8.000\,\Omega</span> at the ice point (0°C) and <span className="font-mono text-amber-300">R_{'{ 100 }'} = 11.200\,\Omega</span> at the steam point (100°C). When placed inside a chemical reactor, the resistance is recorded as <span className="font-mono text-amber-300">R_t = 14.400\,\Omega</span>. Assuming linear resistance variation, find the temperature of the reactor.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Write the resistance-temperature linear relation</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('t = \\frac{R_t - R_0}{R_{100} - R_0} \\times 100^\\circ\\text{C}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Substitute given resistance values</span>
            <p className="text-white/70">R_t - R_0 = 14.400 - 8.000 = 6.400 Ω</p>
            <p className="text-white/70">R_100 - R_0 = 11.200 - 8.000 = 3.200 Ω</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Compute reactor temperature</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('t = \\left( \\frac{6.400}{3.200} \\right) \\times 100 = 2.000 \\times 100 = \\mathbf{200.00^\\circ\\text{C}}') }} />
            <div dangerouslySetInnerHTML={{ __html: renderMath('T = 200.00 + 273.15 = \\mathbf{473.15\\text{ K}}') }} />
          </div>
        </div>

        {/* Example 3 */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-3 font-sans">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="font-mono font-bold text-xs uppercase text-amber-400">
              Example 03 • Temperature Difference vs Absolute Reading
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/60">
              Interval Conversion
            </span>
          </div>
          <p className="text-sm font-medium text-white/90">
            During an industrial heat treatment process, the temperature of an alloy rises by <span className="font-mono text-amber-300">ΔT = 45.0°C</span>. Express this temperature rise in: (a) Kelvin, (b) degrees Fahrenheit, and (c) Rankine.
          </p>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-xs text-white/80 font-mono">
            <span className="text-amber-400 font-bold block font-sans">Step 1: Temperature interval in Kelvin</span>
            <p className="text-white/70 font-sans">Because 1 degree Celsius step equals 1 Kelvin step:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T_K = \\Delta T_C = \\mathbf{45.0\\text{ K}}') }} />
            <p className="text-amber-300 text-[11px] font-sans italic">Note: Never add 273.15 to a temperature difference!</p>

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 2: Temperature interval in Fahrenheit</span>
            <p className="text-white/70 font-sans">Because 100 Celsius divisions equal 180 Fahrenheit divisions:</p>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T_F = \\frac{9}{5} \\Delta T_C = \\frac{9}{5} \\times 45.0 = \\mathbf{81.0^\\circ\\text{F}}') }} />

            <span className="text-amber-400 font-bold block font-sans pt-1">Step 3: Temperature interval in Rankine</span>
            <div dangerouslySetInnerHTML={{ __html: renderMath('\\Delta T_R = \\Delta T_F = \\mathbf{81.0^\\circ\\text{R}}') }} />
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
          Critical Examination Pitfalls
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 1: Adding 273.15 to a Temperature Difference</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              If a problem states that &quot;the temperature increases by 20°C&quot;, students often erroneously write <span className="font-mono text-red-300">ΔT = 293.15 K</span>! That is completely wrong. A temperature difference of 20°C corresponds to an increase of exactly <strong>20 K</strong>, because the size of 1 degree Celsius is identical to 1 Kelvin.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Trap 2: Assuming Nonlinear Thermometers Scale Linearly</span>
            </div>
            <p className="text-white/70 leading-relaxed">
              Two different thermometers (e.g. mercury-in-glass vs resistance) calibrated at 0°C and 100°C agree at 0°C and 100°C by definition. But at intermediate temperatures (e.g. ~50°C), they may differ by fractions of a degree because mercury expansion and platinum resistance do not have perfectly identical quadratic thermal responses.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 07: SUMMARY TABLE ──────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-[12px] font-bold uppercase tracking-wider text-amber-400">
            Section 07 • Scale Reference Matrix
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Comparison of Standard Temperature Scales
        </h2>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]/60 font-sans text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 font-mono text-amber-400">
                <th className="p-3">Scale Name</th>
                <th className="p-3">Symbol</th>
                <th className="p-3">Ice Point (LFP)</th>
                <th className="p-3">Steam Point (UFP)</th>
                <th className="p-3">Total Divisions</th>
                <th className="p-3">Absolute Zero</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-mono">
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Celsius</td>
                <td className="p-3 text-amber-300">°C</td>
                <td className="p-3">0°</td>
                <td className="p-3">100°</td>
                <td className="p-3">100</td>
                <td className="p-3 text-red-400">-273.15°C</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Kelvin (SI)</td>
                <td className="p-3 text-cyan-300">K</td>
                <td className="p-3">273.15 K</td>
                <td className="p-3">373.15 K</td>
                <td className="p-3">100</td>
                <td className="p-3 text-red-400">0.00 K</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Fahrenheit</td>
                <td className="p-3 text-purple-300">°F</td>
                <td className="p-3">32°</td>
                <td className="p-3">212°</td>
                <td className="p-3">180</td>
                <td className="p-3 text-red-400">-459.67°F</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white font-sans">Rankine</td>
                <td className="p-3 text-emerald-300">°R</td>
                <td className="p-3">491.67°</td>
                <td className="p-3">671.67°</td>
                <td className="p-3">180</td>
                <td className="p-3 text-red-400">0.00°R</td>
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
            <span>{isCompleted ? 'Module 02 Completed' : 'Mark Module 02 Complete'}</span>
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
              <span>Next: Ideal-Gas Equation &amp; Absolute Temp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
