import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Zap, Sparkles, Scale, Info, Sliders } from 'lucide-react';

interface Metal {
  name: string;
  phi: number; // in eV
  color: string;
}

const METALS: Metal[] = [
  { name: 'Cesium (Cs)', phi: 2.14, color: '#f59e0b' },
  { name: 'Potassium (K)', phi: 2.30, color: '#ec4899' },
  { name: 'Sodium (Na)', phi: 2.75, color: '#10b981' },
  { name: 'Zinc (Zn)', phi: 4.31, color: '#6366f1' },
  { name: 'Platinum (Pt)', phi: 5.65, color: '#06b6d4' },
];

const HC_EV_NM = 1239.84; // eV * nm
const M_E_KG = 9.1093837e-31;
const E_CHARGE = 1.60217663e-19;

export const EinsteinEquationLab: React.FC = () => {
  const [selectedMetalIdx, setSelectedMetalIdx] = useState<number>(0);
  const [wavelength, setWavelength] = useState<number>(380); // nm
  const [showSlopeTool, setShowSlopeTool] = useState<boolean>(true);

  const metal = METALS[selectedMetalIdx];

  // Calculations
  const photonEnergy = HC_EV_NM / wavelength; // eV
  const isEmission = photonEnergy >= metal.phi;
  const kMaxEv = isEmission ? photonEnergy - metal.phi : 0;
  const stoppingPotential = kMaxEv; // in Volts
  const kMaxJoules = kMaxEv * E_CHARGE;
  const vMax = isEmission ? Math.sqrt((2 * kMaxJoules) / M_E_KG) : 0;

  // Threshold values
  const lambda0 = HC_EV_NM / metal.phi; // nm
  const f0_hz = (metal.phi * E_CHARGE) / 6.62607e-34; // Hz
  const f_hz = (3.0e8 / (wavelength * 1e-9)); // Hz

  const resetAll = () => {
    setSelectedMetalIdx(0);
    setWavelength(380);
    setShowSlopeTool(true);
  };

  // SVG dimensions for Graph
  const width = 520;
  const height = 260;
  const padL = 60;
  const padR = 25;
  const padT = 25;
  const padB = 40;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  // Frequency range for plot: 4.0 to 14.0 x 10^14 Hz
  const minF = 4.0;
  const maxF = 14.0;
  const maxK = 4.0; // eV

  const currentF14 = f_hz / 1e14;
  const f0_14 = f0_hz / 1e14;

  const x_f0 = padL + ((f0_14 - minF) / (maxF - minF)) * plotW;
  const y_k0 = padT + plotH;

  const x_current = padL + ((currentF14 - minF) / (maxF - minF)) * plotW;
  const y_current = (padT + plotH) - (kMaxEv / maxK) * plotH;

  const x_max = padL + plotW;
  const k_at_max = Math.max(0, (maxF * 1e14 * 4.135667e-15) - metal.phi);
  const y_at_max = (padT + plotH) - (k_at_max / maxK) * plotH;

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-sky-400 uppercase">
              Simulation 25.05
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Interactive Energy Partition Lab
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            Einstein&apos;s Photoelectric Equation &amp; Energy Quanta Analyzer
          </h3>
          <p className="text-xs text-slate-400">
            Verify <InlineMath math="E = h\nu = \phi + K_{\max}" />, measure the Planck constant slope, and track energy partition
          </p>
        </div>

        <button
          onClick={resetAll}
          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Lab
        </button>
      </div>

      {/* Energy Balance Bar */}
      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-white flex items-center gap-1.5">
            <Scale className="h-4 w-4 text-sky-400" />
            Energy Partitioning Bar: <InlineMath math="hf = \phi + K_{\max}" />
          </span>
          <span className="font-mono text-sky-400">
            Total Incident Photon: {photonEnergy.toFixed(2)} eV
          </span>
        </div>

        {/* Visual Partition Bar */}
        <div className="mt-3 relative h-8 w-full rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex">
          {/* Work function cost portion */}
          <div
            style={{
              width: `${Math.min(100, (metal.phi / (photonEnergy || 1)) * 100)}%`,
            }}
            className="h-full bg-gradient-to-r from-amber-600/80 to-amber-500 flex items-center justify-center text-[11px] font-bold text-white transition-all duration-300"
          >
            <span>Barrier Cost: <InlineMath math="\phi =" /> {metal.phi.toFixed(2)} eV</span>
          </div>

          {/* Kinetic energy leftover portion */}
          {isEmission && (
            <div
              style={{
                width: `${Math.max(0, (kMaxEv / (photonEnergy || 1)) * 100)}%`,
              }}
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 flex items-center justify-center text-[11px] font-bold text-slate-950 transition-all duration-300"
            >
              <span>K_max: {kMaxEv.toFixed(2)} eV</span>
            </div>
          )}

          {!isEmission && (
            <div className="flex-1 bg-rose-950/60 flex items-center justify-center text-[11px] font-bold text-rose-300">
              Energy Deficit: Sub-threshold ({ (metal.phi - photonEnergy).toFixed(2) } eV needed)
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Interactive Graph + Control Deck */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Graph View (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
          <div className="relative w-full overflow-hidden">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none">
              {/* Grid pattern */}
              <defs>
                <pattern id="grid_lab5" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="2,2" />
                </pattern>
              </defs>
              <rect x={padL} y={padT} width={plotW} height={plotH} fill="url(#grid_lab5)" />

              {/* Axes */}
              <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#64748b" strokeWidth="1.5" />
              <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#64748b" strokeWidth="1.5" />

              {/* X ticks: frequency 4 to 14 x 10^14 Hz */}
              {[4, 6, 8, 10, 12, 14].map((fVal) => {
                const xPos = padL + ((fVal - minF) / (maxF - minF)) * plotW;
                return (
                  <g key={fVal}>
                    <line x1={xPos} y1={padT + plotH} x2={xPos} y2={padT + plotH + 5} stroke="#64748b" />
                    <text x={xPos} y={padT + plotH + 16} fill="#94a3b8" fontSize="9" textAnchor="middle">
                      {fVal}
                    </text>
                  </g>
                );
              })}

              {/* Y ticks: K_max 0 to 4 eV */}
              {[1, 2, 3, 4].map((kVal) => {
                const yPos = (padT + plotH) - (kVal / maxK) * plotH;
                return (
                  <g key={kVal}>
                    <line x1={padL - 5} y1={yPos} x2={padL} y2={yPos} stroke="#64748b" />
                    <text x={padL - 10} y={yPos + 3} fill="#94a3b8" fontSize="9" textAnchor="end">
                      {kVal}
                    </text>
                  </g>
                );
              })}

              {/* Axis Labels */}
              <text x={padL + plotW / 2} y={height - 6} fill="#cbd5e1" fontSize="11" textAnchor="middle" fontWeight="600">
                Frequency ν (× 10¹⁴ Hz) →
              </text>
              <text x={-height / 2 + 10} y={16} fill="#cbd5e1" fontSize="11" textAnchor="middle" fontWeight="600" transform="rotate(-90)">
                Maximum Kinetic Energy K_max (eV) →
              </text>

              {/* Threshold line to zero */}
              <line
                x1={padL}
                y1={padT + plotH}
                x2={Math.min(padL + plotW, Math.max(padL, x_f0))}
                y2={padT + plotH}
                stroke="#ef4444"
                strokeWidth="2.5"
              />

              {/* Linear relation above threshold */}
              {x_f0 <= padL + plotW && (
                <>
                  <line
                    x1={Math.max(padL, x_f0)}
                    y1={padT + plotH}
                    x2={padL + plotW}
                    y2={y_at_max}
                    stroke={metal.color}
                    strokeWidth="2.5"
                  />
                  {/* Threshold point */}
                  <circle cx={x_f0} cy={padT + plotH} r="4.5" fill="#ef4444" />
                  <text x={x_f0} y={padT + plotH - 8} fill="#ef4444" fontSize="9" textAnchor="middle" fontWeight="bold">
                    ν₀
                  </text>
                </>
              )}

              {/* Current operating point marker */}
              {currentF14 >= minF && currentF14 <= maxF && (
                <g>
                  {/* Vertical dashed guide */}
                  <line
                    x1={x_current}
                    y1={padT + plotH}
                    x2={x_current}
                    y2={Math.max(padT, y_current)}
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                    strokeDasharray="3,3"
                  />
                  <circle
                    cx={x_current}
                    cy={Math.max(padT, y_current)}
                    r="5.5"
                    fill={isEmission ? '#10b981' : '#ef4444'}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                </g>
              )}

              {/* Slope Information Callout */}
              {showSlopeTool && (
                <g>
                  <rect x={padL + 15} y={padT + 12} width="165" height="38" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                  <text x={padL + 25} y={padT + 26} fill="#38bdf8" fontSize="9.5" fontWeight="bold">
                    Slope = ΔK_max / Δν = h
                  </text>
                  <text x={padL + 25} y={padT + 40} fill="#94a3b8" fontSize="8.5">
                    h = 4.14 × 10⁻¹⁵ eV·s (Universal)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
            <span>
              Target: <strong className="text-white">{metal.name}</strong> • Threshold: <span className="font-mono text-amber-400">{lambda0.toFixed(1)} nm</span> (<span className="font-mono text-amber-400">{f0_14.toFixed(2)} × 10¹⁴ Hz</span>)
            </span>
            <button
              onClick={() => setShowSlopeTool(!showSlopeTool)}
              className="text-[10px] text-sky-400 hover:underline"
            >
              {showSlopeTool ? 'Hide Slope' : 'Show Slope'}
            </button>
          </div>
        </div>

        {/* Controls & Telemetry Deck (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="space-y-4">
            {/* Target Photocathode Selector */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Select Photocathode Element
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {METALS.map((m, idx) => (
                  <button
                    key={m.name}
                    onClick={() => setSelectedMetalIdx(idx)}
                    className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-all ${
                      selectedMetalIdx === idx
                        ? 'border border-sky-400 bg-sky-500/20 text-white shadow-sm'
                        : 'border border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{m.name}</span>
                      <span className="font-mono text-[10px] text-amber-400">{m.phi.toFixed(2)} eV</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Wavelength Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Incident Wavelength (λ)</span>
                <span className="font-mono font-bold text-sky-400">{wavelength} nm</span>
              </div>
              <input
                type="range"
                min="180"
                max="650"
                step="5"
                value={wavelength}
                onChange={(e) => setWavelength(parseInt(e.target.value, 10))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>180 nm (Far UV)</span>
                <span>400 nm (Violet)</span>
                <span>650 nm (Red)</span>
              </div>
            </div>
          </div>

          {/* Precision Telemetry Readout */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Quantum State Telemetry
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">Photon Energy E:</span>{' '}
                <span className="font-mono font-bold text-sky-400">{photonEnergy.toFixed(2)} eV</span>
              </div>
              <div>
                <span className="text-slate-400">Work Function φ:</span>{' '}
                <span className="font-mono font-bold text-amber-400">{metal.phi.toFixed(2)} eV</span>
              </div>
              <div>
                <span className="text-slate-400">K_max (eV):</span>{' '}
                <span className={`font-mono font-bold ${isEmission ? 'text-emerald-400' : 'text-red-400'}`}>
                  {isEmission ? `${kMaxEv.toFixed(2)} eV` : '0.00 eV'}
                </span>
              </div>
              <div>
                <span className="text-slate-400">Stopping Potential V_s:</span>{' '}
                <span className={`font-mono font-bold ${isEmission ? 'text-emerald-400' : 'text-slate-500'}`}>
                  {isEmission ? `${stoppingPotential.toFixed(2)} V` : '0.00 V'}
                </span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-900">
                <span className="text-slate-400">Maximum Emission Velocity:</span>{' '}
                <span className="font-mono font-bold text-indigo-400">
                  {isEmission ? `${(vMax / 1e5).toFixed(2)} × 10⁵ m/s` : 'Zero (No emission)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default EinsteinEquationLab;
