'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Flame,
  Gauge,
  Wind,
  Maximize2,
  Sparkles,
  Droplets,
  Layers,
  Sun,
  TrendingDown,
  Play,
  RotateCcw,
  Zap,
  Info
} from 'lucide-react';

/* ── KaTeX Math Expressions ────────────────────────────────────────────────── */

export function MathExpression({ expr, className = '' }: { expr: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <div
      className={`overflow-x-auto py-1 text-center font-serif ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function InlineMath({ expr, className = '' }: { expr: string; className?: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(expr, {
        displayMode: false,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return expr;
    }
  }, [expr]);

  return (
    <span
      className={`inline-block font-serif ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Visual 1: Thermometric Scales & Scale Conversion ────────────────────── */
export function ThermometricScalesVisual() {
  const [celsiusInput, setCelsiusInput] = useState<number>(25);

  const fahrenheit = (celsiusInput * 9) / 5 + 32;
  const kelvin = celsiusInput + 273.15;

  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Thermometric Scales Comparison &amp; Conversion
          </span>
        </div>
        <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Linear Calibration
        </span>
      </div>

      <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] text-center">
        <span className="text-[10px] font-mono text-slate-400 block mb-1">
          Universal Linear Two-Point Scale Relationship:
        </span>
        <MathExpression
          expr="\frac{T - \text{LFP}}{\text{UFP} - \text{LFP}} = \text{const} \implies \frac{C}{100} = \frac{F - 32}{180} = \frac{K - 273.15}{100}"
          className="text-amber-300 text-xs sm:text-sm"
        />
      </div>

      {/* SVG Comparison Columns */}
      <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
        <div className="p-2 rounded bg-amber-500/5 border border-amber-500/20 space-y-1">
          <span className="text-amber-400 font-bold block">Celsius (°C)</span>
          <div className="text-slate-300">UFP: 100°C</div>
          <div className="text-slate-300">LFP: 0°C</div>
          <div className="text-amber-200 font-bold text-xs pt-1">{celsiusInput.toFixed(1)} °C</div>
        </div>

        <div className="p-2 rounded bg-sky-500/5 border border-sky-500/20 space-y-1">
          <span className="text-sky-400 font-bold block">Fahrenheit (°F)</span>
          <div className="text-slate-300">UFP: 212°F</div>
          <div className="text-slate-300">LFP: 32°F</div>
          <div className="text-sky-200 font-bold text-xs pt-1">{fahrenheit.toFixed(1)} °F</div>
        </div>

        <div className="p-2 rounded bg-violet-500/5 border border-violet-500/20 space-y-1">
          <span className="text-violet-400 font-bold block">Kelvin (K)</span>
          <div className="text-slate-300">UFP: 373.15 K</div>
          <div className="text-slate-300">LFP: 273.15 K</div>
          <div className="text-violet-200 font-bold text-xs pt-1">{kelvin.toFixed(1)} K</div>
        </div>
      </div>

      {/* Quick interactive slider */}
      <div className="space-y-1 pt-1">
        <div className="flex justify-between text-[11px] text-slate-300 font-mono">
          <span>Set Temperature (°C):</span>
          <span className="text-amber-400 font-bold">{celsiusInput} °C</span>
        </div>
        <input
          type="range"
          min={-100}
          max={150}
          value={celsiusInput}
          onChange={(e) => setCelsiusInput(Number(e.target.value))}
          className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[9px] font-mono text-slate-400">
          <span>-100°C</span>
          <span className="text-amber-400/80">-40°C (°C = °F)</span>
          <span>0°C (Ice)</span>
          <span>100°C (Steam)</span>
          <span>150°C</span>
        </div>
      </div>

      <div className="text-[11px] text-slate-300 leading-relaxed bg-[#10131C] p-2.5 rounded-lg border border-white/[0.06]">
        <strong className="text-amber-300 font-mono text-[10px] uppercase block mb-0.5">
          High-Yield Exam Benchmarks:
        </strong>
        • <InlineMath expr="-40^\circ\text{C} = -40^\circ\text{F}" /> is the unique point of numerical coincidence.
        <br />
        • Triple point of water standard: <InlineMath expr="T_{\text{tr}} = 273.16\,\text{K} = 0.01^\circ\text{C}" /> at <InlineMath expr="611.65\,\text{Pa}" /> (<InlineMath expr="4.58\,\text{mm}\,\text{Hg}" />).
      </div>
    </div>
  );
}

/* ── Visual 2: Thermal Expansion, Potential Well & Thermal Stress ────────── */
export function ThermalExpansionStressVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-orange-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Thermal Expansion &amp; Thermal Stress Mechanisms
          </span>
        </div>
        <span className="text-[10px] font-mono text-orange-300 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
          α : β : γ = 1 : 2 : 3
        </span>
      </div>

      {/* SVG Diagram showing Anharmonic Well + Clamped Rod */}
      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 160" className="w-full h-auto max-h-[170px]" fill="none">
          {/* Left panel: Anharmonic Potential Curve */}
          <g transform="translate(10, 10)">
            <rect x="0" y="0" width="180" height="135" rx="6" fill="#0E121D" stroke="#ffffff10" />
            <text x="90" y="18" fill="#F97316" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              ANHARMONIC WELL U(r)
            </text>

            {/* Axes */}
            <line x1="20" y1="115" x2="165" y2="115" stroke="#64748B" strokeWidth="1" />
            <line x1="20" y1="115" x2="20" y2="25" stroke="#64748B" strokeWidth="1" />
            <text x="165" y="125" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">r (separation)</text>
            <text x="15" y="25" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">U(r)</text>

            {/* Asymmetric Lennard-Jones style curve */}
            <path
              d="M 28 32 C 34 85 45 110 58 110 C 85 110 115 80 155 75"
              stroke="#FB923C"
              strokeWidth="2"
              fill="none"
            />

            {/* Energy levels T1 and T2 */}
            <line x1="33" y1="95" x2="85" y2="95" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2,2" />
            <circle cx="59" cy="95" r="2.5" fill="#38BDF8" />
            <text x="90" y="98" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">r₀ (at T₁)</text>

            <line x1="30" y1="70" x2="125" y2="70" stroke="#EF4444" strokeWidth="1" strokeDasharray="2,2" />
            <circle cx="77" cy="70" r="2.5" fill="#EF4444" />
            <text x="130" y="73" fill="#EF4444" fontSize="7.5" fontFamily="monospace">⟨r⟩₂ &gt; r₀ (T₂ &gt; T₁)</text>

            <text x="90" y="130" fill="#94A3B8" fontSize="7" textAnchor="middle" fontFamily="sans-serif">
              Asymmetry forces mean r to increase
            </text>
          </g>

          {/* Right panel: Clamped Thermal Stress */}
          <g transform="translate(205, 10)">
            <rect x="0" y="0" width="245" height="135" rx="6" fill="#0E121D" stroke="#ffffff10" />
            <text x="122" y="18" fill="#F97316" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              RIGIDLY CLAMPED THERMAL STRESS
            </text>

            {/* Rigid rigid walls */}
            <rect x="15" y="35" width="12" height="60" fill="#334155" stroke="#64748B" />
            <line x1="15" y1="35" x2="8" y2="45" stroke="#64748B" strokeWidth="1" />
            <line x1="15" y1="55" x2="8" y2="65" stroke="#64748B" strokeWidth="1" />
            <line x1="15" y1="75" x2="8" y2="85" stroke="#64748B" strokeWidth="1" />

            <rect x="215" y="35" width="12" height="60" fill="#334155" stroke="#64748B" />
            <line x1="227" y1="35" x2="234" y2="45" stroke="#64748B" strokeWidth="1" />
            <line x1="227" y1="55" x2="234" y2="65" stroke="#64748B" strokeWidth="1" />
            <line x1="227" y1="75" x2="234" y2="85" stroke="#64748B" strokeWidth="1" />

            {/* Compressed metal bar */}
            <rect x="27" y="50" width="188" height="30" rx="3" fill="#EA580C" fillOpacity="0.3" stroke="#F97316" strokeWidth="1.5" />
            <text x="121" y="68" fill="#FDBA74" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
              Metal Rod (L₀, Y, α, A)
            </text>

            {/* Inward stress force arrows */}
            <path d="M 40 65 L 60 65 M 50 60 L 40 65 L 50 70" stroke="#F87171" strokeWidth="2" strokeLinecap="round" />
            <path d="M 202 65 L 182 65 M 192 60 L 202 65 L 192 70" stroke="#F87171" strokeWidth="2" strokeLinecap="round" />

            <text x="121" y="105" fill="#EF4444" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              Thermal Stress σ = Y α ΔT
            </text>
            <text x="121" y="118" fill="#94A3B8" fontSize="7.5" textAnchor="middle" fontFamily="monospace">
              Compressive Force F = Y A α ΔT
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-orange-400 font-mono text-[10px] uppercase block">
            Expansion Coefficients:
          </strong>
          <MathExpression
            expr="\alpha = \frac{\Delta L}{L_0 \Delta T}, \quad \beta \approx 2\alpha, \quad \gamma \approx 3\alpha"
            className="text-orange-300 text-xs"
          />
          <p className="text-[10px] text-slate-400">
            Density at temperature <InlineMath expr="T" />: <InlineMath expr="\rho \approx \rho_0 (1 - \gamma \Delta T)" />.
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-sky-400 font-mono text-[10px] uppercase block">
            Anomalous Expansion of Water:
          </strong>
          <p className="text-[10.5px] leading-relaxed">
            Between <InlineMath expr="0^\circ\text{C}" /> and <InlineMath expr="4^\circ\text{C}" />, water contracts on heating (<InlineMath expr="\gamma < 0" />).
            Maximum density occurs at <InlineMath expr="4^\circ\text{C}" /> (<InlineMath expr="1000\,\text{kg/m}^3" />). Ice floats, preserving lakes from freezing bottom-up.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 3: Calorimetry & 5-Stage Phase Change Heating Curve ──────────── */
export function CalorimetryPhaseHeatingCurveVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            5-Stage Water Heating Curve &amp; Latent Heat Plateaus
          </span>
        </div>
        <span className="text-[10px] font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
          Q = mcΔT + mL
        </span>
      </div>

      {/* SVG Heating Curve */}
      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 500 170" className="w-full h-auto max-h-[180px]" fill="none">
          {/* Grid and Axes */}
          <line x1="50" y1="140" x2="480" y2="140" stroke="#64748B" strokeWidth="1.2" />
          <line x1="50" y1="140" x2="50" y2="20" stroke="#64748B" strokeWidth="1.2" />
          <text x="480" y="152" fill="#94A3B8" fontSize="8.5" textAnchor="end" fontFamily="monospace">Heat Added Q (kJ) →</text>
          <text x="45" y="20" fill="#94A3B8" fontSize="8.5" textAnchor="end" fontFamily="monospace">T (°C)</text>

          {/* Temperature Tick Marks */}
          <line x1="45" y1="140" x2="50" y2="140" stroke="#64748B" />
          <text x="40" y="143" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">-20°</text>

          <line x1="45" y1="110" x2="50" y2="110" stroke="#64748B" />
          <text x="40" y="113" fill="#38BDF8" fontSize="8" fontWeight="bold" textAnchor="end" fontFamily="monospace">0°</text>
          <line x1="50" y1="110" x2="480" y2="110" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="3,3" strokeOpacity="0.4" />

          <line x1="45" y1="45" x2="50" y2="45" stroke="#64748B" />
          <text x="40" y="48" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="end" fontFamily="monospace">100°</text>
          <line x1="50" y1="45" x2="480" y2="45" stroke="#F59E0B" strokeWidth="0.8" strokeDasharray="3,3" strokeOpacity="0.4" />

          {/* 5-Stage Heating Path */}
          {/* Stage 1: Ice warming */}
          <path d="M 50 140 L 90 110" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="65" y="120" fill="#38BDF8" fontSize="7.5" fontWeight="bold" fontFamily="monospace">1. Ice Warm</text>

          {/* Stage 2: Ice Melting Plateau (L_f = 334 kJ/kg) */}
          <path d="M 90 110 L 160 110" stroke="#A855F7" strokeWidth="3" />
          <text x="125" y="103" fill="#C084FC" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            2. Melting (L_f)
          </text>

          {/* Stage 3: Water warming (higher specific heat -> gentler slope) */}
          <path d="M 160 110 L 260 45" stroke="#06B6D4" strokeWidth="2.5" />
          <text x="215" y="80" fill="#22D3EE" fontSize="7.5" fontWeight="bold" fontFamily="monospace">3. Liquid Water</text>

          {/* Stage 4: Boiling Plateau (L_v = 2260 kJ/kg, ~6.8x longer than L_f) */}
          <path d="M 260 45 L 430 45" stroke="#F59E0B" strokeWidth="3" />
          <text x="345" y="38" fill="#FBBF24" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            4. Boiling Plateau (L_v = 2260 kJ/kg)
          </text>

          {/* Stage 5: Steam warming */}
          <path d="M 430 45 L 475 25" stroke="#EF4444" strokeWidth="2.5" />
          <text x="455" y="20" fill="#F87171" fontSize="7.5" fontWeight="bold" fontFamily="monospace">5. Steam</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-purple-300 font-mono text-[10px] uppercase block">
            Principle of Calorimetry:
          </strong>
          <MathExpression expr="\sum Q = 0 \implies Q_{\text{lost}} = Q_{\text{gained}}" className="text-purple-300 text-xs" />
          <p className="text-[10px] text-slate-400">
            Water equivalent of calorimeter: <InlineMath expr="W = m_{\text{cal}} \frac{c_{\text{cal}}}{c_w}" />.
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <strong className="text-amber-300 font-mono text-[10px] uppercase block">
            Latent Heat Values (Must Memorize):
          </strong>
          <p className="text-[10.5px] leading-relaxed">
            • <InlineMath expr="L_f = 3.34 \times 10^5\,\text{J/kg} = 80\,\text{cal/g}" />
            <br />
            • <InlineMath expr="L_v = 2.26 \times 10^6\,\text{J/kg} = 540\,\text{cal/g}" /> (plateau is 6.8× longer!)
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 4: Heat Transfer — Conduction & Radiation ────────────────────── */
export function HeatTransferConductionRadiationVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <Sun className="w-4 h-4 text-rose-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Heat Transfer: Conduction &amp; Radiation Laws
          </span>
        </div>
        <span className="text-[10px] font-mono text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
          Fourier &amp; Stefan-Boltzmann
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
        {/* Conduction */}
        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] space-y-2">
          <div className="flex items-center gap-1.5 text-sky-400 font-mono text-xs font-bold uppercase">
            <span>Fourier's Law of Conduction</span>
          </div>
          <MathExpression
            expr="H = \frac{dQ}{dt} = \frac{kA(T_1 - T_2)}{L} = \frac{\Delta T}{R_{\text{th}}}"
            className="text-sky-300 text-xs"
          />
          <p className="text-[10.5px] text-slate-300 leading-relaxed">
            Thermal Resistance: <InlineMath expr="R_{\text{th}} = \frac{L}{kA}" />
            <br />
            • Series composite slabs: <InlineMath expr="R_{\text{eq}} = R_1 + R_2" />
            <br />
            • Parallel composite slabs: <InlineMath expr="\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2}" />
          </p>
        </div>

        {/* Radiation */}
        <div className="p-3 rounded-lg bg-[#121622] border border-white/[0.06] space-y-2">
          <div className="flex items-center gap-1.5 text-rose-400 font-mono text-xs font-bold uppercase">
            <span>Stefan-Boltzmann &amp; Wien's Law</span>
          </div>
          <MathExpression
            expr="P_{\text{net}} = \varepsilon \sigma A (T^4 - T_s^4), \quad \lambda_{\max} T = b"
            className="text-rose-300 text-xs"
          />
          <p className="text-[10.5px] text-slate-300 leading-relaxed">
            • Stefan constant: <InlineMath expr="\sigma \approx 5.67 \times 10^{-8}\,\text{W/(m}^2\cdot\text{K}^4)" />
            <br />
            • Wien constant: <InlineMath expr="b \approx 2.898 \times 10^{-3}\,\text{m}\cdot\text{K}" />
            <br />
            • As <InlineMath expr="T \uparrow" />, peak wavelength <InlineMath expr="\lambda_{\max} \downarrow" /> (blue-shift).
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Visual 5: Newton's Law of Cooling & Exponential Decay ───────────────── */
export function NewtonsCoolingDecayVisual() {
  return (
    <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0D14] border border-white/[0.08] space-y-3 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-white tracking-wide uppercase">
            Newton's Law of Cooling Dynamics
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          dT/dt = -k(T - T_s)
        </span>
      </div>

      <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] text-center">
        <span className="text-[10px] font-mono text-slate-400 block mb-1">
          Exact Analytical Temperature Equation:
        </span>
        <MathExpression
          expr="T(t) = T_s + (T_0 - T_s) e^{-kt}, \quad t_{1/2} = \frac{\ln 2}{k} \approx \frac{0.693}{k}"
          className="text-emerald-300 text-xs sm:text-sm"
        />
      </div>

      <div className="text-[11px] text-slate-300 leading-relaxed bg-[#10131C] p-2.5 rounded-lg border border-white/[0.06]">
        <strong className="text-emerald-300 font-mono text-[10px] uppercase block mb-0.5">
          NCERT Average Rate Approximation vs Exact:
        </strong>
        When cooling from <InlineMath expr="T_1" /> to <InlineMath expr="T_2" /> over <InlineMath expr="\Delta t" />:
        <MathExpression
          expr="\frac{T_1 - T_2}{\Delta t} = k \left( \frac{T_1 + T_2}{2} - T_s \right)"
          className="text-emerald-200 text-xs my-1"
        />
        Valid only when <InlineMath expr="(T_1 - T_2)" /> is small compared to <InlineMath expr="(T_1 - T_s)" />. For large temperature drops, integrate the exact exponential.
      </div>
    </div>
  );
}

