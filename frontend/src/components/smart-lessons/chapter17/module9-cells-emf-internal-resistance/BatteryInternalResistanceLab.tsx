import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, BatteryCharging, Gauge, TrendingUp, Zap } from 'lucide-react';

export const BatteryInternalResistanceLab: React.FC = () => {
  const [emf, setEmf] = useState<number>(12); // Volts
  const [rInternal, setRInternal] = useState<number>(2.0); // Ohms
  const [rLoad, setRLoad] = useState<number>(2.0); // Ohms (starts at R = r for maximum power)
  const [mode, setMode] = useState<'discharging' | 'charging'>('discharging');

  // Calculations
  let current = 0;
  let vTerminal = 0;
  let pLoad = 0;
  let pInternal = 0;
  let efficiency = 0;

  if (mode === 'discharging') {
    current = emf / (rLoad + rInternal);
    vTerminal = emf - current * rInternal;
    pLoad = Math.pow(current, 2) * rLoad;
    pInternal = Math.pow(current, 2) * rInternal;
    efficiency = (vTerminal / emf) * 100;
  } else {
    // Charging mode with 16V charger
    const vCharger = 16;
    current = Math.max(0, (vCharger - emf) / (rLoad + rInternal));
    vTerminal = emf + current * rInternal;
    pLoad = Math.pow(current, 2) * rLoad;
    pInternal = Math.pow(current, 2) * rInternal;
    efficiency = (emf / vTerminal) * 100;
  }

  const lostVolts = current * rInternal;
  const maxPowerAtMatched = Math.pow(emf, 2) / (4 * rInternal);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            EMF, Internal Resistance & Maximum Power Transfer
          </h3>
        </div>
        <button
          onClick={() => {
            setEmf(12);
            setRInternal(2.0);
            setRLoad(2.0);
            setMode('discharging');
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Parameters
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-medium">Cell Operating Regime:</span>
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => setMode('discharging')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'discharging'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Discharging (V = E - Ir)
          </button>
          <button
            onClick={() => setMode('charging')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              mode === 'charging'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Charging (V = E + Ir)
          </button>
        </div>
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* EMF Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Electromotive Force (<InlineMath math="\mathcal{E}" />)
              </span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {emf.toFixed(1)} V
              </span>
            </div>
            <input
              type="range"
              min="1.5"
              max="24"
              step="0.5"
              value={emf}
              onChange={(e) => setEmf(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Internal Resistance r */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Internal Resistance (<InlineMath math="r" />)
              </span>
              <span className="font-mono text-rose-400 font-bold text-sm">
                {rInternal.toFixed(1)} Ω
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="6.0"
              step="0.1"
              value={rInternal}
              onChange={(e) => setRInternal(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
            />
          </div>

          {/* External Load R */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                External Load Resistance (<InlineMath math="R" />)
              </span>
              <span className="font-mono text-cyan-400 font-bold text-sm">
                {rLoad.toFixed(1)} Ω
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="10.0"
              step="0.1"
              value={rLoad}
              onChange={(e) => setRLoad(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <button
                onClick={() => setRLoad(rInternal)}
                className="text-amber-400 font-bold hover:underline"
              >
                Match Load (R = r = {rInternal.toFixed(1)} Ω)
              </button>
              <span>10 Ω</span>
            </div>
          </div>

          {/* Metric Comparison Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Terminal Voltage (<InlineMath math="V" />)
              </span>
              <span className="text-base font-bold font-mono text-amber-400">
                {vTerminal.toFixed(2)} V
              </span>
              <span className="text-[10px] text-slate-400 block font-mono">
                {mode === 'discharging' ? `(E - Ir = ${lostVolts.toFixed(2)}V lost)` : `(E + Ir)`}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Circuit Current (<InlineMath math="I" />)
              </span>
              <span className="text-base font-bold font-mono text-cyan-400">
                {current.toFixed(2)} A
              </span>
              <span className="text-[10px] text-slate-400 block font-mono">
                Short-circuit: {(emf / rInternal).toFixed(1)} A
              </span>
            </div>
          </div>
        </div>

        {/* Visualizer Column: Power Transfer Curve & Operating Point */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-64 rounded-xl bg-slate-950 border border-slate-800 p-3.5 flex flex-col justify-between">
            <div className="flex justify-between items-center text-[11px] text-slate-400 border-b border-slate-900 pb-1.5">
              <span className="font-semibold text-slate-200">
                Load Power Transfer Curve: <InlineMath math="P_{\text{load}}" /> vs <InlineMath math="R" />
              </span>
              <span className="font-mono text-amber-400 text-[10px]">
                Peak at <InlineMath math={`R = r = ${rInternal.toFixed(1)}\\ \\Omega`} />
              </span>
            </div>

            {/* SVG Plot */}
            <svg viewBox="0 0 380 180" className="w-full h-48">
              {/* Axes */}
              <line x1="40" y1="150" x2="360" y2="150" stroke="#334155" strokeWidth="1.5" />
              <line x1="40" y1="20" x2="40" y2="150" stroke="#334155" strokeWidth="1.5" />

              <text x="350" y="162" fill="#94A3B8" fontSize="9" fontFamily="monospace">R (Ω)</text>
              <text x="18" y="25" fill="#94A3B8" fontSize="9" fontFamily="monospace">P (W)</text>

              {/* Power Transfer Curve */}
              {/* P(R) = E^2 R / (R + r)^2 */}
              <path
                d={`M 40 150 
                  C ${40 + rInternal * 15} ${150 - 60}, 
                    ${40 + rInternal * 25} ${35}, 
                    ${40 + rInternal * 32} ${35} 
                  S ${280} ${150 - 45}, 
                    ${350} ${150 - 25}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />

              {/* Matched Peak Vertical Dotted Guide */}
              <line
                x1={40 + rInternal * 32}
                y1="35"
                x2={40 + rInternal * 32}
                y2="150"
                stroke="#10B981"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x={40 + rInternal * 32}
                y="162"
                fill="#10B981"
                fontSize="8"
                textAnchor="middle"
                fontFamily="monospace"
              >
                R = r
              </text>

              {/* Operating Cursor */}
              <circle
                cx={Math.min(350, 40 + rLoad * 32)}
                cy={Math.max(30, 150 - (pLoad / Math.max(1, maxPowerAtMatched)) * 115)}
                r="5"
                fill="#38BDF8"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </svg>

            <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-slate-900 pt-1">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> Active Power: <strong className="text-white">{pLoad.toFixed(2)} W</strong>
              </span>
              <span className="text-emerald-400 font-mono">
                Efficiency η = {efficiency.toFixed(1)}% (at R = r, η = 50%)
              </span>
            </div>
          </div>

          {/* Readout Summary Grid */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Delivered Load Power</span>
              <span className="text-sm font-bold font-mono text-amber-400">{pLoad.toFixed(2)} W</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-rose-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Internal Waste (I²r)</span>
              <span className="text-sm font-bold font-mono text-rose-400">{pInternal.toFixed(2)} W</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Theoretical Max P</span>
              <span className="text-sm font-bold font-mono text-emerald-400">{maxPowerAtMatched.toFixed(2)} W</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
