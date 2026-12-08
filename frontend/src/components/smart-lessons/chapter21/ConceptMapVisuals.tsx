'use client';

import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Play, RotateCcw, Zap, Compass, Activity, ArrowRight, Magnet, RefreshCw, Gauge, Cpu } from 'lucide-react';

export function MathExpression({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false
    });
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <div className={`font-mono text-cyan-300 ${className}`}>{math}</div>;
  }
}

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false
    });
    return (
      <span
        className={`inline-block ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <span className={`font-mono text-cyan-300 ${className}`}>{math}</span>;
  }
}

/**
 * Visualizer 1: Rotating Phasor & Waveform Explorer
 * Compares pure R, pure L, and pure C phase shifts
 */
export function PhasorDiagramVisualizer() {
  const [circuitType, setCircuitType] = useState<'R' | 'L' | 'C'>('L');
  const [omegaT, setOmegaT] = useState<number>(45); // degrees

  const phaseShiftDeg = circuitType === 'R' ? 0 : circuitType === 'L' ? -90 : 90;
  // Note: in standard engineering: V = V0 sin(wt), in inductor I lags by 90 (wt - 90), in capacitor I leads by 90 (wt + 90)

  const radV = (omegaT * Math.PI) / 180;
  const radI = ((omegaT + phaseShiftDeg) * Math.PI) / 180;

  const V_len = 50;
  const I_len = 38;

  const Vx = V_len * Math.cos(radV);
  const Vy = -V_len * Math.sin(radV); // SVG invert Y

  const Ix = I_len * Math.cos(radI);
  const Iy = -I_len * Math.sin(radI);

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Rotating Phasor &amp; Phase Shift Simulator
            </h4>
            <p className="text-xs text-white/50">
              {circuitType === 'R' && 'Pure Resistor: Current and Voltage are strictly IN PHASE (φ = 0°)'}
              {circuitType === 'L' && 'Pure Inductor: Current LAGS Voltage by 90° (φ = +π/2 in Z)'}
              {circuitType === 'C' && 'Pure Capacitor: Current LEADS Voltage by 90° (φ = -π/2 in Z)'}
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setCircuitType('L');
            setOmegaT(45);
          }}
          className="p-1 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/5 transition"
          title="Reset"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Circuit Type Selector */}
      <div className="flex items-center gap-2">
        {(
          [
            ['R', 'Pure Resistor (R)', 'φ = 0°'],
            ['L', 'Pure Inductor (L)', 'I lags V by 90°'],
            ['C', 'Pure Capacitor (C)', 'I leads V by 90°']
          ] as const
        ).map(([type, label, hint]) => (
          <button
            key={type}
            onClick={() => setCircuitType(type)}
            className={`px-3 py-1.5 rounded-xl border text-xs transition cursor-pointer flex-1 text-left ${
              circuitType === type
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
            }`}
          >
            <span className="font-bold block">{label}</span>
            <span className="text-[10px] opacity-70">{hint}</span>
          </button>
        ))}
      </div>

      {/* Rotation Slider */}
      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-xs">
        <div className="flex items-center justify-between mb-1">
          <label className="text-white/60 font-medium">
            Rotating Phasor Phase Angle (<InlineMath math="\omega t" />):
          </label>
          <span className="text-amber-400 font-mono font-bold">{omegaT}°</span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          step="5"
          value={omegaT}
          onChange={(e) => setOmegaT(parseInt(e.target.value))}
          className="w-full accent-cyan-400"
        />
      </div>

      {/* SVG Phasor Display */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-col md:flex-row items-center justify-around gap-4 min-h-[170px]">
        {/* Polar Phasor Circle */}
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg viewBox="0 0 140 140" className="w-full h-full">
            {/* Coordinate axes */}
            <line x1="70" y1="10" x2="70" y2="130" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="10" y1="70" x2="130" y2="70" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <circle cx="70" cy="70" r="55" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />

            {/* Voltage Phasor (Red/Amber) */}
            <line
              x1="70"
              y1="70"
              x2={70 + Vx}
              y2={70 + Vy}
              stroke="#F59E0B"
              strokeWidth="2.5"
            />
            <circle cx={70 + Vx} cy={70 + Vy} r="3" fill="#F59E0B" />
            <text x={70 + Vx * 1.15} y={70 + Vy * 1.15} fill="#F59E0B" fontSize="10" fontWeight="bold">
              V₀
            </text>

            {/* Current Phasor (Cyan) */}
            <line
              x1="70"
              y1="70"
              x2={70 + Ix}
              y2={70 + Iy}
              stroke="#38BDF8"
              strokeWidth="2"
            />
            <circle cx={70 + Ix} cy={70 + Iy} r="3" fill="#38BDF8" />
            <text x={70 + Ix * 1.15} y={70 + Iy * 1.15} fill="#38BDF8" fontSize="10" fontWeight="bold">
              I₀
            </text>
          </svg>
        </div>

        {/* Readout stats */}
        <div className="flex-1 space-y-2 text-xs">
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Instantaneous Voltage v(t):</span>
            <span className="text-amber-400 font-mono font-bold">
              V₀ sin({omegaT}°) = {(Math.sin(radV)).toFixed(2)} V₀
            </span>
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Instantaneous Current i(t):</span>
            <span className="text-cyan-400 font-mono font-bold">
              I₀ sin({(omegaT + phaseShiftDeg + 360) % 360}°) = {(Math.sin(radI)).toFixed(2)} I₀
            </span>
          </div>
          <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-white/50">Average Power Dissipation:</span>
            <span className="font-mono font-bold text-emerald-400">
              {circuitType === 'R' ? 'P_avg = V_rms · I_rms' : 'P_avg = 0 (Wattless Current)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 2: Series LCR Circuit Resonance Engine
 * Calculates Z, XL, XC, f0, Q, and plots resonance bandwidth
 */
export function SeriesLCRResonanceVisualizer() {
  const [R, setR] = useState<number>(20); // Ohms
  const [L_mH, setL_mH] = useState<number>(50); // mH
  const [C_uF, setC_uF] = useState<number>(10); // uF
  const [freq, setFreq] = useState<number>(225); // Hz

  const L = L_mH * 1e-3;
  const C = C_uF * 1e-6;
  const omega = 2 * Math.PI * freq;

  const XL = omega * L;
  const XC = 1 / (omega * C);
  const Z = Math.sqrt(R * R + Math.pow(XL - XC, 2));

  const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
  const omega0 = 2 * Math.PI * f0;
  const Q = (omega0 * L) / R;

  const Vrms = 220; // V
  const Irms = Vrms / Z; // A
  const maxIrms = Vrms / R; // at resonance

  const tanPhi = (XL - XC) / R;
  const phiDeg = (Math.atan(tanPhi) * 180) / Math.PI;

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Series LCR Resonance &amp; Impedance Engine
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="Z = \sqrt{R^2 + (X_L - X_C)^2}, \quad f_0 = \frac{1}{2\pi\sqrt{LC}}, \quad Q = \frac{1}{R}\sqrt{\frac{L}{C}}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Resistance <InlineMath math="R" />: <span className="text-emerald-400 font-mono font-bold">{R} Ω</span>
          </label>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={R}
            onChange={(e) => setR(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Inductance <InlineMath math="L" />: <span className="text-cyan-400 font-mono font-bold">{L_mH} mH</span>
          </label>
          <input
            type="range"
            min="10"
            max="200"
            step="10"
            value={L_mH}
            onChange={(e) => setL_mH(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Capacitance <InlineMath math="C" />: <span className="text-amber-400 font-mono font-bold">{C_uF} µF</span>
          </label>
          <input
            type="range"
            min="1"
            max="50"
            step="1"
            value={C_uF}
            onChange={(e) => setC_uF(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Frequency <InlineMath math="f" />: <span className="text-purple-400 font-mono font-bold">{freq} Hz</span>
          </label>
          <input
            type="range"
            min="50"
            max="600"
            step="5"
            value={freq}
            onChange={(e) => setFreq(parseInt(e.target.value))}
            className="w-full accent-purple-400"
          />
        </div>
      </div>

      {/* Calculated Parameters Display */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Resonant Frequency f₀</span>
          <span className="text-base font-bold font-mono text-cyan-300">{f0.toFixed(1)} Hz</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            Δf = {(freq - f0).toFixed(1)} Hz
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Impedance Z</span>
          <span className="text-base font-bold font-mono text-emerald-400">{Z.toFixed(1)} Ω</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            XL={XL.toFixed(1)}Ω, XC={XC.toFixed(1)}Ω
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">RMS Current I_rms</span>
          <span className="text-base font-bold font-mono text-purple-400">{Irms.toFixed(2)} A</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            Max at f₀: {maxIrms.toFixed(2)} A
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Quality Factor Q</span>
          <span className="text-base font-bold font-mono text-amber-400">{Q.toFixed(2)}</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            Phase φ = {phiDeg.toFixed(1)}°
          </span>
        </div>
      </div>

      {/* State banner */}
      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              Math.abs(freq - f0) < 5 ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'
            }`}
          />
          <span className="text-white/80">
            {Math.abs(freq - f0) < 5
              ? 'AT ELECTRICAL RESONANCE: Z = R (Minimum), Current = Maximum, cos φ = 1'
              : freq < f0
              ? 'Below Resonance: Capacitive dominance (XC > XL), Current leads Voltage'
              : 'Above Resonance: Inductive dominance (XL > XC), Current lags Voltage'}
          </span>
        </div>
        <button
          onClick={() => setFreq(Math.round(f0))}
          className="text-cyan-400 hover:text-cyan-300 underline text-[11px]"
        >
          Snap to f₀ ({f0.toFixed(0)} Hz)
        </button>
      </div>
    </div>
  );
}

