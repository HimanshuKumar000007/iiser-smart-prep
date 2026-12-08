'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  RotateCcw,
  Play,
  Pause,
  Sliders,
  Sparkles,
  Info,
  Layers,
  Activity,
  Zap,
  Atom,
  Cpu,
  ArrowRight
} from 'lucide-react';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: false, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, { displayMode: true, throwOnError: false });
    } catch {
      return math;
    }
  }, [math]);

  return <div className="overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: html }} />;
}

// -------------------------------------------------------------
// 1. Energy Band Gap & Thermal Carrier Excitation Simulator
// -------------------------------------------------------------
export function EnergyBandGapVisualizer() {
  const [materialType, setMaterialType] = useState<'metal' | 'si' | 'ge' | 'insulator'>('si');
  const [tempKelvin, setTempKelvin] = useState<number>(300);

  const materialConfig = {
    metal: { name: 'Conductor (Copper/Al)', eg: 0, desc: 'Overlapping or partially filled bands; high conductivity at all T', color: '#38BDF8' },
    si: { name: 'Silicon (Si)', eg: 1.12, desc: 'Eg = 1.12 eV at 300 K; dominant semiconductor in modern microelectronics', color: '#10B981' },
    ge: { name: 'Germanium (Ge)', eg: 0.66, desc: 'Eg = 0.66 eV at 300 K; smaller gap yields higher thermal leakage', color: '#F59E0B' },
    insulator: { name: 'Insulator (Diamond)', eg: 5.4, desc: 'Eg > 3 eV; empty conduction band even at very high temperatures', color: '#EC4899' }
  };

  const curr = materialConfig[materialType];

  // Fraction of thermally excited carriers ~ exp(-Eg / (2 * k_B * T))
  // k_B = 8.617e-5 eV/K
  const kB = 8.6173e-5;
  const exponent = curr.eg / (2 * kB * tempKelvin);
  const excitedFraction = curr.eg === 0 ? 1.0 : Math.exp(-Math.min(exponent, 50));
  const carrierCount = curr.eg === 0 ? 12 : Math.min(12, Math.max(0, Math.round(excitedFraction * 1e8)));

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Energy Band Gap (\(E_g\)) &amp; Thermal Generation
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-mono px-2.5 py-1 rounded border font-semibold"
            style={{
              color: curr.color,
              backgroundColor: `${curr.color}15`,
              borderColor: `${curr.color}35`
            }}
          >
            \(E_g\) = {curr.eg === 0 ? '0 eV (Overlap)' : `${curr.eg} eV`}
          </span>
        </div>
      </div>

      {/* SVG Band Diagram */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden p-4 flex items-center justify-center">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          {/* Conduction Band */}
          <rect x="80" y="25" width="340" height="45" fill="#38BDF8" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="1.5" rx="6" />
          <text x="250" y="52" fill="#38BDF8" fontSize="12" fontWeight="bold" textAnchor="middle">
            Conduction Band (CB) — Energy \(E_C\)
          </text>

          {/* Forbidden Gap E_g */}
          {curr.eg > 0 ? (
            <g>
              <line x1="70" y1="70" x2="70" y2="130" stroke="#F59E0B" strokeWidth="2" markerEnd="url(#arrow)" />
              <text x="50" y="105" fill="#F59E0B" fontSize="11" fontWeight="bold" textAnchor="middle">
                \(E_g\)
              </text>
              <rect x="80" y="72" width="340" height="56" fill="#F59E0B" fillOpacity="0.04" />
              <text x="250" y="104" fill="#F59E0B" fontSize="10" textAnchor="middle">
                {`Forbidden Gap E_g = ${curr.eg} eV`}
              </text>
            </g>
          ) : (
            <text x="250" y="85" fill="#38BDF8" fontSize="11" fontWeight="bold" textAnchor="middle">
              Overlapping Bands (No Forbidden Gap!)
            </text>
          )}

          {/* Valence Band */}
          <rect x="80" y="130" width="340" height="45" fill="#A855F7" fillOpacity="0.15" stroke="#A855F7" strokeWidth="1.5" rx="6" />
          <text x="250" y="157" fill="#A855F7" fontSize="12" fontWeight="bold" textAnchor="middle">
            Valence Band (VB) — Energy \(E_V\)
          </text>

          {/* Electrons in CB at temperature */}
          {Array.from({ length: Math.min(10, carrierCount + 1) }).map((_, i) => (
            <circle key={i} cx={120 + i * 28} cy="42" r="4" fill="#38BDF8" className="animate-pulse" />
          ))}
          {/* Holes in VB */}
          {curr.eg > 0 && Array.from({ length: Math.min(10, carrierCount + 1) }).map((_, i) => (
            <circle key={i} cx={120 + i * 28} cy="147" r="4" fill="none" stroke="#A855F7" strokeWidth="1.5" />
          ))}
        </svg>
      </div>

      {/* Material Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {(Object.keys(materialConfig) as (keyof typeof materialConfig)[]).map((key) => (
          <button
            key={key}
            onClick={() => setMaterialType(key)}
            className={`py-2 px-2 rounded-xl border font-medium transition cursor-pointer text-center ${
              materialType === key
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-md'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {materialConfig[key].name.split(' ')[0]}
            <span className="block text-[10px] text-white/40 font-mono">
              {materialConfig[key].eg} eV
            </span>
          </button>
        ))}
      </div>

      {/* Temperature Slider */}
      <div className="bg-[#080C1F] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-white/70">Absolute Temperature \(T\):</span>
          <span className="font-mono text-cyan-300 font-bold">{tempKelvin} K ({tempKelvin - 273}°C)</span>
        </div>
        <input
          type="range"
          min="0"
          max="600"
          step="25"
          value={tempKelvin}
          onChange={(e) => setTempKelvin(parseInt(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-white/40">
          <span>0 K (Absolute Zero - Perfect Insulator)</span>
          <span>300 K (Room Temp)</span>
          <span>600 K (Thermal Breakdown)</span>
        </div>
      </div>

      {/* Description callout */}
      <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/70 leading-relaxed">
        <strong>Physics Note:</strong> {curr.desc}. At T = 0 K, pure semiconductors have completely filled valence bands and empty conduction bands, behaving as <strong>perfect electrical insulators</strong>!
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. p-n Junction Depletion & Barrier Potential Visualizer
// -------------------------------------------------------------
export function PNJunctionDepletionVisualizer() {
  const [biasMode, setBiasMode] = useState<'unbiased' | 'forward' | 'reverse'>('unbiased');

  const config = {
    unbiased: { label: 'Unbiased (V = 0)', barrier: 0.7, width: 60, eField: 'Moderate', iCurrent: 'Equilibrium (Diffusion = Drift)' },
    forward: { label: 'Forward Bias (V > 0)', barrier: 0.25, width: 25, eField: 'Weakened', iCurrent: 'Heavy Diffusion (Exponential Injection)' },
    reverse: { label: 'Reverse Bias (V < 0)', barrier: 1.15, width: 95, eField: 'Strengthened', iCurrent: 'Tiny Minority Drift (I_s ≈ nano-amps)' }
  };

  const curr = config[biasMode];

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            p–n Junction Depletion Layer &amp; Built-in Potential \(V_0\)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            Effective Barrier: {curr.barrier.toFixed(2)} V
          </span>
        </div>
      </div>

      {/* SVG Junction Diagram */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          {/* p-region background */}
          <rect x="40" y="30" width="210" height="130" fill="#EC4899" fillOpacity="0.1" stroke="#EC4899" strokeWidth="1" />
          <text x="90" y="55" fill="#EC4899" fontSize="12" fontWeight="bold">
            p-type (Majority Holes)
          </text>

          {/* n-region background */}
          <rect x="250" y="30" width="210" height="130" fill="#06B6D4" fillOpacity="0.1" stroke="#06B6D4" strokeWidth="1" />
          <text x="340" y="55" fill="#06B6D4" fontSize="12" fontWeight="bold">
            n-type (Majority Electrons)
          </text>

          {/* Depletion Layer Band */}
          <rect
            x={250 - curr.width}
            y="30"
            width={curr.width * 2}
            height="130"
            fill="#F59E0B"
            fillOpacity="0.15"
            stroke="#F59E0B"
            strokeDasharray="4 4"
            className="transition-all duration-300"
          />

          {/* Space Charge Ions in Depletion Layer */}
          {/* Acceptor ions on p-side (negative) */}
          <circle cx={250 - curr.width * 0.5} cy="95" r="9" fill="#EF4444" fillOpacity="0.3" stroke="#EF4444" />
          <text x={250 - curr.width * 0.5} y="99" fill="#EF4444" fontSize="11" fontWeight="bold" textAnchor="middle">-</text>

          {/* Donor ions on n-side (positive) */}
          <circle cx={250 + curr.width * 0.5} cy="95" r="9" fill="#38BDF8" fillOpacity="0.3" stroke="#38BDF8" />
          <text x={250 + curr.width * 0.5} y="99" fill="#38BDF8" fontSize="11" fontWeight="bold" textAnchor="middle">+</text>

          {/* Built-in Electric Field E_bi from n to p */}
          <line
            x1={250 + curr.width * 0.6}
            y1="135"
            x2={250 - curr.width * 0.6}
            y2="135"
            stroke="#F59E0B"
            strokeWidth="2"
            markerEnd="url(#arrow)"
          />
          <text x="250" y="150" fill="#F59E0B" fontSize="10" textAnchor="middle" fontWeight="bold">
            {"Built-in E_bi (n → p)"}
          </text>

          {/* Metallurgical junction line */}
          <line x1="250" y1="30" x2="250" y2="160" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
        </svg>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        {(Object.keys(config) as (keyof typeof config)[]).map((mode) => (
          <button
            key={mode}
            onClick={() => setBiasMode(mode)}
            className={`py-2 px-3 rounded-xl border font-medium transition cursor-pointer text-center ${
              biasMode === mode
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold shadow-md'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {config[mode].label}
          </button>
        ))}
      </div>

      {/* Dynamic Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Depletion Width \(W\)</span>
          <span className="font-mono text-cyan-300 font-bold">
            {biasMode === 'forward' ? 'Narrowed' : biasMode === 'reverse' ? 'Widened' : 'Standard (~0.5 μm)'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Barrier Height \(V\)</span>
          <span className="font-mono text-amber-300 font-bold">{curr.barrier.toFixed(2)} V</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Internal Field \(\vec{E}\)</span>
          <span className="font-mono text-emerald-300 font-bold">{curr.eField}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Dominant Current</span>
          <span className="font-mono text-purple-300 font-bold">
            {biasMode === 'forward' ? 'Diffusion' : biasMode === 'reverse' ? 'Drift' : 'Balance'}
          </span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. Diode V-I Characteristics & Knee Voltage Simulator
// -------------------------------------------------------------
export function DiodeIVCharacteristicsVisualizer() {
  const [diodeMaterial, setDiodeMaterial] = useState<'si' | 'ge'>('si');
  const [appliedVoltage, setAppliedVoltage] = useState<number>(0.75); // in volts

  const vKnee = diodeMaterial === 'si' ? 0.7 : 0.3;

  // Approximate current: I = Is * (exp(V / 0.05) - 1)
  const currentMa = appliedVoltage <= 0
    ? -0.001
    : appliedVoltage < vKnee
    ? (appliedVoltage / vKnee) * 0.5
    : 0.5 + Math.exp((appliedVoltage - vKnee) * 8);

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Semiconductor Diode V-I Curve &amp; Knee Voltage
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-semibold">
            Cut-in / Knee: {vKnee} V ({diodeMaterial.toUpperCase()})
          </span>
        </div>
      </div>

      {/* SVG V-I Curve Plot */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden p-3 flex items-center justify-center">
        <svg viewBox="0 0 500 200" className="w-full h-full">
          {/* Axes */}
          <line x1="200" y1="10" x2="200" y2="190" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="120" x2="480" y2="120" stroke="#475569" strokeWidth="1.5" />

          {/* Labels */}
          <text x="480" y="115" fill="#94A3B8" fontSize="10" textAnchor="end">
            +V_F (Volts) →
          </text>
          <text x="20" y="115" fill="#94A3B8" fontSize="10">
            ← -V_R (Volts)
          </text>
          <text x="205" y="20" fill="#94A3B8" fontSize="10">
            +I_F (mA) ↑
          </text>
          <text x="205" y="185" fill="#94A3B8" fontSize="10">
            -I_R (μA) ↓
          </text>

          {/* Forward Bias Curve */}
          {(() => {
            const kneeX = 200 + vKnee * 150;
            return (
              <g>
                <path
                  d={`M 200 120 L ${kneeX} 118 Q ${kneeX + 25} 115 ${kneeX + 40} 25`}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.5"
                />
                {/* Knee point marker */}
                <circle cx={kneeX} cy="118" r="4" fill="#F59E0B" />
                <text x={kneeX} y="135" fill="#F59E0B" fontSize="9" textAnchor="middle" fontWeight="bold">
                  V_knee = {vKnee}V
                </text>
              </g>
            );
          })()}

          {/* Reverse Bias Saturation Line */}
          <path d="M 200 120 L 70 122 L 70 180" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="none" />
          <text x="80" y="170" fill="#EF4444" fontSize="9">
            Breakdown
          </text>

          {/* Active Operating Point */}
          {(() => {
            const opX = Math.max(50, Math.min(450, 200 + appliedVoltage * 150));
            const opY = Math.max(25, Math.min(180, 120 - currentMa * 3));
            return (
              <g>
                <circle cx={opX} cy={opY} r="5" fill="#38BDF8" className="animate-ping" opacity="0.6" />
                <circle cx={opX} cy={opY} r="4" fill="#38BDF8" />
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#080C1F] p-4 rounded-xl border border-white/5">
        <div className="space-y-1.5">
          <label className="text-white/60 font-medium block">
            Semiconductor Material:
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setDiodeMaterial('si')}
              className={`flex-1 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
                diodeMaterial === 'si'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              Silicon (V_k = 0.7 V)
            </button>
            <button
              onClick={() => setDiodeMaterial('ge')}
              className={`flex-1 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
                diodeMaterial === 'ge'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              Germanium (V_k = 0.3 V)
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between">
            <span className="text-white/60">Applied Bias Voltage \(V\):</span>
            <span className="font-mono text-cyan-300 font-bold">{appliedVoltage.toFixed(2)} V</span>
          </div>
          <input
            type="range"
            min="-2.0"
            max="1.2"
            step="0.05"
            value={appliedVoltage}
            onChange={(e) => setAppliedVoltage(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Operating State</span>
          <span className="font-mono text-cyan-300 font-bold">
            {appliedVoltage >= vKnee ? 'Forward Conducting' : appliedVoltage > 0 ? 'Sub-Knee (Off)' : 'Reverse Biased'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Current \(I\)</span>
          <span className="font-mono text-emerald-300 font-bold">
            {appliedVoltage < 0 ? '< 1 μA (Leakage)' : `${currentMa.toFixed(1)} mA`}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Dynamic Resistance \(r_d\)</span>
          <span className="font-mono text-purple-300 font-bold">
            {appliedVoltage >= vKnee ? '~ 10–30 Ω' : '> 1 MΩ'}
          </span>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. Half-Wave & Full-Wave Rectifier Circuit Simulator
// -------------------------------------------------------------
export function HalfAndFullWaveRectifierVisualizer() {
  const [rectifierType, setRectifierType] = useState<'half' | 'full'>('full');
  const [hasFilter, setHasFilter] = useState<boolean>(false);

  return (
    <div className="bg-[#050816] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-bold">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Diode Rectification Waveforms &amp; Ripple Frequency
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
            Max Efficiency (η_max): {rectifierType === 'full' ? '81.2%' : '40.6%'}
          </span>
        </div>
      </div>

      {/* Waveform Canvas SVG */}
      <div className="relative w-full h-56 bg-[#080C1F] rounded-xl border border-white/5 overflow-hidden p-3 flex items-center justify-center">
        <svg viewBox="0 0 520 200" className="w-full h-full">
          {/* Input AC Waveform (Top) */}
          <line x1="30" y1="50" x2="490" y2="50" stroke="#334155" strokeDasharray="3 3" />
          <path
            d="M 30 50 Q 80 15 130 50 T 230 50 T 330 50 T 430 50"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <text x="490" y="45" fill="#94A3B8" fontSize="9" textAnchor="end">
            Input AC (\(f\))
          </text>

          {/* Rectified Output Waveform (Bottom) */}
          <line x1="30" y1="150" x2="490" y2="150" stroke="#334155" strokeDasharray="3 3" />

          {rectifierType === 'half' ? (
            hasFilter ? (
              // Half-wave with filter (smoothed with sawtooth decay)
              <path
                d="M 30 150 Q 55 115 80 115 L 180 135 Q 205 115 230 115 L 330 135 Q 355 115 380 115 L 480 135"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
              />
            ) : (
              // Half-wave raw pulses
              <path
                d="M 30 150 Q 80 115 130 150 L 230 150 Q 280 115 330 150 L 430 150"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
              />
            )
          ) : (
            hasFilter ? (
              // Full-wave with filter (nearly flat smooth DC)
              <path
                d="M 30 125 L 80 120 L 130 125 L 180 120 L 230 125 L 280 120 L 330 125 L 380 120 L 430 125"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
              />
            ) : (
              // Full-wave continuous pulses
              <path
                d="M 30 150 Q 80 115 130 150 Q 180 115 230 150 Q 280 115 330 150 Q 380 115 430 150"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
              />
            )
          )}

          <text x="490" y="145" fill="#38BDF8" fontSize="9" textAnchor="end" fontWeight="bold">
            {hasFilter ? 'Smoothed DC Output (with C filter)' : 'Rectified Pulsating DC'}
          </text>
        </svg>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#080C1F] p-4 rounded-xl border border-white/5 text-xs">
        <div className="flex gap-2">
          <button
            onClick={() => setRectifierType('half')}
            className={`px-3 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
              rectifierType === 'half'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            Half-Wave (1 Diode)
          </button>
          <button
            onClick={() => setRectifierType('full')}
            className={`px-3 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
              rectifierType === 'full'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 font-bold'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            Full-Wave (Bridge / Center-Tap)
          </button>
        </div>

        <button
          onClick={() => setHasFilter(!hasFilter)}
          className={`px-3 py-1.5 rounded-lg border font-mono transition cursor-pointer ${
            hasFilter
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 font-bold'
              : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
          }`}
        >
          {hasFilter ? 'Capacitor Filter: ON' : 'Capacitor Filter: OFF'}
        </button>
      </div>

      {/* Numerical Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Output DC Voltage V_dc</span>
          <span className="font-mono text-cyan-300 font-bold">
            {rectifierType === 'full' ? '2 V_m / π ≈ 0.636 V_m' : 'V_m / π ≈ 0.318 V_m'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Ripple Frequency f_ripple</span>
          <span className="font-mono text-amber-300 font-bold">
            {rectifierType === 'full' ? '2 f (100 Hz)' : 'f (50 Hz)'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Max Efficiency \(\eta\)</span>
          <span className="font-mono text-emerald-300 font-bold">
            {rectifierType === 'full' ? '81.2%' : '40.6%'}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Ripple Factor \(r\)</span>
          <span className="font-mono text-purple-300 font-bold">
            {rectifierType === 'full' ? '0.482' : '1.21'}
          </span>
        </div>
      </div>
    </div>
  );
}
