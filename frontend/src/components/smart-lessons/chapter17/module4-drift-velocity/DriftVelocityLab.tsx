import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Activity, RotateCcw, Zap, Compass, Layers } from 'lucide-react';

export const DriftVelocityLab: React.FC = () => {
  // Physical constants
  const e = 1.602e-19; // Coulomb
  const m = 9.109e-31; // kg (electron mass)

  // User adjustable controls
  const [electricField, setElectricField] = useState<number>(100); // V/m
  const [carrierDensityCoeff, setCarrierDensityCoeff] = useState<number>(8.5); // x 10^28 m^-3 (8.5 is Copper)
  const [tauFs, setTauFs] = useState<number>(25); // femtoseconds (10^-15 s)
  const [areaMm2, setAreaMm2] = useState<number>(1.5); // mm^2

  // Computed physical values
  const n = carrierDensityCoeff * 1e28; // m^-3
  const tau = tauFs * 1e-15; // s
  const A = areaMm2 * 1e-6; // m^2

  const vd = (e * electricField * tau) / m; // m/s
  const vdMmPerSec = vd * 1e3; // mm/s
  const current = n * e * A * vd; // Amperes
  const currentDensity = current / A; // A/m^2
  const conductivity = (n * e * e * tau) / m; // S/m
  const resistivity = 1 / conductivity; // Ohm.m
  const mobility = (e * tau) / m; // m^2 / (V.s)

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-amber-500/30 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <span className="text-[11px] font-bold font-mono text-amber-400 tracking-wider uppercase flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            Interactive Physics Laboratory • Module 04
          </span>
          <h3 className="text-lg font-bold text-white font-heading mt-0.5">
            Microscopic Electron Drift & Resistivity Simulator
          </h3>
        </div>
        <button
          onClick={() => {
            setElectricField(100);
            setCarrierDensityCoeff(8.5);
            setTauFs(25);
            setAreaMm2(1.5);
          }}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to Pure Copper
        </button>
      </div>

      {/* Grid: Controls and Interactive Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-3.5">
          {/* Electric Field Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Electric Field (<InlineMath math="E" />)
              </span>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {electricField.toFixed(0)} V/m
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={electricField}
              onChange={(e) => setElectricField(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>10 V/m</span>
              <span>250 V/m</span>
              <span>500 V/m</span>
            </div>
          </div>

          {/* Carrier Density Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Free Electron Density (<InlineMath math="n" />)
              </span>
              <span className="font-mono text-cyan-400 font-bold text-sm">
                {carrierDensityCoeff.toFixed(1)} × 10²⁸ m⁻³
              </span>
            </div>
            <input
              type="range"
              min="1.0"
              max="15.0"
              step="0.5"
              value={carrierDensityCoeff}
              onChange={(e) => setCarrierDensityCoeff(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1.0 (Semimetal)</span>
              <span>8.5 (Copper)</span>
              <span>15.0</span>
            </div>
          </div>

          {/* Relaxation Time Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Relaxation Time (<InlineMath math="\tau" />)
              </span>
              <span className="font-mono text-emerald-400 font-bold text-sm">
                {tauFs.toFixed(0)} fs (10⁻¹⁵ s)
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="1"
              value={tauFs}
              onChange={(e) => setTauFs(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>5 fs (Hot Lattice)</span>
              <span>25 fs</span>
              <span>50 fs (Cold Lattice)</span>
            </div>
          </div>

          {/* Wire Area Slider */}
          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-semibold">
                Cross-sectional Area (<InlineMath math="A" />)
              </span>
              <span className="font-mono text-purple-400 font-bold text-sm">
                {areaMm2.toFixed(1)} mm²
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="4.0"
              step="0.1"
              value={areaMm2}
              onChange={(e) => setAreaMm2(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
            />
          </div>
        </div>

        {/* Visualizer & Derived Quantities Column */}
        <div className="lg:col-span-7 space-y-4">
          {/* Microscopic Collision Visualization */}
          <div className="relative h-44 rounded-xl bg-slate-950 border border-slate-800 p-3 overflow-hidden flex flex-col justify-between">
            <div className="flex justify-between items-center text-[11px] text-slate-400 border-b border-slate-900 pb-1">
              <span className="font-mono text-amber-400 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" /> Directional Drift Superimposed on Thermal Collisions
              </span>
              <span className="text-slate-300 font-mono">
                <InlineMath math={`E = ${electricField}\\text{ V/m}`} /> →
              </span>
            </div>

            {/* SVG Lattice & Electron Paths */}
            <svg viewBox="0 0 380 110" className="w-full h-28">
              {/* Electric field gradient background arrow */}
              <defs>
                <linearGradient id="efieldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <rect x="10" y="10" width="360" height="90" rx="8" fill="url(#efieldGrad)" stroke="#1E293B" strokeWidth="1" />

              {/* Lattice metal cations */}
              {[
                { x: 45, y: 35 }, { x: 105, y: 35 }, { x: 165, y: 35 }, { x: 225, y: 35 }, { x: 285, y: 35 }, { x: 345, y: 35 },
                { x: 75, y: 65 }, { x: 135, y: 65 }, { x: 195, y: 65 }, { x: 255, y: 65 }, { x: 315, y: 65 },
                { x: 45, y: 85 }, { x: 105, y: 85 }, { x: 165, y: 85 }, { x: 225, y: 85 }, { x: 285, y: 85 }, { x: 345, y: 85 }
              ].map((ion, i) => (
                <g key={i}>
                  <circle cx={ion.x} cy={ion.y} r="8" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
                  <text x={ion.x} y={ion.y + 3} fill="#94A3B8" fontSize="8" textAnchor="middle" fontWeight="bold">+</text>
                </g>
              ))}

              {/* Zigzag electron trajectory with directional bias to the left (opposite to E) */}
              <polyline
                points="340,55 315,65 300,30 260,75 225,35 180,80 140,40 100,70 60,45 25,60"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.75"
              />

              {/* Drifting Electron dot */}
              <circle cx="100" cy="70" r="4" fill="#38BDF8">
                <animate
                  attributeName="cx"
                  from="340"
                  to="20"
                  dur={`${Math.max(1, 10 / Math.max(0.1, vdMmPerSec))}s`}
                  repeatCount="indefinite"
                />
              </circle>

              {/* Net drift vector banner */}
              <g transform="translate(190, 102)">
                <text x="0" y="0" fill="#38BDF8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  ← Electron Net Drift: v_d = {vdMmPerSec.toFixed(3)} mm/s
                </text>
              </g>
            </svg>
          </div>

          {/* Derived Fundamental Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Drift Velocity (<InlineMath math="v_d" />)
              </span>
              <span className="text-sm font-bold font-mono text-cyan-400 block">
                {vdMmPerSec.toFixed(3)} mm/s
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                ({vd.toExponential(2)} m/s)
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Total Current (<InlineMath math="I" />)
              </span>
              <span className="text-sm font-bold font-mono text-amber-400 block">
                {current.toFixed(2)} A
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                <InlineMath math="I = n e A v_d" />
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Conductivity (<InlineMath math="\sigma" />)
              </span>
              <span className="text-sm font-bold font-mono text-emerald-400 block">
                {(conductivity / 1e7).toFixed(2)} × 10⁷ S/m
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                <InlineMath math="\sigma = ne^2\tau/m" />
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Resistivity (<InlineMath math="\rho" />)
              </span>
              <span className="text-sm font-bold font-mono text-rose-400 block">
                {(resistivity * 1e8).toFixed(2)} × 10⁻⁸ Ω·m
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                <InlineMath math="\rho = m/(ne^2\tau)" />
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Current Density (<InlineMath math="J" />)
              </span>
              <span className="text-sm font-bold font-mono text-purple-400 block">
                {(currentDensity / 1e6).toFixed(2)} MA/m²
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                <InlineMath math="J = I/A = \sigma E" />
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-0.5">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">
                Electron Mobility (<InlineMath math="\mu" />)
              </span>
              <span className="text-sm font-bold font-mono text-indigo-400 block">
                {(mobility * 1e3).toFixed(2)} × 10⁻³
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                m²/(V·s)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