/**
 * Visualizer 3: AC Power Factor & Power Triangle
 * Visualizes Active P, Reactive Q, and Apparent S with power factor cos(phi)
 */
export function ACPowerFactorVisualizer() {
  const [Vrms, setVrms] = useState<number>(220); // V
  const [Irms, setIrms] = useState<number>(5); // A
  const [phiDeg, setPhiDeg] = useState<number>(45); // degrees

  const rad = (phiDeg * Math.PI) / 180;
  const powerFactor = Math.cos(rad);

  const S = Vrms * Irms; // Apparent power VA
  const P = S * powerFactor; // Real power Watts
  const Q_reactive = S * Math.sin(rad); // Reactive power VAR

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              AC Power Factor &amp; Power Triangle Resolver
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="P_{\text{true}} = V_{\text{rms}} I_{\text{rms}} \cos\phi, \quad \text{Power Factor} = \cos\phi = \frac{R}{Z}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Voltage <InlineMath math="V_{\text{rms}}" />: <span className="text-cyan-400 font-mono font-bold">{Vrms} V</span>
          </label>
          <input
            type="range"
            min="100"
            max="400"
            step="10"
            value={Vrms}
            onChange={(e) => setVrms(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Current <InlineMath math="I_{\text{rms}}" />: <span className="text-cyan-400 font-mono font-bold">{Irms} A</span>
          </label>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={Irms}
            onChange={(e) => setIrms(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Phase Difference <InlineMath math="\phi" />: <span className="text-amber-400 font-mono font-bold">{phiDeg}°</span>
          </label>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={phiDeg}
            onChange={(e) => setPhiDeg(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      {/* Output stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-1 text-xs">
        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Power Factor (cos φ)</span>
          <span className="text-base font-bold font-mono text-amber-400">{powerFactor.toFixed(3)}</span>
          <span className="text-[10px] text-white/50 block mt-0.5">
            {phiDeg === 0 ? 'Ideal Resistive' : phiDeg === 90 ? 'Pure Reactive (0 W)' : 'Lagging/Leading'}
          </span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Real Power (P)</span>
          <span className="text-base font-bold font-mono text-emerald-400">{P.toFixed(1)} W</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Dissipated as heat/work</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Reactive Power (Q)</span>
          <span className="text-base font-bold font-mono text-purple-400">{Q_reactive.toFixed(1)} VAR</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Wattless exchange</span>
        </div>

        <div className="bg-[#050816] border border-white/10 rounded-xl p-3">
          <span className="text-white/40 block text-[10px] font-mono uppercase">Apparent Power (S)</span>
          <span className="text-base font-bold font-mono text-cyan-400">{S.toFixed(1)} VA</span>
          <span className="text-[10px] text-white/50 block mt-0.5">Total generation need</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Visualizer 4: Transformer Efficiency & Voltage Ratio Visualizer
 * Step-up vs Step-down calculator: Vs/Vp = Ns/Np = Ip/Is
 */
export function TransformerEfficiencyVisualizer() {
  const [Np, setNp] = useState<number>(200); // Primary turns
  const [Ns, setNs] = useState<number>(1000); // Secondary turns
  const [Vp, setVp] = useState<number>(220); // V
  const [efficiencyPct, setEfficiencyPct] = useState<number>(95); // %
  const [loadResistance, setLoadResistance] = useState<number>(50); // Ohms

  const turnsRatio = Ns / Np;
  const isStepUp = turnsRatio > 1;

  const Vs = Vp * turnsRatio;
  const Is = Vs / loadResistance;
  const Ps = Vs * Is; // Output power (W)
  const Pp = Ps / (efficiencyPct / 100); // Input power (W)
  const Ip = Pp / Vp; // Primary current (A)

  return (
    <div className="bg-[#080C1F] border border-white/10 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Mutual Induction Transformer Transformer Ratio
            </h4>
            <p className="text-xs text-white/50">
              <InlineMath math="\frac{V_s}{V_p} = \frac{N_s}{N_p} = k, \quad \eta = \frac{P_{\text{out}}}{P_{\text{in}}} = \frac{V_s I_s}{V_p I_p}" />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Primary Turns <InlineMath math="N_p" />: <span className="text-sky-400 font-mono font-bold">{Np}</span>
          </label>
          <input
            type="range"
            min="50"
            max="500"
            step="10"
            value={Np}
            onChange={(e) => setNp(parseInt(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Secondary Turns <InlineMath math="N_s" />: <span className="text-cyan-400 font-mono font-bold">{Ns}</span>
          </label>
          <input
            type="range"
            min="50"
            max="2000"
            step="50"
            value={Ns}
            onChange={(e) => setNs(parseInt(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Primary <InlineMath math="V_p" />: <span className="text-amber-400 font-mono font-bold">{Vp} V</span>
          </label>
          <input
            type="range"
            min="100"
            max="440"
            step="10"
            value={Vp}
            onChange={(e) => setVp(parseInt(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>

        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3">
          <label className="text-white/60 font-medium block mb-1">
            Efficiency <InlineMath math="\eta" />: <span className="text-emerald-400 font-mono font-bold">{efficiencyPct}%</span>
          </label>
          <input
            type="range"
            min="80"
            max="100"
            step="1"
            value={efficiencyPct}
            onChange={(e) => setEfficiencyPct(parseInt(e.target.value))}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      {/* Output stats */}
      <div className="bg-[#050816] border border-white/5 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Mode</span>
          <span
            className={`text-sm font-bold font-mono px-2 py-0.5 rounded border ${
              isStepUp
                ? 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
            }`}
          >
            {isStepUp ? `Step-Up (${turnsRatio.toFixed(1)}×)` : `Step-Down (${turnsRatio.toFixed(2)}×)`}
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Secondary Voltage Vs</span>
          <span className="text-lg font-bold font-mono text-cyan-400">{Vs.toFixed(0)} V</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Secondary Current Is</span>
          <span className="text-lg font-bold font-mono text-amber-400">{Is.toFixed(2)} A</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Primary Current Ip</span>
          <span className="text-lg font-bold font-mono text-purple-400">{Ip.toFixed(2)} A</span>
        </div>

        <div>
          <span className="text-[10px] font-mono text-white/40 uppercase block">Output Power Ps</span>
          <span className="text-lg font-bold font-mono text-emerald-400">{Ps.toFixed(0)} W</span>
        </div>
      </div>
    </div>
  );
}
