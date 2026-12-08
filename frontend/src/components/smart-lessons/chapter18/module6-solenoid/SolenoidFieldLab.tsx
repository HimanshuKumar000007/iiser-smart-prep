import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Cylinder, Layers, Sliders } from 'lucide-react';

interface CoreMaterial {
  name: string;
  mu_r: number;
  description: string;
}

const CORES: CoreMaterial[] = [
  { name: 'Air / Vacuum', mu_r: 1, description: 'Standard reference (μ_r = 1)' },
  { name: 'Silicon Steel', mu_r: 4000, description: 'Transformer core (μ_r = 4,000)' },
  { name: 'Soft Iron', mu_r: 1000, description: 'High permeability electromagnet (μ_r = 1,000)' }
];

export const SolenoidFieldLab: React.FC = () => {
  const [turnsN, setTurnsN] = useState<number>(400);
  const [lengthCm, setLengthCm] = useState<number>(40); // cm
  const [currentI, setCurrentI] = useState<number>(3); // Amperes
  const [selectedCoreIdx, setSelectedCoreIdx] = useState<number>(0);

  const mu0 = 4 * Math.PI * 1e-7;
  const core = CORES[selectedCoreIdx];
  const lengthM = lengthCm / 100;

  // Turn density n = N / L (turns per meter)
  const turnDensity_n = lengthM > 0 ? turnsN / lengthM : 0;

  // Internal uniform field B = mu_r * mu_0 * n * I
  const B_internal_Tesla = core.mu_r * mu0 * turnDensity_n * currentI;
  // Field at end B_end = 0.5 * B_internal
  const B_end_Tesla = 0.5 * B_internal_Tesla;

  const handleReset = () => {
    setTurnsN(400);
    setLengthCm(40);
    setCurrentI(3);
    setSelectedCoreIdx(0);
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <Cylinder className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 06</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Solenoid Uniform Magnetic Field Simulator
          </h3>
          <p className="text-xs text-slate-300">
            Configure coil turns, solenoid length, current, and core permeability to examine internal field density and end-boundary leakage.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-white/5">
          {/* Core Material Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Solenoid Core Material:
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {CORES.map((c, idx) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedCoreIdx(idx)}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold transition flex flex-col items-center cursor-pointer ${
                    selectedCoreIdx === idx
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className="font-mono text-[9px] opacity-60">μ_r={c.mu_r}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Turns Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Total Turns (<InlineMath math="N" />):</span>
              <span className="font-mono text-amber-300 font-bold">{turnsN} turns</span>
            </div>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={turnsN}
              onChange={(e) => setTurnsN(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Length Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Solenoid Length (<InlineMath math="L" />):</span>
              <span className="font-mono text-amber-300 font-bold">{lengthCm} cm</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={lengthCm}
              onChange={(e) => setLengthCm(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Current Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Electric Current (<InlineMath math="I" />):</span>
              <span className="font-mono text-amber-300 font-bold">{currentI.toFixed(1)} A</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="10"
              step="0.5"
              value={currentI}
              onChange={(e) => setCurrentI(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Visualizer & Field Diagram (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Solenoid Field Line Cross-Section</span>
              <span className="text-amber-400 font-bold">
                Ideal Uniform Interior Field
              </span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 340 210" className="w-full max-w-[360px] h-52">
              <defs>
                <marker id="solArrow" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                  <polygon points="0 0, 6 2.5, 0 5" fill="#38bdf8" />
                </marker>
              </defs>

              {/* Solenoid Core Body */}
              <rect
                x="50"
                y="65"
                width="240"
                height="80"
                fill={selectedCoreIdx === 0 ? "#0f172a" : "#1e293b"}
                stroke="#334155"
                strokeWidth="1.5"
                rx="4"
              />

              {/* Wire Loops (Top: dots out of page, Bottom: crosses into page) */}
              {[60, 85, 110, 135, 160, 185, 210, 235, 260, 280].map((x) => (
                <g key={x}>
                  {/* Top wire circle: current out (dot) */}
                  <circle cx={x} cy="65" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
                  <circle cx={x} cy="65" r="1.5" fill="#000000" />

                  {/* Bottom wire circle: current in (cross) */}
                  <circle cx={x} cy="145" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
                  <line x1={x - 2.5} y1="142.5" x2={x + 2.5} y2="147.5" stroke="#000000" strokeWidth="1.2" />
                  <line x1={x - 2.5} y1="147.5" x2={x + 2.5} y2="142.5" stroke="#000000" strokeWidth="1.2" />
                </g>
              ))}

              {/* Interior Uniform Magnetic Field Lines (Straight horizontal arrows) */}
              {[85, 105, 125].map((y) => (
                <line
                  key={y}
                  x1="55"
                  y1={y}
                  x2="280"
                  y2={y}
                  stroke="#38bdf8"
                  strokeWidth="2"
                  markerEnd="url(#solArrow)"
                />
              ))}

              {/* Exterior Fringing Field Lines (Curving out at ends) */}
              <path
                d="M 280 85 C 315 85, 315 35, 170 35 C 25 35, 25 85, 60 85"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.6"
              />
              <path
                d="M 280 125 C 315 125, 315 175, 170 175 C 25 175, 25 125, 60 125"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.6"
              />

              {/* Labels */}
              <text x="170" y="109" textAnchor="middle" fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                B = μ₀ n I (Uniform Inside)
              </text>
              <text x="30" y="105" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                End: ½B
              </text>
              <text x="310" y="105" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                End: ½B
              </text>
            </svg>

            {/* Turn Density Badge */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Turn Density (<InlineMath math="n = N/L" />): <strong className="text-amber-400 font-mono">{turnDensity_n.toFixed(0)} turns/m</strong>
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                Core: {core.name}
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Internal Field (B)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {B_internal_Tesla >= 1 ? `${B_internal_Tesla.toFixed(2)} T` : `${(B_internal_Tesla * 1e3).toFixed(2)} mT`}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">End Field (B_end)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {B_end_Tesla >= 1 ? `${B_end_Tesla.toFixed(2)} T` : `${(B_end_Tesla * 1e3).toFixed(2)} mT`}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">External Field</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                ≈ 0.00 T
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Relative Permeability</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-purple-400">
                {core.mu_r.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
