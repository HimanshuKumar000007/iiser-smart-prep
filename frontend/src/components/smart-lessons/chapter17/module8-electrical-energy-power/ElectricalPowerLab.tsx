import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Zap, Flame, Lightbulb, Clock } from 'lucide-react';

export const ElectricalPowerLab: React.FC = () => {
  const [circuitType, setCircuitType] = useState<'series' | 'parallel'>('series');
  const [voltage, setVoltage] = useState<number>(120); // Volts
  const [r1, setR1] = useState<number>(30); // Ohms
  const [r2, setR2] = useState<number>(60); // Ohms
  const [timeMin, setTimeMin] = useState<number>(10); // Minutes

  // Computations
  let iTotal = 0;
  let p1 = 0;
  let p2 = 0;
  let pTotal = 0;

  if (circuitType === 'series') {
    const rEq = r1 + r2;
    iTotal = voltage / rEq;
    p1 = Math.pow(iTotal, 2) * r1;
    p2 = Math.pow(iTotal, 2) * r2;
    pTotal = p1 + p2;
  } else {
    const rEq = (r1 * r2) / (r1 + r2);
    iTotal = voltage / rEq;
    p1 = Math.pow(voltage, 2) / r1;
    p2 = Math.pow(voltage, 2) / r2;
    pTotal = p1 + p2;
  }

  const timeSeconds = timeMin * 60;
  const joules = pTotal * timeSeconds;
  const calories = joules / 4.184;
  const kWh = (pTotal * (timeMin / 60)) / 1000;

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 08
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Joule Heating & Series vs Parallel Power Allocation Lab
          </h3>
        </div>
        <button
          onClick={() => {
            setCircuitType('series');
            setVoltage(120);
            setR1(30);
            setR2(60);
            setTimeMin(10);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Parameters
        </button>
      </div>

      {/* Circuit Configuration Switcher */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-medium">Circuit Architecture:</span>
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => setCircuitType('series')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              circuitType === 'series'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Series (Common I, P ∝ R)
          </button>
          <button
            onClick={() => setCircuitType('parallel')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              circuitType === 'parallel'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Parallel (Common V, P ∝ 1/R)
          </button>
        </div>
      </div>

      {/* Main Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* Voltage */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">Supply Voltage (<InlineMath math="V" />)</span>
              <span className="font-mono text-amber-400 font-bold text-sm">{voltage} V</span>
            </div>
            <input
              type="range"
              min="10"
              max="240"
              step="5"
              value={voltage}
              onChange={(e) => setVoltage(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Resistor R1 */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">Resistor Load 1 (<InlineMath math="R_1" />)</span>
              <span className="font-mono text-cyan-400 font-bold text-sm">{r1} Ω</span>
            </div>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={r1}
              onChange={(e) => setR1(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Resistor R2 */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">Resistor Load 2 (<InlineMath math="R_2" />)</span>
              <span className="font-mono text-purple-400 font-bold text-sm">{r2} Ω</span>
            </div>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={r2}
              onChange={(e) => setR2(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
            />
          </div>

          {/* Operating Time */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> Operating Duration (<InlineMath math="t" />)
              </span>
              <span className="font-mono text-emerald-400 font-bold text-sm">{timeMin} min</span>
            </div>
            <input
              type="range"
              min="1"
              max="60"
              step="1"
              value={timeMin}
              onChange={(e) => setTimeMin(parseInt(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>

        {/* Visualizer & Comparison Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Bulb / Heat Dissipation Visualizer */}
          <div className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-900 pb-1.5">
              <span className="font-mono text-amber-400 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Relative Thermal Radiance & Power Ratio
              </span>
              <span className="text-slate-300 font-mono text-[11px]">
                {circuitType === 'series' ? 'P₁/P₂ = R₁/R₂' : 'P₁/P₂ = R₂/R₁'} = {(p1 / p2).toFixed(2)}
              </span>
            </div>

            {/* Glowing Load Visualizer */}
            <div className="grid grid-cols-2 gap-4 my-auto">
              {/* Load 1 Bulb */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-cyan-500/30 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor: `rgba(56, 189, 248, ${Math.min(1, p1 / 500)})`,
                    boxShadow: `0 0 ${Math.min(30, p1 / 15)}px rgba(56, 189, 248, 0.7)`
                  }}
                >
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-cyan-300 block">Load 1 ({r1} Ω)</span>
                  <span className="text-base font-bold font-mono text-white">{p1.toFixed(1)} W</span>
                </div>
              </div>

              {/* Load 2 Bulb */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-purple-500/30 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor: `rgba(168, 85, 247, ${Math.min(1, p2 / 500)})`,
                    boxShadow: `0 0 ${Math.min(30, p2 / 15)}px rgba(168, 85, 247, 0.7)`
                  }}
                >
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-purple-300 block">Load 2 ({r2} Ω)</span>
                  <span className="text-base font-bold font-mono text-white">{p2.toFixed(1)} W</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 text-center font-mono border-t border-slate-900 pt-1">
              {circuitType === 'series'
                ? '★ In series, the larger resistor (R₂) glows brighter because current is constant (P = I²R)!'
                : '★ In parallel, the smaller resistor (R₁) glows brighter because voltage is constant (P = V²/R)!'}
            </div>
          </div>

          {/* Energy Conversion Grid */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Total Power</span>
              <span className="text-base font-bold font-mono text-amber-400">{pTotal.toFixed(1)} W</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-rose-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Joule Heat (H)</span>
              <span className="text-base font-bold font-mono text-rose-400">
                {joules > 1e6 ? `${(joules / 1e6).toFixed(2)} MJ` : `${(joules / 1e3).toFixed(1)} kJ`}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Commercial Energy</span>
              <span className="text-base font-bold font-mono text-emerald-400">{kWh.toFixed(4)} kWh</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
