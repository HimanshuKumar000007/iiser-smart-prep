'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Activity,
  Zap,
  Gauge,
  Sliders,
  Sparkles,
  Flame,
  Thermometer,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Network
} from 'lucide-react';

/* ── KaTeX Mathematical Renderers ─────────────────────────────────────────── */

export function MathExpression({ math, display = false }: { math: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return math;
    }
  }, [math, display]);

  return (
    <span
      dangerouslySetInnerHTML={{ __html: html }}
      className={`inline-block text-cyan-200 ${display ? 'my-1 overflow-x-auto max-w-full' : ''}`}
    />
  );
}

export function InlineMath({ math }: { math: string }) {
  return <MathExpression math={math} display={false} />;
}

/* ───────────────────────────────────────────────────────────────────────────
   1. Interactive Drift Velocity & Microscopic Conduction Visualizer
   ─────────────────────────────────────────────────────────────────────────── */
export function InteractiveDriftVelocityVisualizer() {
  const [electricField, setElectricField] = useState<number>(20); // V/m
  const [relaxationTime, setRelaxationTime] = useState<number>(25); // fs (10^-15 s)
  const [electronDensity, setElectronDensity] = useState<number>(8.5); // x 10^28 m^-3

  // Physical constants
  // e = 1.6e-19 C, m_e = 9.1e-31 kg
  // e/m_e = 1.758e11 C/kg
  const e_over_m = 1.758e11;
  const tau_sec = relaxationTime * 1e-15;
  const n_val = electronDensity * 1e28;
  const e_charge = 1.6e-19;

  // vd = (e * E * tau) / m in m/s
  const vd_ms = e_over_m * electricField * tau_sec; // m/s
  const vd_mms = vd_ms * 1e3; // mm/s

  // Mobility mu = e * tau / m in m^2 / (V * s)
  const mobility = (e_over_m * tau_sec).toExponential(3);

  // Conductivity sigma = n * e^2 * tau / m in S/m
  const conductivity = (n_val * e_charge * e_over_m * tau_sec).toExponential(3);

  // Current density J = n * e * vd in A/m^2
  const currentDensity = (n_val * e_charge * vd_ms).toExponential(3);

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-white text-sm">
            Drift Mechanics & Microscopic Ohm’s Law
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/15 text-amber-300 border border-amber-500/30">
          I = neAv_d
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Slider 1: Electric Field */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Electric Field E</span>
            <span className="text-amber-300 font-bold">{electricField} V/m</span>
          </div>
          <input
            type="range"
            min={1}
            max={50}
            step={1}
            value={electricField}
            onChange={(e) => setElectricField(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        {/* Slider 2: Relaxation Time */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Relaxation Time τ</span>
            <span className="text-cyan-300 font-bold">{relaxationTime} fs</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={1}
            value={relaxationTime}
            onChange={(e) => setRelaxationTime(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        {/* Slider 3: Carrier Density */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Free Electron n</span>
            <span className="text-emerald-300 font-bold">{electronDensity} × 10²⁸ m⁻³</span>
          </div>
          <input
            type="range"
            min={2}
            max={15}
            step={0.5}
            value={electronDensity}
            onChange={(e) => setElectronDensity(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* Microscopic Particle Animation / Schematic */}
      <div className="relative h-28 w-full rounded-lg bg-[#070A12] border border-white/10 overflow-hidden flex items-center justify-center p-3">
        <svg className="w-full h-full" viewBox="0 0 500 100">
          <defs>
            <marker id="arrowE" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#F59E0B" />
            </marker>
            <marker id="arrowVd" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#06B6D4" />
            </marker>
          </defs>

          {/* Electric Field Vectors pointing Right */}
          <line x1="40" y1="20" x2="460" y2="20" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4,4" markerEnd="url(#arrowE)" />
          <text x="240" y="15" fill="#F59E0B" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Electric Field E → (causes net leftward electron drift)
          </text>

          {/* Fixed Lattice Cations */}
          {[60, 140, 220, 300, 380, 460].map((cx, i) => (
            <g key={i}>
              <circle cx={cx} cy="55" r="10" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
              <text x={cx} y="59" fill="#94A3B8" fontSize="11" fontWeight="bold" textAnchor="middle">+</text>
            </g>
          ))}

          {/* Drifting Electron trails */}
          {[100, 180, 260, 340, 420].map((ex, i) => (
            <g key={`e-${i}`}>
              <line x1={ex + 25} y1="78" x2={ex - 15} y2="78" stroke="#06B6D4" strokeWidth="2" markerEnd="url(#arrowVd)" />
              <circle cx={ex - 15} cy="78" r="4" fill="#06B6D4" />
              <text x={ex - 15} y="81" fill="#020617" fontSize="7" fontWeight="bold" textAnchor="middle">-</text>
            </g>
          ))}
          <text x="250" y="94" fill="#06B6D4" fontSize="10" fontFamily="monospace" textAnchor="middle">
            ← Net Electron Drift Velocity v_d
          </text>
        </svg>
      </div>

      {/* Computed Values Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Drift Speed v_d</span>
          <span className="text-amber-300 font-bold text-xs">{vd_mms.toFixed(3)} mm/s</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Mobility μ</span>
          <span className="text-cyan-300 font-bold text-xs">{mobility} m²/Vs</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Conductivity σ</span>
          <span className="text-emerald-300 font-bold text-xs">{conductivity} S/m</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Current Density J</span>
          <span className="text-rose-300 font-bold text-xs">{currentDensity} A/m²</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   2. Temperature Dependence of Resistivity Visualizer
   ─────────────────────────────────────────────────────────────────────────── */
export function TemperatureDependenceVisualizer() {
  const [material, setMaterial] = useState<'metal' | 'semiconductor' | 'alloy'>('metal');
  const [temperature, setTemperature] = useState<number>(300); // K

  // Material parameters
  const getResistivity = (mat: string, T: number) => {
    if (mat === 'metal') {
      // Copper: positive alpha ~ 0.0039 / K, rho_0 ~ 1.7e-8
      return 1.7e-8 * (1 + 0.0039 * (T - 293));
    } else if (mat === 'semiconductor') {
      // Silicon: exponential decrease rho ~ rho_0 * exp(Eg / 2kT)
      // Normalized representation for UI
      return 1000 * Math.exp(1200 / T);
    } else {
      // Nichrome / Manganin: very small alpha ~ 1e-4 / K
      return 1e-6 * (1 + 0.0001 * (T - 293));
    }
  };

  const currentRho = getResistivity(material, temperature);

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-rose-400" />
          <span className="font-bold text-white text-sm">
            Temperature Dependence & Material Classification
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/15 text-rose-300 border border-rose-500/30">
          ρ(T) = ρ₀[1 + αΔT]
        </span>
      </div>

      {/* Material Selector Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMaterial('metal')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'metal'
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Metals (Copper) [α &gt; 0]
        </button>
        <button
          onClick={() => setMaterial('semiconductor')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'semiconductor'
              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Semiconductors (Si) [α &lt; 0]
        </button>
        <button
          onClick={() => setMaterial('alloy')}
          className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-mono font-bold transition ${
            material === 'alloy'
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow'
              : 'bg-white/5 text-slate-400 border-white/10 hover:bg-white/10'
          }`}
        >
          Alloy (Nichrome) [α ≈ 0]
        </button>
      </div>

      {/* Temperature Slider */}
      <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
        <div className="flex justify-between font-mono text-[11px]">
          <span className="text-slate-400">Absolute Temperature T</span>
          <span className="text-rose-300 font-bold">{temperature} K ({temperature - 273} °C)</span>
        </div>
        <input
          type="range"
          min={50}
          max={800}
          step={5}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full accent-rose-500"
        />
      </div>

      {/* Interactive Characteristic Curve SVG */}
      <div className="h-32 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 400 110">
          {/* Axes */}
          <line x1="40" y1="10" x2="40" y2="90" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="90" x2="380" y2="90" stroke="#475569" strokeWidth="1.5" />
          <text x="35" y="15" fill="#94A3B8" fontSize="9" textAnchor="end" fontFamily="monospace">ρ</text>
          <text x="380" y="103" fill="#94A3B8" fontSize="9" textAnchor="end" fontFamily="monospace">T (K)</text>

          {/* Curves based on selected material */}
          {material === 'metal' && (
            <>
              {/* Nonlinear at low T, linear at high T */}
              <path
                d="M 40,85 C 80,84 120,78 200,60 L 370,25"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
              {/* Highlight operating point */}
              {(() => {
                const normX = 40 + ((temperature - 50) / 750) * 330;
                const normY = 85 - ((temperature - 50) / 750) * 60;
                return (
                  <circle cx={normX} cy={normY} r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
                );
              })()}
            </>
          )}

          {material === 'semiconductor' && (
            <>
              {/* Exponential decay curve */}
              <path
                d="M 50,15 Q 90,75 370,86"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="2.5"
              />
              {(() => {
                const frac = (temperature - 50) / 750;
                const normX = 40 + frac * 330;
                const normY = 15 + Math.pow(frac, 0.4) * 70;
                return (
                  <circle cx={normX} cy={normY} r="5" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="1.5" />
                );
              })()}
            </>
          )}

          {material === 'alloy' && (
            <>
              {/* Nearly horizontal line with high residual resistivity */}
              <path
                d="M 40,45 L 370,42"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
              />
              {(() => {
                const normX = 40 + ((temperature - 50) / 750) * 330;
                return (
                  <circle cx={normX} cy={44} r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                );
              })()}
            </>
          )}
        </svg>
      </div>

      {/* Physics Explanation Card */}
      <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-[11px] leading-relaxed text-slate-300">
        {material === 'metal' && (
          <p>
            <strong className="text-amber-300">Pure Metals (Positive α):</strong> Carrier density <InlineMath math="n" /> is constant. As <InlineMath math="T" /> rises, lattice ion vibrations (phonons) increase, shortening relaxation time <InlineMath math="\tau" />, causing resistivity <InlineMath math="\rho = m / (ne^2\tau)" /> to increase linearly.
          </p>
        )}
        {material === 'semiconductor' && (
          <p>
            <strong className="text-cyan-300">Semiconductors (Negative α):</strong> Thermal energy breaks covalent bonds across the bandgap <InlineMath math="E_g" />. The exponential surge in carrier concentration <InlineMath math="n(T) \propto e^{-E_g / (2k_BT)}" /> completely dominates the decrease in <InlineMath math="\tau" />, causing resistivity to drop sharply.
          </p>
        )}
        {material === 'alloy' && (
          <p>
            <strong className="text-emerald-300">Standard Alloys (Near-zero α):</strong> Alloys like Manganin, Constantan, and Nichrome have immense impurity scattering (high <InlineMath math="\rho_0" />) but virtually temperature-independent resistivity, making them ideal for standard resistance coils and metre bridges.
          </p>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   3. Interactive Cell EMF, Internal Resistance & Max Power Transfer
   ─────────────────────────────────────────────────────────────────────────── */
export function CellEmfInternalResistanceVisualizer() {
  const [emf, setEmf] = useState<number>(12); // V
  const [internalR, setInternalR] = useState<number>(2); // Ohms
  const [loadR, setLoadR] = useState<number>(4); // Ohms
  const [mode, setMode] = useState<'discharging' | 'charging'>('discharging');

  // Calculations
  const current = mode === 'discharging' ? emf / (loadR + internalR) : emf / (loadR + internalR);
  const vLost = current * internalR;
  const terminalVoltage = mode === 'discharging' ? emf - vLost : emf + vLost;
  const powerDelivered = Math.pow(current, 2) * loadR;
  const maxPower = Math.pow(emf, 2) / (4 * internalR);
  const efficiency = (loadR / (loadR + internalR)) * 100;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <BatteryCharging className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white text-sm">
            Cell EMF, Terminal Voltage & Max Power Transfer
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMode('discharging')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              mode === 'discharging'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Discharging (V = E - Ir)
          </button>
          <button
            onClick={() => setMode('charging')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono border transition ${
              mode === 'charging'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                : 'text-slate-400 border-white/5 hover:text-white'
            }`}
          >
            Charging (V = E + Ir)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* EMF Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Open-Circuit EMF E</span>
            <span className="text-emerald-300 font-bold">{emf} V</span>
          </div>
          <input
            type="range"
            min={2}
            max={24}
            step={1}
            value={emf}
            onChange={(e) => setEmf(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        {/* Internal Resistance Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">Internal Resistance r</span>
            <span className="text-rose-300 font-bold">{internalR} Ω</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={8}
            step={0.5}
            value={internalR}
            onChange={(e) => setInternalR(parseFloat(e.target.value))}
            className="w-full accent-rose-500"
          />
        </div>

        {/* Load Resistance Slider */}
        <div className="space-y-1 p-2.5 rounded-lg bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-slate-400">External Load R</span>
            <span className="text-cyan-300 font-bold">{loadR} Ω</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={15}
            step={0.5}
            value={loadR}
            onChange={(e) => setLoadR(parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Circuit Current I</span>
          <span className="text-cyan-300 font-bold text-xs">{current.toFixed(2)} A</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Terminal Voltage V</span>
          <span className="text-emerald-300 font-bold text-xs">{terminalVoltage.toFixed(2)} V</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Load Power P</span>
          <span className="text-amber-300 font-bold text-xs">{powerDelivered.toFixed(2)} W</span>
        </div>
        <div className="p-2 rounded bg-white/5 border border-white/5">
          <span className="text-[10px] text-slate-400 block">Efficiency η</span>
          <span className="text-purple-300 font-bold text-xs">{efficiency.toFixed(1)}%</span>
        </div>
      </div>

      {/* Power Transfer Theorem Notice */}
      <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-[11px] text-amber-200">
            <strong>Max Power Transfer Theorem:</strong> Peak load power occurs when <InlineMath math="R = r" /> ({internalR} Ω), yielding <InlineMath math="P_{\max} = E^2 / (4r)" /> = {maxPower.toFixed(2)} W at 50% efficiency.
          </span>
        </div>
        {loadR === internalR && (
          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold shrink-0">
            MATCHED!
          </span>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   4. Interactive Kirchhoff's Rules & 2-Loop Circuit Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function InteractiveKirchhoffLoopSimulator() {
  const [e1, setE1] = useState<number>(10); // V
  const [e2, setE2] = useState<number>(6); // V
  const [r1, setR1] = useState<number>(2); // Ohm
  const [r2, setR2] = useState<number>(3); // Ohm
  const [r3, setR3] = useState<number>(4); // Ohm (Common branch)

  // 2-Mesh DC Network Analysis:
  // Loop 1: E1 - I1*R1 - I3*R3 = 0  =>  (R1 + R3)*I1 + R3*I2 = E1
  // Loop 2: E2 - I2*R2 - I3*R3 = 0  =>  R3*I1 + (R2 + R3)*I2 = E2
  // Determinant D = (R1 + R3)*(R2 + R3) - R3^2
  const D = (r1 + r3) * (r2 + r3) - r3 * r3;
  const i1 = ((e1 * (r2 + r3)) - (e2 * r3)) / D;
  const i2 = ((e2 * (r1 + r3)) - (e1 * r3)) / D;
  const i3 = i1 + i2;

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Network className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white text-sm">
            Kirchhoff’s Rules: Junction (KCL) & Loop (KVL) Matrix
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
          ∑I = 0 & ∑ΔV = 0
        </span>
      </div>

      {/* Sliders for Sources & Resistors */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">EMF E₁</span>
            <span className="text-amber-300 font-bold">{e1}V</span>
          </div>
          <input
            type="range"
            min={0}
            max={20}
            step={1}
            value={e1}
            onChange={(e) => setE1(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Resistor R₁</span>
            <span className="text-amber-300 font-bold">{r1}Ω</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={r1}
            onChange={(e) => setR1(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Resistor R₃ (Shared)</span>
            <span className="text-purple-300 font-bold">{r3}Ω</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={r3}
            onChange={(e) => setR3(parseFloat(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Resistor R₂</span>
            <span className="text-emerald-300 font-bold">{r2}Ω</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={r2}
            onChange={(e) => setR2(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">EMF E₂</span>
            <span className="text-emerald-300 font-bold">{e2}V</span>
          </div>
          <input
            type="range"
            min={0}
            max={20}
            step={1}
            value={e2}
            onChange={(e) => setE2(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* Schematic Diagram of the Two-Mesh Network */}
      <div className="h-32 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 450 110">
          {/* Loop 1: Left Rectangle (x: 50 to 225) */}
          <rect x="50" y="25" width="175" height="60" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
          {/* Loop 2: Right Rectangle (x: 225 to 400) */}
          <rect x="225" y="25" width="175" height="60" fill="none" stroke="#10B981" strokeWidth="1.5" />

          {/* E1 Battery on Left */}
          <circle cx="50" cy="55" r="9" fill="#0B0E17" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="50" y="58" fill="#F59E0B" fontSize="8" fontWeight="bold" textAnchor="middle">E₁</text>

          {/* R1 on Top Left */}
          <rect x="110" y="20" width="35" height="10" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />
          <text x="127" y="28" fill="#FDE68A" fontSize="8" textAnchor="middle">R₁</text>

          {/* R3 in Middle Branch */}
          <rect x="220" y="45" width="10" height="30" fill="#1E293B" stroke="#A855F7" strokeWidth="1" />
          <text x="240" y="62" fill="#E9D5FF" fontSize="8">R₃</text>

          {/* R2 on Top Right */}
          <rect x="285" y="20" width="35" height="10" fill="#1E293B" stroke="#10B981" strokeWidth="1" />
          <text x="302" y="28" fill="#A7F3D0" fontSize="8" textAnchor="middle">R₂</text>

          {/* E2 Battery on Right */}
          <circle cx="400" cy="55" r="9" fill="#0B0E17" stroke="#10B981" strokeWidth="1.5" />
          <text x="400" y="58" fill="#10B981" fontSize="8" fontWeight="bold" textAnchor="middle">E₂</text>

          {/* Node A (Top Junction) */}
          <circle cx="225" cy="25" r="4" fill="#38BDF8" />
          <text x="225" y="18" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle">Junction A</text>

          {/* Node B (Bottom Junction) */}
          <circle cx="225" cy="85" r="4" fill="#38BDF8" />
          <text x="225" y="100" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle">Junction B</text>
        </svg>
      </div>

      {/* Solved Currents & KCL Check */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-center">
        <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/20">
          <span className="text-[10px] text-amber-300 block">Branch 1 Current I₁</span>
          <span className="text-white font-bold text-sm">{i1.toFixed(3)} A</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">{i1 >= 0 ? 'Flows into Junction A' : 'Flows out of Junction A'}</span>
        </div>
        <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 block">Branch 2 Current I₂</span>
          <span className="text-white font-bold text-sm">{i2.toFixed(3)} A</span>
          <span className="text-[9px] text-slate-400 block mt-0.5">{i2 >= 0 ? 'Flows into Junction A' : 'Flows out of Junction A'}</span>
        </div>
        <div className="p-2.5 rounded bg-purple-500/10 border border-purple-500/20">
          <span className="text-[10px] text-purple-300 block">Common Current I₃ = I₁ + I₂</span>
          <span className="text-white font-bold text-sm">{i3.toFixed(3)} A</span>
          <span className="text-[9px] text-emerald-400 block mt-0.5">✓ KCL Conserved</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────────────────────
   5. Interactive Wheatstone Bridge & Galvanometer Null Simulator
   ─────────────────────────────────────────────────────────────────────────── */
export function InteractiveWheatstoneBridgeSimulator() {
  const [p, setP] = useState<number>(10); // Ohm
  const [q, setQ] = useState<number>(20); // Ohm
  const [r, setR] = useState<number>(15); // Ohm
  const [s, setS] = useState<number>(30); // Ohm
  const [vIn, setVIn] = useState<number>(10); // V

  // Bridge node potentials:
  // Node B potential: V_B = V_In * Q / (P + Q)
  // Node D potential: V_D = V_In * S / (R + S)
  const vB = vIn * (q / (p + q));
  const vD = vIn * (s / (r + s));
  const deltaV = vB - vD;

  // Cross products for balance: P * S vs Q * R
  const ps = p * s;
  const qr = q * r;
  const isBalanced = Math.abs(ps - qr) < 1e-4;

  // Galvanometer deflection angle proportional to deltaV (-45 to 45 deg)
  const deflectionAngle = Math.max(-45, Math.min(45, (deltaV / vIn) * 90));

  return (
    <div className="p-4 rounded-xl bg-[#0B0E17] border border-white/10 space-y-4 text-xs select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white text-sm">
            Wheatstone Bridge Balance & Null Galvanometer
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
            isBalanced
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/50'
          }`}
        >
          {isBalanced ? '✓ BALANCED (I_G = 0)' : 'UNBALANCED (I_G ≠ 0)'}
        </span>
      </div>

      {/* 4 Bridge Arm Sliders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Arm P</span>
            <span className="text-amber-300 font-bold">{p}Ω</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={p}
            onChange={(e) => setP(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Arm Q</span>
            <span className="text-amber-300 font-bold">{q}Ω</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={q}
            onChange={(e) => setQ(parseFloat(e.target.value))}
            className="w-full accent-amber-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Arm R</span>
            <span className="text-emerald-300 font-bold">{r}Ω</span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={r}
            onChange={(e) => setR(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>

        <div className="space-y-1 p-2 rounded bg-black/30 border border-white/5">
          <div className="flex justify-between font-mono text-[10px]">
            <span className="text-slate-400">Arm S (Variable)</span>
            <span className="text-emerald-300 font-bold">{s}Ω</span>
          </div>
          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={s}
            onChange={(e) => setS(parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      {/* Diamond Bridge Circuit & Galvanometer SVG */}
      <div className="h-36 w-full rounded-lg bg-[#070A12] border border-white/10 p-2 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 350 130">
          {/* Diamond Rhombus Arms: A(50,65), B(175,20), C(300,65), D(175,110) */}
          <line x1="50" y1="65" x2="175" y2="20" stroke="#F59E0B" strokeWidth="2" />
          <line x1="175" y1="20" x2="300" y2="65" stroke="#F59E0B" strokeWidth="2" />
          <line x1="50" y1="65" x2="175" y2="110" stroke="#10B981" strokeWidth="2" />
          <line x1="175" y1="110" x2="300" y2="65" stroke="#10B981" strokeWidth="2" />

          {/* Central Galvanometer Branch B to D */}
          <line x1="175" y1="20" x2="175" y2="110" stroke="#06B6D4" strokeWidth="2" strokeDasharray="3,3" />

          {/* Arm Labels */}
          <text x="105" y="35" fill="#FDE68A" fontSize="10" fontWeight="bold">P = {p}Ω</text>
          <text x="240" y="35" fill="#FDE68A" fontSize="10" fontWeight="bold">Q = {q}Ω</text>
          <text x="105" y="100" fill="#A7F3D0" fontSize="10" fontWeight="bold">R = {r}Ω</text>
          <text x="240" y="100" fill="#A7F3D0" fontSize="10" fontWeight="bold">S = {s}Ω</text>

          {/* Nodes */}
          <circle cx="50" cy="65" r="5" fill="#FFFFFF" />
          <text x="35" y="68" fill="#94A3B8" fontSize="9" fontWeight="bold">A</text>

          <circle cx="175" cy="20" r="5" fill="#38BDF8" />
          <text x="175" y="12" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle">B ({vB.toFixed(2)}V)</text>

          <circle cx="300" cy="65" r="5" fill="#FFFFFF" />
          <text x="312" y="68" fill="#94A3B8" fontSize="9" fontWeight="bold">C</text>

          <circle cx="175" cy="110" r="5" fill="#38BDF8" />
          <text x="175" y="125" fill="#38BDF8" fontSize="9" fontWeight="bold" textAnchor="middle">D ({vD.toFixed(2)}V)</text>

          {/* Central Galvanometer Dial */}
          <circle cx="175" cy="65" r="16" fill="#0B1024" stroke="#06B6D4" strokeWidth="1.5" />
          <text x="175" y="58" fill="#06B6D4" fontSize="8" fontWeight="bold" textAnchor="middle">G</text>
          {/* Needle */}
          <line
            x1="175"
            y1="65"
            x2={175 + 12 * Math.sin((deflectionAngle * Math.PI) / 180)}
            y2={65 - 12 * Math.cos((deflectionAngle * Math.PI) / 180)}
            stroke={isBalanced ? '#10B981' : '#F43F5E'}
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Ratio Comparison & Quick Balance Button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-2.5 rounded-lg bg-white/5 border border-white/5">
        <div className="font-mono text-[11px] space-y-0.5">
          <div>
            Ratio <InlineMath math="P/Q" /> = {(p / q).toFixed(3)} | Ratio <InlineMath math="R/S" /> = {(r / s).toFixed(3)}
          </div>
          <div className="text-slate-400">
            Galvanometer Potential Difference <InlineMath math="V_B - V_D" /> = {deltaV.toFixed(3)} V
          </div>
        </div>
        {!isBalanced && (
          <button
            onClick={() => setS((q * r) / p)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[11px] font-bold hover:bg-emerald-500/30 transition shrink-0"
          >
            Auto-Balance S → {((q * r) / p).toFixed(1)}Ω
          </button>
        )}
      </div>
    </div>
  );
}

export default {
  MathExpression,
  InlineMath,
  InteractiveDriftVelocityVisualizer,
  TemperatureDependenceVisualizer,
  CellEmfInternalResistanceVisualizer,
  InteractiveKirchhoffLoopSimulator,
  InteractiveWheatstoneBridgeSimulator
};
