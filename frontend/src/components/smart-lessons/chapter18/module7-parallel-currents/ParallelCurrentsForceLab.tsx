import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, MoveHorizontal, ArrowLeftRight, ShieldCheck } from 'lucide-react';

export const ParallelCurrentsForceLab: React.FC = () => {
  const [current1, setCurrent1] = useState<number>(10); // A
  const [current2, setCurrent2] = useState<number>(15); // A
  const [dir1, setDir1] = useState<'up' | 'down'>('up');
  const [dir2, setDir2] = useState<'up' | 'down'>('up');
  const [separationCm, setSeparationCm] = useState<number>(5); // cm

  const mu0 = 4 * Math.PI * 1e-7;
  const d_m = separationCm / 100;

  // Force per unit length F/L = (mu0 * I1 * I2) / (2 * pi * d)
  const forcePerMeter = (mu0 * current1 * current2) / (2 * Math.PI * d_m); // N/m

  // B-fields at other wire
  const B1_at_2 = (mu0 * current1) / (2 * Math.PI * d_m); // T
  const B2_at_1 = (mu0 * current2) / (2 * Math.PI * d_m); // T

  const isParallel = dir1 === dir2; // Same direction -> Attractive

  const handleReset = () => {
    setCurrent1(10);
    setCurrent2(15);
    setDir1('up');
    setDir2('up');
    setSeparationCm(5);
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <MoveHorizontal className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 07</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Parallel Current Force & Ampere Dynamics Simulator
          </h3>
          <p className="text-xs text-slate-300">
            Investigate magnetic interaction between parallel conductors. Observe mutual attraction vs repulsion and verify Newton's third law symmetry.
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
          {/* Wire 1 Controls */}
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-300">Conductor 1 Current (<InlineMath math="I_1" />):</span>
              <span className="font-mono text-amber-400 font-bold">{current1} A</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={current1}
              onChange={(e) => setCurrent1(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setDir1('up')}
                className={`py-1 rounded text-[11px] font-bold cursor-pointer ${
                  dir1 === 'up' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-800 text-slate-400'
                }`}
              >
                ↑ Upward
              </button>
              <button
                onClick={() => setDir1('down')}
                className={`py-1 rounded text-[11px] font-bold cursor-pointer ${
                  dir1 === 'down' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-slate-800 text-slate-400'
                }`}
              >
                ↓ Downward
              </button>
            </div>
          </div>

          {/* Wire 2 Controls */}
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-sky-300">Conductor 2 Current (<InlineMath math="I_2" />):</span>
              <span className="font-mono text-sky-400 font-bold">{current2} A</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={current2}
              onChange={(e) => setCurrent2(parseInt(e.target.value, 10))}
              className="w-full accent-sky-500 cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setDir2('up')}
                className={`py-1 rounded text-[11px] font-bold cursor-pointer ${
                  dir2 === 'up' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50' : 'bg-slate-800 text-slate-400'
                }`}
              >
                ↑ Upward
              </button>
              <button
                onClick={() => setDir2('down')}
                className={`py-1 rounded text-[11px] font-bold cursor-pointer ${
                  dir2 === 'down' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50' : 'bg-slate-800 text-slate-400'
                }`}
              >
                ↓ Downward
              </button>
            </div>
          </div>

          {/* Separation Distance */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Separation Distance (<InlineMath math="d" />):</span>
              <span className="font-mono text-amber-300 font-bold">{separationCm} cm</span>
            </div>
            <input
              type="range"
              min="2"
              max="15"
              step="0.5"
              value={separationCm}
              onChange={(e) => setSeparationCm(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Visualizer & Vector Graphic (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Parallel Wire Geometry & Force Vectors</span>
              <span className={`font-bold font-mono text-xs ${isParallel ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isParallel ? 'Nature: ATTRACTIVE (Parallel Currents)' : 'Nature: REPULSIVE (Antiparallel Currents)'}
              </span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 320 210" className="w-full max-w-[340px] h-52">
              {/* Wire 1 at x = 100 */}
              <line x1="100" y1="20" x2="100" y2="190" stroke="#f59e0b" strokeWidth="4" />
              {/* Arrow on Wire 1 */}
              <polygon
                points={dir1 === 'up' ? "100,60 95,72 105,72" : "100,150 95,138 105,138"}
                fill="#f59e0b"
              />
              <text x="70" y="35" fill="#f59e0b" fontSize="11" fontFamily="monospace" fontWeight="bold">
                I₁={current1}A
              </text>

              {/* Wire 2 at x = 220 */}
              <line x1="220" y1="20" x2="220" y2="190" stroke="#38bdf8" strokeWidth="4" />
              {/* Arrow on Wire 2 */}
              <polygon
                points={dir2 === 'up' ? "220,60 215,72 225,72" : "220,150 215,138 225,138"}
                fill="#38bdf8"
              />
              <text x="228" y="35" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                I₂={current2}A
              </text>

              {/* Separation Distance Marker */}
              <line x1="100" y1="180" x2="220" y2="180" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" />
              <line x1="100" y1="175" x2="100" y2="185" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="220" y1="175" x2="220" y2="185" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="160" y="193" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                d = {separationCm} cm
              </text>

              {/* Force Vectors F12 and F21 */}
              {isParallel ? (
                /* Attractive: arrows point toward each other */
                <g>
                  {/* F on Wire 1 toward right */}
                  <line x1="100" y1="105" x2="145" y2="105" stroke="#34d399" strokeWidth="3" />
                  <polygon points="145,105 137,101 137,109" fill="#34d399" />
                  <text x="108" y="98" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    F₁₂ →
                  </text>

                  {/* F on Wire 2 toward left */}
                  <line x1="220" y1="105" x2="175" y2="105" stroke="#34d399" strokeWidth="3" />
                  <polygon points="175,105 183,101 183,109" fill="#34d399" />
                  <text x="178" y="98" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    ← F₂₁
                  </text>
                </g>
              ) : (
                /* Repulsive: arrows point away from each other */
                <g>
                  {/* F on Wire 1 toward left */}
                  <line x1="100" y1="105" x2="55" y2="105" stroke="#f43f5e" strokeWidth="3" />
                  <polygon points="55,105 63,101 63,109" fill="#f43f5e" />
                  <text x="50" y="98" fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    ← F₁₂
                  </text>

                  {/* F on Wire 2 toward right */}
                  <line x1="220" y1="105" x2="265" y2="105" stroke="#f43f5e" strokeWidth="3" />
                  <polygon points="265,105 257,101 257,109" fill="#f43f5e" />
                  <text x="232" y="98" fill="#f43f5e" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    F₂₁ →
                  </text>
                </g>
              )}
            </svg>

            {/* Newton Third Law Note */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Action-Reaction Pair: <strong className="text-amber-400 font-mono">F₁₂ = −F₂₁ (Strictly Equal)</strong>
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                B₁ = {(B1_at_2 * 1e6).toFixed(1)} μT | B₂ = {(B2_at_1 * 1e6).toFixed(1)} μT
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Force Per Meter (F/L)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {(forcePerMeter * 1e6).toFixed(2)} μN/m
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Force per 100 m</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {(forcePerMeter * 100 * 1e3).toFixed(2)} mN
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center col-span-2 sm:col-span-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Mechanical Nature</span>
              <span className={`text-xs sm:text-sm font-mono font-bold ${isParallel ? 'text-emerald-400' : 'text-rose-400'}`}>
                {isParallel ? 'Mutual Attraction' : 'Mutual Repulsion'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
