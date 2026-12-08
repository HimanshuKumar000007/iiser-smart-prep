import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Zap, Play, RotateCcw, Activity, Gauge } from 'lucide-react';

export const OhmsLawLab: React.FC = () => {
  const [voltage, setVoltage] = useState<number>(12); // Volts
  const [resistance, setResistance] = useState<number>(10); // Ohms
  const [plotMode, setPlotMode] = useState<'VI' | 'IV'>('VI'); // V vs I or I vs V

  const current = voltage / resistance; // Amperes
  const power = voltage * current; // Watts
  const conductance = 1 / resistance; // Siemens

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 03
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Ohm’s Law & Dynamic V–I Characteristic Analyzer
          </h3>
        </div>
        <button
          onClick={() => {
            setVoltage(12);
            setResistance(10);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Parameters
        </button>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Voltage Slider */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold flex items-center gap-1">
                Potential Difference (<InlineMath math="V" />)
              </span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {voltage.toFixed(1)} V
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="30"
              step="0.5"
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0.5 V</span>
              <span>15 V</span>
              <span>30 V</span>
            </div>
          </div>

          {/* Resistance Slider */}
          <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold flex items-center gap-1">
                Ohmic Resistance (<InlineMath math="R" />)
              </span>
              <span className="font-mono text-cyan-400 font-bold text-sm">
                {resistance.toFixed(1)} Ω
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="0.5"
              value={resistance}
              onChange={(e) => setResistance(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1.0 Ω</span>
              <span>25 Ω</span>
              <span>50 Ω</span>
            </div>
          </div>

          {/* Plot Toggle */}
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-300 font-medium">Graph Orientation:</span>
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setPlotMode('VI')}
                className={`px-2.5 py-1 rounded font-mono transition-all ${
                  plotMode === 'VI'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                V vs I (Slope = R)
              </button>
              <button
                onClick={() => setPlotMode('IV')}
                className={`px-2.5 py-1 rounded font-mono transition-all ${
                  plotMode === 'IV'
                    ? 'bg-amber-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                I vs V (Slope = G)
              </button>
            </div>
          </div>

          {/* Readout Metrics */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Current (I)</span>
              <span className="text-base font-bold font-mono text-amber-400">
                {current.toFixed(2)} A
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Power (P)</span>
              <span className="text-base font-bold font-mono text-emerald-400">
                {power.toFixed(1)} W
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-purple-500/20">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Conductance (G)</span>
              <span className="text-base font-bold font-mono text-purple-400">
                {conductance.toFixed(3)} S
              </span>
            </div>
          </div>
        </div>

        {/* Visualizer Column: Schematic + Dynamic V-I Chart */}
        <div className="lg:col-span-7 space-y-4">
          {/* Circuit Schematic View */}
          <div className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between overflow-hidden">
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-900 pb-1">
              <span className="font-mono text-amber-400 flex items-center gap-1">
                <Gauge className="w-3.5 h-3.5" /> Closed Direct-Current Loop
              </span>
              <span className="text-[11px] text-slate-400">
                Joule Dissipation: <strong className="text-white">{power.toFixed(1)} J/s</strong>
              </span>
            </div>

            {/* SVG Circuit Canvas */}
            <svg viewBox="0 0 420 120" className="w-full h-28">
              {/* Circuit wire loop */}
              <rect
                x="40"
                y="20"
                width="340"
                height="80"
                rx="8"
                fill="none"
                stroke="#334155"
                strokeWidth="3"
              />

              {/* Animated current dots */}
              <rect
                x="40"
                y="20"
                width="340"
                height="80"
                rx="8"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="6 14"
                strokeDashoffset={-current * 10}
                className="transition-all"
              />

              {/* Battery at Left */}
              <g transform="translate(40, 60)">
                <line x1="-12" y1="-18" x2="-12" y2="18" stroke="#F59E0B" strokeWidth="3" />
                <line x1="12" y1="-10" x2="12" y2="10" stroke="#94A3B8" strokeWidth="3" />
                <text x="-20" y="-12" fill="#F59E0B" fontSize="10" fontWeight="bold">+</text>
                <text x="18" y="-6" fill="#94A3B8" fontSize="10" fontWeight="bold">-</text>
                <text x="-5" y="32" fill="#E2E8F0" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  {voltage.toFixed(1)}V
                </text>
              </g>

              {/* Resistor at Top */}
              <g transform="translate(210, 20)">
                <path
                  d="M -30 0 L -20 -8 L -10 8 L 0 -8 L 10 8 L 20 -8 L 30 0"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <text x="0" y="-14" fill="#38BDF8" fontSize="10" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
                  R = {resistance.toFixed(1)} Ω
                </text>
              </g>

              {/* Voltmeter Connected in Parallel */}
              <g transform="translate(210, 65)">
                <line x1="-30" y1="-45" x2="-30" y2="-12" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
                <line x1="30" y1="-45" x2="30" y2="-12" stroke="#64748B" strokeWidth="1.5" strokeDasharray="2 2" />
                <line x1="-30" y1="-12" x2="-12" y2="-12" stroke="#64748B" strokeWidth="1.5" />
                <line x1="30" y1="-12" x2="12" y2="-12" stroke="#64748B" strokeWidth="1.5" />
                <circle cx="0" cy="-12" r="12" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
                <text x="0" y="-8" fill="#F59E0B" fontSize="10" textAnchor="middle" fontWeight="bold">V</text>
              </g>

              {/* Ammeter at Bottom in Series */}
              <g transform="translate(210, 100)">
                <circle cx="0" cy="0" r="12" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
                <text x="0" y="4" fill="#10B981" fontSize="10" textAnchor="middle" fontWeight="bold">A</text>
                <text x="0" y="19" fill="#10B981" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  {current.toFixed(2)} A
                </text>
              </g>
            </svg>
          </div>

          {/* Dynamic Characteristic Graph */}
          <div className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 p-3 flex flex-col justify-between">
            <div className="flex justify-between items-center text-[11px] text-slate-400">
              <span className="font-semibold text-slate-200">
                {plotMode === 'VI' ? 'V vs I Graph (Ohmic Line)' : 'I vs V Graph (Conductance Line)'}
              </span>
              <span className="font-mono text-amber-400 text-[10px]">
                {plotMode === 'VI' ? `Slope = R = ${resistance.toFixed(1)} Ω` : `Slope = G = ${conductance.toFixed(3)} S`}
              </span>
            </div>

            {/* SVG Plot */}
            <svg viewBox="0 0 360 120" className="w-full h-28">
              {/* Grid lines */}
              <line x1="40" y1="100" x2="340" y2="100" stroke="#334155" strokeWidth="1.5" />
              <line x1="40" y1="10" x2="40" y2="100" stroke="#334155" strokeWidth="1.5" />

              {/* Axis labels */}
              {plotMode === 'VI' ? (
                <>
                  <text x="330" y="112" fill="#94A3B8" fontSize="9" fontFamily="monospace">I (A)</text>
                  <text x="18" y="20" fill="#94A3B8" fontSize="9" fontFamily="monospace">V (V)</text>
                </>
              ) : (
                <>
                  <text x="330" y="112" fill="#94A3B8" fontSize="9" fontFamily="monospace">V (V)</text>
                  <text x="18" y="20" fill="#94A3B8" fontSize="9" fontFamily="monospace">I (A)</text>
                </>
              )}

              {/* Characteristic linear ray */}
              {/* In VI mode: x is I (max 5A -> 300px), y is V (max 30V -> 90px) */}
              {plotMode === 'VI' ? (
                <>
                  <line
                    x1="40"
                    y1="100"
                    x2={40 + 5 * 50}
                    y2={100 - (5 * resistance / 30) * 85}
                    stroke="#F59E0B"
                    strokeWidth="2.5"
                  />
                  {/* Operating Point */}
                  <circle
                    cx={Math.min(340, 40 + current * 50)}
                    cy={Math.max(15, 100 - (voltage / 30) * 85)}
                    r="5"
                    fill="#38BDF8"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </>
              ) : (
                <>
                  <line
                    x1="40"
                    y1="100"
                    x2={40 + (30 / 30) * 280}
                    y2={100 - ((30 * conductance) / 5) * 85}
                    stroke="#10B981"
                    strokeWidth="2.5"
                  />
                  {/* Operating Point */}
                  <circle
                    cx={Math.min(340, 40 + (voltage / 30) * 280)}
                    cy={Math.max(15, 100 - (current / 5) * 85)}
                    r="5"
                    fill="#F59E0B"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
