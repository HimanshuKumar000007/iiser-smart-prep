import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Zap, Activity } from 'lucide-react';
import { InlineMath } from '../MathView';

export const InductorLab: React.FC = () => {
  const [inductance, setInductance] = useState(0.2); // Henrys
  const [frequency, setFrequency] = useState(50); // Hz
  const [peakVoltage, setPeakVoltage] = useState(200); // Volts
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);

  const requestRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(performance.now());

  // Derived quantities
  const omega = 2 * Math.PI * frequency;
  const xl = omega * inductance; // Reactance in Ohms
  const peakCurrent = peakVoltage / xl;
  const vRms = peakVoltage / Math.SQRT2;
  const iRms = peakCurrent / Math.SQRT2;
  const peakMagneticEnergy = 0.5 * inductance * peakCurrent * peakCurrent; // Joules

  // Instantaneous quantities
  const instVoltage = peakVoltage * Math.sin(omega * time);
  // Current lags by 90 deg: -cos(omega*t)
  const instCurrent = peakCurrent * Math.sin(omega * time - Math.PI / 2);
  const instPower = instVoltage * instCurrent; // - (V0*I0 / 2) * sin(2*omega*t)
  const instMagneticEnergy = 0.5 * inductance * instCurrent * instCurrent;

  useEffect(() => {
    const animate = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      if (isPlaying) {
        setTime((prev) => prev + dt * 0.18);
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = performance.now();
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying]);

  const handleReset = () => {
    setInductance(0.2);
    setFrequency(50);
    setPeakVoltage(200);
    setTime(0);
    setIsPlaying(true);
  };

  // Waveform polyline points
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
    const iVal = peakCurrent * Math.sin(omega * tSample - Math.PI / 2);
    const pVal = vVal * iVal;

    const yV = cy - (vVal / (peakVoltage * 1.25)) * (height * 0.42);
    const yI = cy - (iVal / (peakCurrent * 1.25)) * (height * 0.42);
    const yP = cy - (pVal / (peakVoltage * peakCurrent * 0.65)) * (height * 0.42);

    pointsV.push(`${x.toFixed(1)},${yV.toFixed(1)}`);
    pointsI.push(`${x.toFixed(1)},${yI.toFixed(1)}`);
    pointsP.push(`${x.toFixed(1)},${yP.toFixed(1)}`);
  }

  // Magnetic field flux line expansion intensity
  const fieldOpacity = Math.abs(instCurrent) / peakCurrent;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6 text-slate-200">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold block mb-1">
            Interactive Physics Laboratory 03
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            AC Source Across Pure Inductor (90° Phase Lag)
          </h3>
          <p className="text-xs text-slate-400">
            Explore inductive reactance <InlineMath math="X_L = 2\pi f L" />, verify that current lags voltage by exactly 90°, and see why net average real power is identically zero.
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

      {/* Grid: Animated Inductor & Oscilloscope */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Animated Inductor Coil (5 cols) */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-2 left-3 text-[10px] font-mono text-slate-400">
            INDUCTOR COIL &amp; B-FIELD
          </div>

          <svg viewBox="0 0 280 200" className="w-full max-w-[260px] h-auto my-2">
            {/* Wires */}
            <rect x="40" y="30" width="200" height="140" rx="8" fill="none" stroke="#475569" strokeWidth="3" />

            {/* AC Source */}
            <circle cx="40" cy="100" r="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
            <path d="M 30,100 Q 35,88 40,100 T 50,100" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <text x="40" y="140" fill="#f59e0b" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              ~ AC Source
            </text>

            {/* Inductor Spring Coils */}
            <path
              d="M 240,55 
                 C 220,55 220,75 240,75 
                 C 220,75 220,95 240,95 
                 C 220,95 220,115 240,115 
                 C 220,115 220,135 240,135 
                 C 220,135 220,150 240,150"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Dynamic Magnetic Flux Lines pulsating inside coil */}
            <g style={{ opacity: fieldOpacity }}>
              <ellipse cx="230" cy="100" rx="20" ry="45" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
              <ellipse cx="230" cy="100" rx="30" ry="60" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="4 3" />
            </g>

            <text x="230" y="175" fill="#06b6d4" fontSize="10" textAnchor="middle" fontFamily="monospace" fontWeight="bold">
              L = {inductance} H
            </text>
          </svg>

          {/* Real-time Status */}
          <div className="w-full grid grid-cols-2 gap-2 text-center pt-2 border-t border-slate-800 font-mono text-xs">
            <div className="bg-slate-900 p-2 rounded-lg border border-cyan-500/30">
              <span className="text-[10px] text-slate-400 block">X_L (Reactance)</span>
              <span className="text-cyan-400 font-bold">{xl.toFixed(1)} Ω</span>
            </div>
            <div className="bg-slate-900 p-2 rounded-lg border border-purple-500/30">
              <span className="text-[10px] text-slate-400 block">U_B (Stored Energy)</span>
              <span className="text-purple-300 font-bold">{(instMagneticEnergy * 1000).toFixed(1)} mJ</span>
            </div>
          </div>
        </div>

        {/* Oscilloscope Graphs (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono font-bold text-slate-300">OSCILLOSCOPE: v(t), i(t) &amp; p(t)</span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="text-amber-400 font-semibold">— v(t)</span>
              <span className="text-cyan-400 font-semibold">— i(t) (Lags 90°)</span>
              <span className="text-emerald-400 font-semibold">--- p(t) (Avg=0)</span>
            </div>
          </div>

          <div className="relative w-full h-[180px] bg-slate-950 border border-slate-900 rounded-lg overflow-hidden flex items-center justify-center">
            {/* Background grid */}
            <svg className="absolute inset-0 w-full h-full stroke-slate-900 stroke-[1]">
              <line x1="0" y1="45" x2="100%" y2="45" />
              <line x1="0" y1="90" x2="100%" y2="90" stroke="#334155" strokeDasharray="3 3" />
              <line x1="0" y1="135" x2="100%" y2="135" />
            </svg>

            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full relative z-10">
              <line x1="0" y1={cy} x2={width} y2={cy} stroke="#64748b" strokeWidth="1" strokeDasharray="4 4" />
              {/* Power Curve (symmetric above and below zero, zero net area!) */}
              <polyline points={pointsP.join(' ')} fill="none" stroke="#10b981" strokeWidth="1.8" strokeDasharray="3 2" />
              {/* Voltage Curve */}
              <polyline points={pointsV.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              {/* Current Curve */}
              <polyline points={pointsI.join(' ')} fill="none" stroke="#06b6d4" strokeWidth="2" />
            </svg>
          </div>

          <p className="text-[11px] text-slate-400 mt-2 text-center">
            Notice: Current <strong className="text-cyan-400">lags voltage by 90°</strong> (reaches peak a quarter-cycle later). Power pulses above and below the zero axis equally, proving <strong className="text-emerald-400">Average Real Power = 0 W</strong>!
          </p>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Inductance (L):</span>
            <span className="font-mono text-cyan-400 font-bold">{inductance} H</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="1.0"
            step="0.05"
            value={inductance}
            onChange={(e) => setInductance(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>0.05 H</span>
            <span>1.00 H</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Frequency (f):</span>
            <span className="font-mono text-purple-400 font-bold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="20"
            max="150"
            step="5"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>20 Hz</span>
            <span>150 Hz</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Peak Voltage (V₀):</span>
            <span className="font-mono text-amber-400 font-bold">{peakVoltage} V</span>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={peakVoltage}
            onChange={(e) => setPeakVoltage(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="text-[10px] text-slate-500 flex justify-between font-mono">
            <span>50 V</span>
            <span>300 V</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Inductive Reactance</span>
          <span className="text-cyan-400 font-bold text-sm">{xl.toFixed(1)} Ω</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">I_RMS Current</span>
          <span className="text-white font-bold text-sm">{iRms.toFixed(2)} A</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Peak Magnetic Energy</span>
          <span className="text-purple-400 font-bold text-sm">{(peakMagneticEnergy * 1000).toFixed(1)} mJ</span>
        </div>
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase">Average Real Power</span>
          <span className="text-emerald-400 font-bold text-sm">0.00 W (Wattless)</span>
        </div>
      </div>
    </div>
  );
};
