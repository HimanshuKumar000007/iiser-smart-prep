import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Gauge, Cpu, ArrowRightLeft, Layers } from 'lucide-react';

export const GalvanometerLab: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'galvanometer' | 'ammeter' | 'voltmeter'>('galvanometer');

  // Mode 1: Galvanometer State
  const [galvCurrentMa, setGalvCurrentMa] = useState<number>(2.0); // mA
  const [galvTurns, setGalvTurns] = useState<number>(100);
  const [galvAreaCm2, setGalvAreaCm2] = useState<number>(5.0); // cm^2
  const [galvFieldB, setGalvFieldB] = useState<number>(0.25); // Tesla
  const [galvSpringK, setGalvSpringK] = useState<number>(2.5); // 10^-6 N*m/rad

  // Mode 2 & 3: Meter Conversion State
  const [galvResistanceG, setGalvResistanceG] = useState<number>(50); // Ohms
  const [fullScaleIgMa, setFullScaleIgMa] = useState<number>(2.0); // mA
  const [targetCurrentRangeA, setTargetCurrentRangeA] = useState<number>(10.0); // Amperes for ammeter
  const [targetVoltageRangeV, setTargetVoltageRangeV] = useState<number>(15.0); // Volts for voltmeter

  // Mode 1 Calculations
  const I_galv_SI = (galvCurrentMa * 1e-3);
  const A_galv_SI = (galvAreaCm2 * 1e-4);
  const k_SI = (galvSpringK * 1e-6);
  // theta (rad) = (N * A * B / k) * I
  const currentSensitivity_rad_per_A = (galvTurns * A_galv_SI * galvFieldB) / k_SI;
  const deflectionRad = currentSensitivity_rad_per_A * I_galv_SI;
  const deflectionDeg = Math.min(50, Math.max(-50, (deflectionRad * 180) / Math.PI));

  // Mode 2: Ammeter Calculations
  const Ig_A = fullScaleIgMa * 1e-3;
  // S = (Ig * G) / (I - Ig)
  const shuntResistanceS = targetCurrentRangeA > Ig_A
    ? (Ig_A * galvResistanceG) / (targetCurrentRangeA - Ig_A)
    : 0;
  const totalAmmeterResistance = (galvResistanceG * shuntResistanceS) / (galvResistanceG + shuntResistanceS);

  // Mode 3: Voltmeter Calculations
  // Rs = (V / Ig) - G
  const seriesResistanceRs = Ig_A > 0 ? (targetVoltageRangeV / Ig_A) - galvResistanceG : 0;
  const totalVoltmeterResistance = galvResistanceG + seriesResistanceRs;

  const handleReset = () => {
    setGalvCurrentMa(2.0);
    setGalvTurns(100);
    setGalvAreaCm2(5.0);
    setGalvFieldB(0.25);
    setGalvSpringK(2.5);
    setGalvResistanceG(50);
    setFullScaleIgMa(2.0);
    setTargetCurrentRangeA(10.0);
    setTargetVoltageRangeV(15.0);
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <Gauge className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 10</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Moving Coil Galvanometer & Electrical Meter Conversion Lab
          </h3>
          <p className="text-xs text-slate-300">
            Simulate radial field deflection, compute torsional equilibrium, and design precision shunt ammeters and series multiplier voltmeters.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setActiveMode('galvanometer')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeMode === 'galvanometer'
              ? 'bg-amber-500 text-black font-semibold shadow-md shadow-amber-950/40'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Gauge className="w-3.5 h-3.5" />
          <span>Mode 1: Galvanometer Dial & Radial Field</span>
        </button>
        <button
          onClick={() => setActiveMode('ammeter')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeMode === 'ammeter'
              ? 'bg-amber-500 text-black font-semibold shadow-md shadow-amber-950/40'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          <span>Mode 2: Ammeter Conversion (Shunt S)</span>
        </button>
        <button
          onClick={() => setActiveMode('voltmeter')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeMode === 'voltmeter'
              ? 'bg-amber-500 text-black font-semibold shadow-md shadow-amber-950/40'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Mode 3: Voltmeter Conversion (Series Multiplier R_s)</span>
        </button>
      </div>

      {/* Mode 1: Moving Coil Galvanometer Simulation */}
      {activeMode === 'galvanometer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Controls Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4 bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-white/5">
            {/* Current Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Input Current (<InlineMath math="I" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvCurrentMa.toFixed(2)} mA</span>
              </div>
              <input
                type="range"
                min="0"
                max="5.0"
                step="0.1"
                value={galvCurrentMa}
                onChange={(e) => setGalvCurrentMa(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Coil Turns */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Coil Turns (<InlineMath math="N" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvTurns}</span>
              </div>
              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={galvTurns}
                onChange={(e) => setGalvTurns(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Radial Field */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Radial Field (<InlineMath math="B" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvFieldB.toFixed(2)} T</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.6"
                step="0.05"
                value={galvFieldB}
                onChange={(e) => setGalvFieldB(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            {/* Restoring Torsion Constant */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Restoring Constant (<InlineMath math="k" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvSpringK.toFixed(1)} × 10⁻⁶ N·m/rad</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="5.0"
                step="0.2"
                value={galvSpringK}
                onChange={(e) => setGalvSpringK(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Visualizer Dial & Needle (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
              <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
                <span>Galvanometer Meter Dial (Radial Magnet Geometry)</span>
                <span className="text-emerald-400 font-bold font-mono">
                  Deflection: {deflectionDeg.toFixed(1)}°
                </span>
              </div>

              {/* SVG Meter Dial Stage */}
              <svg viewBox="0 0 320 200" className="w-full max-w-[340px] h-52">
                {/* Concave Permanent Magnet Poles */}
                {/* Left North Pole (Concave curve) */}
                <path d="M 30 50 Q 80 110, 30 170 L 10 170 L 10 50 Z" fill="#ef4444" opacity="0.8" />
                <text x="25" y="115" fill="#ffffff" fontSize="12" fontFamily="monospace" fontWeight="bold">N</text>

                {/* Right South Pole (Concave curve) */}
                <path d="M 290 50 Q 240 110, 290 170 L 310 170 L 310 50 Z" fill="#3b82f6" opacity="0.8" />
                <text x="285" y="115" fill="#ffffff" fontSize="12" fontFamily="monospace" fontWeight="bold">S</text>

                {/* Cylindrical Soft Iron Core at Center (160, 110) */}
                <circle cx="160" cy="110" r="32" fill="#334155" stroke="#64748b" strokeWidth="2" />
                <text x="160" y="114" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">Core</text>

                {/* Radial Magnetic Field Lines (Dashed red/blue) */}
                <line x1="75" y1="110" x2="128" y2="110" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="192" y1="110" x2="245" y2="110" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="90" y1="80" x2="135" y2="95" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1="185" y1="95" x2="230" y2="80" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 2" />

                {/* Meter Scale Arc at Top */}
                <path d="M 100 45 Q 160 25, 220 45" fill="none" stroke="#64748b" strokeWidth="2" />
                {/* Scale division ticks */}
                {[-30, -20, -10, 0, 10, 20, 30].map((t) => {
                  const tickRad = (t * Math.PI) / 180;
                  const tx1 = 160 + 90 * Math.sin(tickRad);
                  const ty1 = 120 - 90 * Math.cos(tickRad);
                  const tx2 = 160 + 98 * Math.sin(tickRad);
                  const ty2 = 120 - 98 * Math.cos(tickRad);
                  return (
                    <line key={t} x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="#94a3b8" strokeWidth="1.5" />
                  );
                })}
                <text x="160" y="22" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">0 (Center)</text>

                {/* Pivoted Galvanometer Pointer Needle */}
                {(() => {
                  const pRad = (deflectionDeg * Math.PI) / 180;
                  const needleLen = 85;
                  const tipX = 160 + needleLen * Math.sin(pRad);
                  const tipY = 110 - needleLen * Math.cos(pRad);

                  return (
                    <g>
                      <line x1="160" y1="110" x2={tipX} y2={tipY} stroke="#f43f5e" strokeWidth="2.5" />
                      <circle cx="160" cy="110" r="5" fill="#f43f5e" />
                      <circle cx={tipX} cy={tipY} r="2.5" fill="#fbbf24" />
                    </g>
                  );
                })()}
              </svg>

              {/* Status Note */}
              <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-300">
                  Linear Law: <strong className="text-amber-400 font-mono">θ = (NAB/k)·I (Strictly Linear)</strong>
                </span>
                <span className="text-[11px] font-mono text-cyan-400 font-bold">
                  S_i = {currentSensitivity_rad_per_A.toFixed(0)} rad/A
                </span>
              </div>
            </div>

            {/* Readouts */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Deflection (θ)</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                  {deflectionDeg.toFixed(2)}°
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Deflecting Torque (τ_m)</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                  {(galvTurns * I_galv_SI * A_galv_SI * galvFieldB * 1e6).toFixed(2)} μN·m
                </span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center col-span-2 sm:col-span-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Figure of Merit (K)</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                  {((1 / currentSensitivity_rad_per_A) * 1e6).toFixed(1)} μA/rad
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Ammeter Conversion */}
      {activeMode === 'ammeter' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Galvanometer Resistance (<InlineMath math="G" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvResistanceG} Ω</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={galvResistanceG}
                onChange={(e) => setGalvResistanceG(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Full-Scale Current (<InlineMath math="I_g" />):</span>
                <span className="font-mono text-amber-300 font-bold">{fullScaleIgMa.toFixed(1)} mA</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10.0"
                step="0.5"
                value={fullScaleIgMa}
                onChange={(e) => setFullScaleIgMa(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Target Range (<InlineMath math="I_{\max}" />):</span>
                <span className="font-mono text-amber-300 font-bold">{targetCurrentRangeA.toFixed(1)} A</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={targetCurrentRangeA}
                onChange={(e) => setTargetCurrentRangeA(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Schematic Diagram & Result */}
          <div className="p-5 rounded-xl bg-[#050716] border border-white/10 space-y-4">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Ammeter Conversion Circuit Schematic (Parallel Shunt Resistor S)
            </h4>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* ASCII / SVG Schematic */}
              <svg viewBox="0 0 340 120" className="w-full max-w-[340px] h-28">
                {/* Main line in */}
                <line x1="20" y1="60" x2="70" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
                <text x="35" y="50" fill="#f59e0b" fontSize="10" fontFamily="monospace">I={targetCurrentRangeA}A</text>

                {/* Split node */}
                <circle cx="70" cy="60" r="3.5" fill="#ffffff" />

                {/* Upper branch: Galvanometer G */}
                <line x1="70" y1="60" x2="110" y2="30" stroke="#94a3b8" strokeWidth="2" />
                <rect x="110" y="15" width="80" height="30" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                <text x="150" y="34" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">G = {galvResistanceG}Ω</text>
                <text x="150" y="10" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">Ig = {fullScaleIgMa}mA</text>
                <line x1="190" y1="30" x2="230" y2="60" stroke="#94a3b8" strokeWidth="2" />

                {/* Lower branch: Shunt S */}
                <line x1="70" y1="60" x2="110" y2="90" stroke="#94a3b8" strokeWidth="2" />
                <rect x="110" y="75" width="80" height="30" fill="#1e293b" stroke="#22c55e" strokeWidth="2" rx="4" />
                <text x="150" y="94" textAnchor="middle" fill="#22c55e" fontSize="11" fontFamily="monospace" fontWeight="bold">S (Shunt)</text>
                <text x="150" y="118" textAnchor="middle" fill="#22c55e" fontSize="9" fontFamily="monospace">I - Ig ≈ {targetCurrentRangeA}A</text>
                <line x1="190" y1="90" x2="230" y2="60" stroke="#94a3b8" strokeWidth="2" />

                {/* Recombine node */}
                <circle cx="230" cy="60" r="3.5" fill="#ffffff" />
                <line x1="230" y1="60" x2="280" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
              </svg>

              {/* Exact Formula & Solution Box */}
              <div className="flex-1 bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-400">
                  Formula: <span className="text-amber-300 font-bold">S = (I_g · G) / (I − I_g)</span>
                </div>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  Required Shunt S = {shuntResistanceS.toFixed(5)} Ω
                </div>
                <p className="text-xs text-slate-300">
                  Total Ammeter Resistance: <strong className="text-amber-300 font-mono">{totalAmmeterResistance.toFixed(5)} Ω</strong> (Extremely small, minimizing circuit voltage drop).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Voltmeter Conversion */}
      {activeMode === 'voltmeter' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Galvanometer Resistance (<InlineMath math="G" />):</span>
                <span className="font-mono text-amber-300 font-bold">{galvResistanceG} Ω</span>
              </div>
              <input
                type="range"
                min="10"
                max="200"
                step="5"
                value={galvResistanceG}
                onChange={(e) => setGalvResistanceG(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Full-Scale Current (<InlineMath math="I_g" />):</span>
                <span className="font-mono text-amber-300 font-bold">{fullScaleIgMa.toFixed(1)} mA</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="10.0"
                step="0.5"
                value={fullScaleIgMa}
                onChange={(e) => setFullScaleIgMa(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Target Range (<InlineMath math="V_{\max}" />):</span>
                <span className="font-mono text-amber-300 font-bold">{targetVoltageRangeV.toFixed(1)} V</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={targetVoltageRangeV}
                onChange={(e) => setTargetVoltageRangeV(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Schematic Diagram & Result */}
          <div className="p-5 rounded-xl bg-[#050716] border border-white/10 space-y-4">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
              Voltmeter Conversion Circuit Schematic (Series High Resistor R_s)
            </h4>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* SVG Series Schematic */}
              <svg viewBox="0 0 340 90" className="w-full max-w-[340px] h-20">
                <line x1="20" y1="45" x2="60" y2="45" stroke="#f59e0b" strokeWidth="2" />

                {/* Galvanometer G */}
                <rect x="60" y="25" width="85" height="40" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" rx="4" />
                <text x="102" y="49" textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">G = {galvResistanceG}Ω</text>

                <line x1="145" y1="45" x2="185" y2="45" stroke="#f59e0b" strokeWidth="2" />

                {/* Series Resistor R_s */}
                <rect x="185" y="25" width="95" height="40" fill="#1e293b" stroke="#f43f5e" strokeWidth="2" rx="4" />
                <text x="232" y="49" textAnchor="middle" fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold">R_s (Series)</text>

                <line x1="280" y1="45" x2="320" y2="45" stroke="#f59e0b" strokeWidth="2" />
                <text x="170" y="80" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">Total Voltage V = {targetVoltageRangeV}V</text>
              </svg>

              {/* Exact Formula & Solution Box */}
              <div className="flex-1 bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-slate-400">
                  Formula: <span className="text-amber-300 font-bold">R_s = (V / I_g) − G</span>
                </div>
                <div className="text-2xl font-bold font-mono text-rose-400">
                  Required Series R_s = {seriesResistanceRs.toFixed(1)} Ω ({((seriesResistanceRs)/1e3).toFixed(2)} kΩ)
                </div>
                <p className="text-xs text-slate-300">
                  Total Voltmeter Resistance: <strong className="text-amber-300 font-mono">{totalVoltmeterResistance.toFixed(1)} Ω</strong> (Extremely high, drawing negligible circuit current).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
