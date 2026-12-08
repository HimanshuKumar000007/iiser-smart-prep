import React, { useState, useMemo, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, Sparkles, CheckCircle2, XCircle, Gauge } from 'lucide-react';
import { InlineMath } from '../MathView';

interface CathodeMaterial {
  name: string;
  symbol: string;
  workFunctionEV: number;
}

const CATHODES: CathodeMaterial[] = [
  { name: 'Cesium', symbol: 'Cs', workFunctionEV: 2.14 },
  { name: 'Potassium', symbol: 'K', workFunctionEV: 2.30 },
  { name: 'Sodium', symbol: 'Na', workFunctionEV: 2.75 },
  { name: 'Zinc', symbol: 'Zn', workFunctionEV: 4.31 },
];

export const PhotoelectricTubeLab: React.FC = () => {
  const [selectedCathode, setSelectedCathode] = useState<CathodeMaterial>(CATHODES[0]);
  const [wavelengthNM, setWavelengthNM] = useState<number>(380); // nm
  const [intensity, setIntensity] = useState<number>(50); // %
  const [collectorVoltage, setCollectorVoltage] = useState<number>(1.0); // Volts (-3.0 to +3.0)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [animTime, setAnimTime] = useState<number>(0);

  // Physics calculations
  const photonEnergyEV = useMemo(() => {
    return 1240 / wavelengthNM;
  }, [wavelengthNM]);

  const thresholdWavelengthNM = useMemo(() => {
    return 1240 / selectedCathode.workFunctionEV;
  }, [selectedCathode]);

  const thresholdFrequencyHz = useMemo(() => {
    return (selectedCathode.workFunctionEV * 1.60218e-19) / 6.626e-34;
  }, [selectedCathode]);

  const isEmitting = wavelengthNM <= thresholdWavelengthNM;

  const kMaxEV = useMemo(() => {
    return isEmitting ? photonEnergyEV - selectedCathode.workFunctionEV : 0;
  }, [isEmitting, photonEnergyEV, selectedCathode]);

  const stoppingPotentialV = useMemo(() => {
    return kMaxEV; // in Volts because K_max in eV equals e * V_s
  }, [kMaxEV]);

  // Max speed in m/s
  const vMaxMS = useMemo(() => {
    if (!isEmitting || kMaxEV <= 0) return 0;
    const kJoules = kMaxEV * 1.60218e-19;
    return Math.sqrt((2 * kJoules) / 9.10938e-31);
  }, [isEmitting, kMaxEV]);

  // Photocurrent calculation model
  // If V < -Vs => Current = 0
  // If V >= -Vs => smooth rise up to saturation at V >= 0.5 V
  const photocurrentUA = useMemo(() => {
    if (!isEmitting) return 0;
    if (collectorVoltage <= -stoppingPotentialV) return 0;

    const baseSatCurrent = (intensity / 100) * 12.0; // max 12 microAmps
    if (collectorVoltage >= 0.5) {
      return baseSatCurrent;
    }
    // Smooth transition from stopping potential to saturation
    const fraction = (collectorVoltage + stoppingPotentialV) / (0.5 + stoppingPotentialV);
    return Math.max(0, baseSatCurrent * Math.pow(Math.min(1, fraction), 1.4));
  }, [isEmitting, collectorVoltage, stoppingPotentialV, intensity]);

  // Animation ticker
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAnimTime((t) => (t + 0.05) % 1.0);
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleReset = () => {
    setSelectedCathode(CATHODES[0]);
    setWavelengthNM(380);
    setIntensity(50);
    setCollectorVoltage(1.0);
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#070b19] p-5 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              Simulation 25.02
            </span>
            <span className="text-xs text-white/50 font-mono">Lenard-Hertz Vacuum Apparatus</span>
          </div>
          <h4 className="text-lg font-bold text-white mt-1">Photoelectric Tube & Electron Dynamics Virtual Lab</h4>
        </div>

        {/* Cathode Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50 font-mono">Cathode:</span>
          <div className="flex gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
            {CATHODES.map((c) => (
              <button
                key={c.symbol}
                onClick={() => setSelectedCathode(c)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedCathode.symbol === c.symbol
                    ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {c.symbol} ({c.workFunctionEV}eV)
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG Photoelectric Tube Visualizer */}
      <div className="relative rounded-xl border border-white/10 bg-gradient-to-b from-[#060a1c] to-[#030510] p-4 overflow-hidden">
        <svg viewBox="0 0 640 250" className="w-full h-auto max-h-[250px]">
          <defs>
            <linearGradient id="tubeGlass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="uvBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={wavelengthNM < 400 ? '#c084fc' : wavelengthNM < 520 ? '#22d3ee' : '#f87171'} stopOpacity="0.7" />
              <stop offset="100%" stopColor={wavelengthNM < 400 ? '#c084fc' : wavelengthNM < 520 ? '#22d3ee' : '#f87171'} stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Outer Glass Envelope */}
          <rect x="70" y="30" width="500" height="150" rx="45" fill="url(#tubeGlass)" stroke="#475569" strokeWidth="2.5" />
          <text x="320" y="48" fill="#64748b" fontSize="10" textAnchor="middle" fontFamily="monospace">
            Evacuated Quartz Glass Tube (High Vacuum)
          </text>

          {/* Quartz Window on Top */}
          <rect x="130" y="24" width="70" height="12" rx="3" fill="#38bdf8" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="165" y="20" fill="#38bdf8" fontSize="9" textAnchor="middle" fontWeight="bold">Quartz Window</text>

          {/* Incident Monochromatic Light Beam */}
          <polygon points="140,24 190,24 125,140 105,140" fill="url(#uvBeam)" />
          <line x1="165" y1="5" x2="115" y2="105" stroke={wavelengthNM < 400 ? '#c084fc' : '#22d3ee'} strokeWidth="1.5" strokeDasharray="4 2" />

          {/* Emitter Cathode (C) - Left */}
          <rect x="100" y="60" width="12" height="90" rx="3" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="106" y="165" fill="#f59e0b" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
            Cathode (C)
          </text>
          <text x="106" y="177" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">
            {selectedCathode.name}
          </text>

          {/* Collector Anode (A) - Right */}
          <rect x="520" y="60" width="12" height="90" rx="3" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="526" y="165" fill="#38bdf8" fontSize="11" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
            Anode (A)
          </text>
          <text x="526" y="177" fill="#64748b" fontSize="9" textAnchor="middle" fontFamily="monospace">
            Collector
          </text>

          {/* Electric Field Arrows in the Gap */}
          {collectorVoltage !== 0 && (
            <g opacity="0.6">
              <line x1="130" y1="75" x2="500" y2="75" stroke={collectorVoltage > 0 ? '#10b981' : '#f43f5e'} strokeWidth="1" strokeDasharray="6 4" />
              <line x1="130" y1="135" x2="500" y2="135" stroke={collectorVoltage > 0 ? '#10b981' : '#f43f5e'} strokeWidth="1" strokeDasharray="6 4" />
              <text x="320" y="70" fill={collectorVoltage > 0 ? '#10b981' : '#f43f5e'} fontSize="9" textAnchor="middle" fontFamily="monospace">
                {collectorVoltage > 0 ? 'Accelerating Field → (Collector +)' : 'Retarding Field ← (Collector -)'}
              </text>
            </g>
          )}

          {/* Flying Photoelectrons */}
          {isEmitting && (
            <g>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const progress = (animTime + i * 0.16) % 1.0;
                // If retarding voltage >= Vs, electrons decelerate and turn around before reaching anode
                let reachFraction = 1.0;
                if (collectorVoltage < 0) {
                  reachFraction = Math.max(0.1, (kMaxEV + collectorVoltage) / kMaxEV);
                }

                const currentX = collectorVoltage <= -stoppingPotentialV
                  ? 115 + progress * 80 * reachFraction // turn back
                  : 115 + progress * (520 - 115);
                const currentY = 70 + (i * 13) + Math.sin(progress * Math.PI) * (i % 2 === 0 ? 8 : -8);

                // Hide electron if it can't reach and exceeded turnaround
                if (collectorVoltage <= -stoppingPotentialV && progress > 0.6) return null;

                return (
                  <g key={i}>
                    <circle cx={currentX} cy={currentY} r="3.5" fill="#22d3ee" filter="drop-shadow(0 0 4px #06b6d4)" />
                    {/* Tail */}
                    <line x1={currentX - 6} y1={currentY} x2={currentX} y2={currentY} stroke="#22d3ee" strokeWidth="1" opacity="0.7" />
                  </g>
                );
              })}
            </g>
          )}

          {/* External Circuit Lines */}
          <path d="M 106,150 L 106,220 L 250,220" fill="none" stroke="#64748b" strokeWidth="2" />
          <path d="M 526,150 L 526,220 L 390,220" fill="none" stroke="#64748b" strokeWidth="2" />

          {/* Battery / Variable Voltage Source Box */}
          <rect x="250" y="205" width="65" height="30" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <text x="282" y="224" fill="#f59e0b" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {collectorVoltage >= 0 ? `+${collectorVoltage.toFixed(2)}V` : `${collectorVoltage.toFixed(2)}V`}
          </text>
          <text x="282" y="243" fill="#64748b" fontSize="8" textAnchor="middle">Potential V</text>

          {/* Microammeter Indicator Circle */}
          <circle cx="355" cy="220" r="15" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" />
          <text x="355" y="217" fill="#06b6d4" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">μA</text>
          <text x="355" y="228" fill="#ffffff" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
            {photocurrentUA.toFixed(1)}
          </text>
          <text x="355" y="243" fill="#64748b" fontSize="8" textAnchor="middle">Photocurrent</text>
        </svg>

        {/* Status telemetry banner */}
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono bg-black/60 p-3 rounded-lg border border-white/5">
          <div>
            <span className="text-white/40 block">Photon Energy E:</span>
            <span className="text-cyan-400 font-bold">{photonEnergyEV.toFixed(2)} eV</span>
          </div>
          <div>
            <span className="text-white/40 block">Max Kinetic Energy:</span>
            <span className="text-emerald-400 font-bold">{kMaxEV.toFixed(2)} eV</span>
          </div>
          <div>
            <span className="text-white/40 block">Stopping Potential:</span>
            <span className="text-rose-400 font-bold">V_s = {stoppingPotentialV.toFixed(2)} V</span>
          </div>
          <div>
            <span className="text-white/40 block">Max Velocity v_max:</span>
            <span className="text-purple-300 font-bold">{(vMaxMS / 1e5).toFixed(2)} × 10⁵ m/s</span>
          </div>
        </div>
      </div>

      {/* Controls Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/30 p-4 rounded-xl border border-white/5">
        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-white/70">Wavelength (<InlineMath math="\lambda" />):</span>
            <span className="text-cyan-400 font-bold">{wavelengthNM} nm</span>
          </div>
          <input
            type="range"
            min="200"
            max="700"
            step="5"
            value={wavelengthNM}
            onChange={(e) => setWavelengthNM(Number(e.target.value))}
            className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 mt-1 font-mono">
            <span>200 nm (UV)</span>
            <span>Threshold: {thresholdWavelengthNM.toFixed(0)} nm</span>
            <span>700 nm (Red)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-white/70">Light Intensity:</span>
            <span className="text-amber-400 font-bold">{intensity}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={intensity}
            onChange={(e) => setIntensity(Number(e.target.value))}
            className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <span className="text-[10px] text-white/40 block mt-1 font-mono">
            Scales saturation photocurrent linearly
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs font-mono mb-1">
            <span className="text-white/70">Collector Voltage V:</span>
            <span className={`font-bold ${collectorVoltage >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {collectorVoltage >= 0 ? `+${collectorVoltage.toFixed(2)} V` : `${collectorVoltage.toFixed(2)} V`}
            </span>
          </div>
          <input
            type="range"
            min="-3.0"
            max="3.0"
            step="0.05"
            value={collectorVoltage}
            onChange={(e) => setCollectorVoltage(Number(e.target.value))}
            className="w-full accent-rose-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 mt-1 font-mono">
            <span>-3.0 V (Retarding)</span>
            <span>0.0 V</span>
            <span>+3.0 V (Accelerating)</span>
          </div>
        </div>
      </div>

      {/* Footer & Reset */}
      <div className="flex justify-between items-center pt-2 border-t border-white/5">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-all"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <span className="text-xs text-white/40 font-mono hidden sm:inline">
            Status: {isEmitting ? 'Photoemission in Progress' : 'Wavelength Above Cutoff (E < φ)'}
          </span>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs font-mono py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>
    </div>
  );
};