/* ── Interactive Simulator 1: Thermal Expansion & Clamped Stress ─────────── */
export function InteractiveThermalExpansionStressSimulator() {
  const materials = [
    { name: 'Steel', alpha: 1.2e-5, Y: 200e9, color: '#94A3B8' },
    { name: 'Copper', alpha: 1.7e-5, Y: 110e9, color: '#FB923C' },
    { name: 'Brass', alpha: 1.9e-5, Y: 100e9, color: '#FBBF24' },
    { name: 'Aluminum', alpha: 2.4e-5, Y: 70e9, color: '#38BDF8' },
    { name: 'Invar', alpha: 0.09e-5, Y: 140e9, color: '#A78BFA' }
  ];

  const [matIndex, setMatIndex] = useState(0);
  const [L0, setL0] = useState<number>(2.0); // meters
  const [deltaT, setDeltaT] = useState<number>(50); // Kelvin or Celsius
  const [areaCm2, setAreaCm2] = useState<number>(10); // cm^2

  const selectedMat = materials[matIndex];
  const areaM2 = areaCm2 * 1e-4;

  // Free expansion: deltaL = L0 * alpha * deltaT
  const deltaL_mm = L0 * selectedMat.alpha * deltaT * 1000;
  // Clamped stress: sigma = Y * alpha * deltaT
  const stress_MPa = (selectedMat.Y * selectedMat.alpha * deltaT) / 1e6;
  // Clamped force: F = sigma * A
  const force_kN = (stress_MPa * 1e6 * areaM2) / 1e3;

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-orange-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <Maximize2 className="w-4 h-4 text-orange-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Thermal Expansion &amp; Clamped Stress Lab
          </span>
        </div>
        <span className="text-[10px] font-mono text-orange-300 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
          Live Physics Sim
        </span>
      </div>

      {/* Material Selector Pills */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-mono text-slate-400 block">Select Material:</span>
        <div className="flex flex-wrap gap-1.5">
          {materials.map((m, idx) => (
            <button
              key={m.name}
              onClick={() => setMatIndex(idx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                matIndex === idx
                  ? 'bg-orange-500 text-slate-950 font-bold shadow-md shadow-orange-500/20'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Rod Length L₀:</span>
            <span className="text-orange-400 font-bold">{L0.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={5.0}
            step={0.1}
            value={L0}
            onChange={(e) => setL0(Number(e.target.value))}
            className="w-full accent-orange-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Temp Change ΔT:</span>
            <span className="text-orange-400 font-bold">{deltaT > 0 ? `+${deltaT}` : deltaT} °C</span>
          </div>
          <input
            type="range"
            min={-40}
            max={150}
            step={5}
            value={deltaT}
            onChange={(e) => setDeltaT(Number(e.target.value))}
            className="w-full accent-orange-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Cross Area A:</span>
            <span className="text-orange-400 font-bold">{areaCm2} cm²</span>
          </div>
          <input
            type="range"
            min={1}
            max={50}
            step={1}
            value={areaCm2}
            onChange={(e) => setAreaCm2(Number(e.target.value))}
            className="w-full accent-orange-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Numerical Results Grid */}
      <div className="grid grid-cols-3 gap-2 text-center font-mono">
        <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20">
          <span className="text-[10px] text-orange-300 block">Free Expansion ΔL</span>
          <span className="text-base sm:text-lg font-bold text-orange-400">
            {deltaL_mm >= 0 ? `+${deltaL_mm.toFixed(3)}` : deltaL_mm.toFixed(3)} mm
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">ΔL = L₀ α ΔT</span>
        </div>

        <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20">
          <span className="text-[10px] text-red-300 block">Clamped Stress σ</span>
          <span className="text-base sm:text-lg font-bold text-red-400">
            {Math.abs(stress_MPa).toFixed(1)} MPa
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">
            {stress_MPa >= 0 ? 'Compressive' : 'Tensile'} (Y α ΔT)
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">Clamped Force F</span>
          <span className="text-base sm:text-lg font-bold text-amber-400">
            {Math.abs(force_kN).toFixed(2)} kN
          </span>
          <span className="text-[9px] text-slate-400 block mt-0.5">F = σ · A</span>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Simulator 2: Newton's Law of Cooling ────────────────────── */
export function InteractiveNewtonsCoolingSimulator() {
  const [T0, setT0] = useState<number>(80); // Initial °C
  const [Ts, setTs] = useState<number>(20); // Surrounding °C
  const [k, setK] = useState<number>(0.05); // min^-1
  const [elapsedMin, setElapsedMin] = useState<number>(10);

  // Exact: T(t) = Ts + (T0 - Ts) * exp(-k*t)
  const currentTemp = Ts + (T0 - Ts) * Math.exp(-k * elapsedMin);
  const coolingRate = k * (currentTemp - Ts);
  const halfLife = Math.log(2) / k;

  // Approximate NCERT rate calculation for comparison:
  // (T0 - T_approx) / elapsedMin = k * [ (T0 + T_approx)/2 - Ts ]
  // T0 - T_approx = k * dt * (T0 + T_approx)/2 - k * dt * Ts
  // T_approx * (1 + k*dt/2) = T0 * (1 - k*dt/2) + k * dt * Ts
  const kdt2 = (k * elapsedMin) / 2;
  const approxTemp =
    kdt2 < 1 ? (T0 * (1 - kdt2) + k * elapsedMin * Ts) / (1 + kdt2) : currentTemp;

  return (
    <div className="p-3.5 sm:p-5 rounded-2xl bg-[#0B0D14] border border-emerald-500/30 space-y-4 font-heading">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-4 h-4 text-emerald-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
            Newton's Law of Cooling Simulator
          </span>
        </div>
        <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          Decay Curve &amp; NCERT Approx
        </span>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Initial T₀:</span>
            <span className="text-emerald-400 font-bold">{T0} °C</span>
          </div>
          <input
            type="range"
            min={40}
            max={100}
            step={2}
            value={T0}
            onChange={(e) => setT0(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Ambient T_s:</span>
            <span className="text-sky-400 font-bold">{Ts} °C</span>
          </div>
          <input
            type="range"
            min={10}
            max={35}
            step={1}
            value={Ts}
            onChange={(e) => setTs(Number(e.target.value))}
            className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Constant k:</span>
            <span className="text-emerald-400 font-bold">{k.toFixed(2)} min⁻¹</span>
          </div>
          <input
            type="range"
            min={0.01}
            max={0.12}
            step={0.01}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="w-full accent-emerald-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>

        <div className="p-2.5 rounded-lg bg-[#121622] border border-white/[0.06] space-y-1">
          <div className="flex justify-between text-slate-300">
            <span>Time t:</span>
            <span className="text-amber-400 font-bold">{elapsedMin} min</span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            step={1}
            value={elapsedMin}
            onChange={(e) => setElapsedMin(Number(e.target.value))}
            className="w-full accent-amber-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Decay Curve */}
      <div className="w-full bg-[#121622] rounded-lg p-2.5 border border-white/[0.06]">
        <svg viewBox="0 0 460 130" className="w-full h-auto max-h-[140px]" fill="none">
          {/* Axes */}
          <line x1="40" y1="110" x2="440" y2="110" stroke="#64748B" strokeWidth="1" />
          <line x1="40" y1="110" x2="40" y2="15" stroke="#64748B" strokeWidth="1" />
          <text x="440" y="122" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">Time t (min) →</text>
          <text x="35" y="15" fill="#94A3B8" fontSize="8" textAnchor="end" fontFamily="monospace">T (°C)</text>

          {/* Ambient Line Asymptote */}
          <line x1="40" y1="95" x2="440" y2="95" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" />
          <text x="440" y="92" fill="#38BDF8" fontSize="7.5" textAnchor="end" fontFamily="monospace">T_s = {Ts}°C</text>

          {/* Plot curve */}
          {(() => {
            const points: string[] = [];
            for (let t = 0; t <= 60; t += 2) {
              const temp = Ts + (T0 - Ts) * Math.exp(-k * t);
              const x = 40 + (t / 60) * 390;
              const y = 95 - ((temp - Ts) / (100 - 10)) * 75;
              points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
            }
            return (
              <polyline
                points={points.join(' ')}
                stroke="#10B981"
                strokeWidth="2.5"
                fill="none"
              />
            );
          })()}

          {/* Current elapsed point */}
          {(() => {
            const x = 40 + (elapsedMin / 60) * 390;
            const y = 95 - ((currentTemp - Ts) / (100 - 10)) * 75;
            return (
              <g>
                <circle cx={x} cy={y} r="4.5" fill="#F59E0B" stroke="#0B0D14" strokeWidth="1.5" />
                <line x1={x} y1={y} x2={x} y2="110" stroke="#F59E0B" strokeWidth="1" strokeDasharray="2,2" />
                <text x={x} y={Math.max(25, y - 8)} fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  {currentTemp.toFixed(1)}°C
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 block">Exact Temp T(t)</span>
          <span className="text-base font-bold text-emerald-400">{currentTemp.toFixed(1)} °C</span>
        </div>

        <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">NCERT Approx T</span>
          <span className="text-base font-bold text-amber-400">{approxTemp.toFixed(1)} °C</span>
        </div>

        <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20">
          <span className="text-[10px] text-sky-300 block">Cooling Half-Life</span>
          <span className="text-base font-bold text-sky-400">{halfLife.toFixed(1)} min</span>
        </div>

        <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Instant Rate |dT/dt|</span>
          <span className="text-base font-bold text-purple-400">{coolingRate.toFixed(2)} °C/min</span>
        </div>
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  ThermometricScalesVisual,
  ThermalExpansionStressVisual,
  CalorimetryPhaseHeatingCurveVisual,
  HeatTransferConductionRadiationVisual,
  NewtonsCoolingDecayVisual,
  InteractiveThermalExpansionStressSimulator,
  InteractiveNewtonsCoolingSimulator
};
