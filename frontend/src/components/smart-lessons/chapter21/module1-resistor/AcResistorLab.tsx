import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Activity, Zap, Flame } from 'lucide-react';
import { InlineMath } from '../MathView';

export const AcResistorLab: React.FC = () => {
  const [peakVoltage, setPeakVoltage] = useState(230); // Volts
  const [resistance, setResistance] = useState(50); // Ohms
  const [frequency, setFrequency] = useState(50); // Hz
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  // Derived quantities
  const omega = 2 * Math.PI * frequency;
  const peakCurrent = peakVoltage / resistance;
  const vRms = peakVoltage / Math.SQRT2;
  const iRms = peakCurrent / Math.SQRT2;
  const avgPower = vRms * iRms;

  const instVoltage = peakVoltage * Math.sin(omega * time);
  const instCurrent = peakCurrent * Math.sin(omega * time);
  const instPower = instVoltage * instCurrent;

  useEffect(() => {
    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setTime((prev) => prev + dt * 0.2); // slowed down for clear visual wave inspection
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying]);

  const handleReset = () => {
    setPeakVoltage(230);
    setResistance(50);
    setFrequency(50);
    setTime(0);
    setIsPlaying(true);
  };

  // Generate SVG waveform paths for one period T centered at current time
  const width = 500;
  const height = 180;
  const cy = height / 2;
  const periodsToShow = 2;
  const T = 1 / frequency;
  const totalWindowTime = periodsToShow * T;

  const pointsV: string[] = [];
  const pointsI: string[] = [];
  const pointsP: string[] = [];

  const numSamples = 120;
  for (let i = 0; i <= numSamples; i++) {
    const tSample = time - totalWindowTime / 2 + (i / numSamples) * totalWindowTime;
    const x = (i / numSamples) * width;
    const vVal = peakVoltage * Math.sin(omega * tSample);
    const iVal = peakCurrent * Math.sin(omega * tSample);
    const pVal = vVal * iVal;

    // Scale to viewport
    const yV = cy - (vVal / (peakVoltage * 1.25)) * (height * 0.42);
    const yI = cy - (iVal / (peakCurrent * 1.25)) * (height * 0.42);
    // Power oscillates between 0 and 2*P_avg (so P_peak = V_0*I_0)
    const yP = cy + (height * 0.4) - (pVal / (peakVoltage * peakCurrent * 1.25)) * (height * 0.8);

    pointsV.push(`${x.toFixed(1)},${yV.toFixed(1)}`);
    pointsI.push(`${x.toFixed(1)},${yI.toFixed(1)}`);
    pointsP.push(`${x.toFixed(1)},${yP.toFixed(1)}`);
  }

  // Electron drift animation offset
  const electronShift = Math.sin(omega * time) * 35;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 text-slate-200">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
            Interactive Physics Laboratory 01
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            AC Source Across Pure Ohmic Resistor
          </h3>
          <p className="text-xs text-slate-400">
            Verify in-phase voltage and current oscillations, double-frequency instantaneous power, and constant average Joule dissipation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Grid: Schematic Circuit & Dual Waveform Oscilloscope */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Circuit Schematic (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-2 left-3 text-[10px] font-mono text-slate-400">
            CIRCUIT SCHEMATIC
          </div>
          <svg viewBox="0 0 280 200" className="w-full max-w-[260px] h-auto my-2">
            {/* Connecting Wires */}
            <rect x="40" y="30" width="200" height="140" rx="8" fill="none" stroke="#475569" strokeWidth="3" />

            {/* AC Source at Left */}
            <circle cx="40" cy="100" r="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
            <path
              d="M 30,100 Q 35,88 40,100 T 50,100"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <text x="40" y="140" fill="#f59e0b" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              ~ AC Source
            </text>

            {/* Resistor at Right */}
            <rect x="226" y="60" width="28" height="80" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" />
            {/* Zig-zag resistor lines */}
            <path
              d="M 240,60 L 240,70 L 232,75 L 248,85 L 232,95 L 248,105 L 232,115 L 248,125 L 240,130 L 240,140"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <text x="240" y="160" fill="#38bdf8" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              R = {resistance} Ω
            </text>

            {/* Alternating Mobile Electron Indicators */}
            <g transform={`translate(${electronShift}, 0)`}>
              <circle cx="100" cy="30" r="4.5" fill="#a855f7" />
              <circle cx="140" cy="30" r="4.5" fill="#a855f7" />
              <circle cx="180" cy="30" r="4.5" fill="#a855f7" />
            </g>
            <g transform={`translate(${-electronShift}, 0)`}>
              <circle cx="100" cy="170" r="4.5" fill="#a855f7" />
              <circle cx="140" cy="170" r="4.5" fill="#a855f7" />
              <circle cx="180" cy="170" r="4.5" fill="#a855f7" />
            </g>

            {/* Polarity indicators */}
            <text x="140" y="22" fill="#a855f7" fontSize="9" textAnchor="middle" fontFamily="monospace">
              Alternating Charge Drift (In-Phase)
            </text>
          </svg>

          {/* Instantaneous Values Pill */}
          <div className="w-full grid grid-cols-2 gap-2 text-center pt-2 border-t border-slate-800/80 font-mono text-xs">
            <div className="bg-slate-900 p-1.5 rounded-lg border border-amber-500/30">
              <span className="text-[10px] text-slate-400 block">v(t) [Voltage]</span>
              <span className="text-amber-400 font-bold">{instVoltage.toFixed(1)} V</span>
            </div>
            <div className="bg-slate-900 p-1.5 rounded-lg border border-cyan-500/30">
              <span className="text-[10px] text-slate-400 block">i(t) [Current]</span>
              <span className="text-cyan-400 font-bold">{instCurrent.toFixed(2)} A</span>
            </div>
          </div>
        </div>

        {/* Oscilloscope Graphs (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono font-bold text-slate-300">OSCILLOSCOPE: v(t), i(t) &amp; p(t)</span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="text-amber-400 font-semibold">— v(t)</span>
              <span className="text-cyan-400 font-semibold">— i(t)</span>
              <span className="text-emerald-400 font-semibold">--- p(t)</span>
            </div>
          </div>

          <div className="relative w-full h-[180px] bg-slate-950 border border-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
            {/* Background grid */}
            <svg className="absolute inset-0 w-full h-full stroke-slate-900 stroke-[1]">
              <line x1="0" y1="45" x2="100%" y2="45" />
              <line x1="0" y1="90" x2="100%" y2="90" stroke="#334155" strokeDasharray="3 3" />
              <line x1="0" y1="135" x2="100%" y2="135" />
              <line x1="125" y1="0" x2="125" y2="100%" />
              <line x1="250" y1="0" x2="250" y2="100%" stroke="#334155" />
              <line x1="375" y1="0" x2="375" y2="100%" />
            </svg>

            {/* Dynamic Waveform Polyline */}
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full relative z-10 preserve-3d">
              {/* Center Zero Axis */}
              <line x1="0" y1={cy} x2={width} y2={cy} stroke="#64748b" strokeWidth="1" strokeDasharray="4 4" />
              
              {/* Power Curve (Green dashed) */}
              <polyline points={pointsP.join(' ')} fill="none" stroke="#10b981" strokeWidth="1.8" strokeDasharray="3 2" />
              
              {/* Voltage Curve (Amber) */}
              <polyline points={pointsV.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              
              {/* Current Curve (Cyan) */}
              <polyline points={pointsI.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="2" />
            </svg>
          </div>

          <p className="text-[11px] text-slate-400 mt-2 text-center">
            Notice: Voltage and current cross zero simultaneously (<strong className="text-amber-300">Phase diff = 0°</strong>). Power curve is strictly <strong className="text-emerald-400">positive</strong> with double frequency (<InlineMath math="2f" />).
          </p>
        </div>
      </div>

      {/* Parameter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Peak Voltage (V₀):</span>
            <span className="font-mono text-amber-400 font-bold">{peakVoltage} V</span>
          </div>
          <input
            type="range"
            min="50"
            max="350"
            step="5"
            value={peakVoltage}
            onChange={(e) => setPeakVoltage(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>50 V</span>
            <span>350 V</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Resistance (R):</span>
            <span className="font-mono text-cyan-400 font-bold">{resistance} Ω</span>
          </div>
          <input
            type="range"
            min="10"
            max="150"
            step="5"
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>10 Ω</span>
            <span>150 Ω</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Frequency (f):</span>
            <span className="font-mono text-purple-400 font-bold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>10 Hz</span>
            <span>100 Hz</span>
          </div>
        </div>
      </div>

      {/* Metrics Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">V_RMS (Effective)</span>
          <span className="text-amber-400 font-bold text-sm">{vRms.toFixed(1)} V</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">I_RMS (Effective)</span>
          <span className="text-cyan-400 font-bold text-sm">{iRms.toFixed(2)} A</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Avg Power (P_avg)</span>
          <span className="text-emerald-400 font-bold text-sm">{avgPower.toFixed(1)} W</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Phase Angle (Δϕ)</span>
          <span className="text-white font-bold text-sm">0.0° (In Phase)</span>
        </div>
      </div>
    </div>
  );
};
