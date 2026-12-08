import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, GitCommit, Sliders, Maximize2 } from 'lucide-react';

export const AmperesLawLab: React.FC = () => {
  const [totalCurrentI, setTotalCurrentI] = useState<number>(15); // Amperes
  const [wireRadiusCm, setWireRadiusCm] = useState<number>(6); // cm
  const [loopRadiusCm, setLoopRadiusCm] = useState<number>(8); // cm
  const [traversalDir, setTraversalDir] = useState<'ccw' | 'cw'>('ccw');

  const mu0 = 4 * Math.PI * 1e-7;
  const R_wire_m = wireRadiusCm / 100;
  const r_loop_m = loopRadiusCm / 100;

  // Current Density J = I / (pi * R^2)
  const wireArea = Math.PI * R_wire_m * R_wire_m;
  const currentDensityJ = totalCurrentI / wireArea; // A/m^2

  // Enclosed current
  const isInside = loopRadiusCm <= wireRadiusCm;
  const enclosedCurrent = isInside
    ? totalCurrentI * (loopRadiusCm * loopRadiusCm) / (wireRadiusCm * wireRadiusCm)
    : totalCurrentI;

  // Circulation = mu0 * I_enc * sign
  const dirSign = traversalDir === 'ccw' ? 1 : -1;
  const circulation = mu0 * enclosedCurrent * dirSign;

  // Magnetic Field B at r_loop
  const fieldB_Tesla = isInside
    ? (mu0 * totalCurrentI * r_loop_m) / (2 * Math.PI * R_wire_m * R_wire_m)
    : (mu0 * totalCurrentI) / (2 * Math.PI * r_loop_m);

  // Surface peak field at r = R_wire
  const peakField = (mu0 * totalCurrentI) / (2 * Math.PI * R_wire_m);

  const handleReset = () => {
    setTotalCurrentI(15);
    setWireRadiusCm(6);
    setLoopRadiusCm(8);
    setTraversalDir('ccw');
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <GitCommit className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 05</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Amperian Loop Circulation & Cylindrical Conductor Explorer
          </h3>
          <p className="text-xs text-slate-300">
            Probe Ampere’s circuital law inside and outside a solid cylindrical wire. Verify linear field rise inside and hyperbolic falloff outside.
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
          {/* Total Current Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Total Conductor Current (<InlineMath math="I" />):</span>
              <span className="font-mono text-amber-300 font-bold">{totalCurrentI} A</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={totalCurrentI}
              onChange={(e) => setTotalCurrentI(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Wire Radius Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Conductor Radius (<InlineMath math="R" />):</span>
              <span className="font-mono text-amber-300 font-bold">{wireRadiusCm} cm</span>
            </div>
            <input
              type="range"
              min="3"
              max="12"
              step="1"
              value={wireRadiusCm}
              onChange={(e) => setWireRadiusCm(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Amperian Loop Radius Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Amperian Loop Radius (<InlineMath math="r" />):</span>
              <span className="font-mono text-amber-300 font-bold">{loopRadiusCm} cm</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={loopRadiusCm}
              onChange={(e) => setLoopRadiusCm(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 font-mono">
              <span>Inside (r &lt; R)</span>
              <span>Surface (r = R)</span>
              <span>Outside (r &gt; R)</span>
            </div>
          </div>

          {/* Traversal Direction */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Amperian Loop Traversal Direction:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setTraversalDir('ccw')}
                className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                  traversalDir === 'ccw'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                }`}
              >
                <span>↺ Counter-Clockwise (+)</span>
              </button>
              <button
                onClick={() => setTraversalDir('cw')}
                className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                  traversalDir === 'cw'
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                }`}
              >
                <span>↻ Clockwise (−)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Visualizer & Conductor Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Conductor Cross-Section & Amperian Loop</span>
              <span className={`font-bold ${isInside ? 'text-cyan-400' : 'text-emerald-400'}`}>
                {isInside ? 'Region: Inside Conductor (r ≤ R)' : 'Region: Outside Conductor (r > R)'}
              </span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 320 220" className="w-full max-w-[340px] h-52">
              {/* Center Origin (160, 110) */}
              <defs>
                <pattern id="currentDots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="8" cy="8" r="1.5" fill="#f59e0b" />
                </pattern>
              </defs>

              {/* Wire Cross Section Circle */}
              {(() => {
                const wireVisualR = 30 + wireRadiusCm * 5;
                const loopVisualR = 30 + loopRadiusCm * 5;

                return (
                  <g>
                    {/* Shaded Conductor Body */}
                    <circle cx="160" cy="110" r={wireVisualR} fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                    <circle cx="160" cy="110" r={wireVisualR} fill="url(#currentDots)" />

                    {/* Wire Radius Dimension Line */}
                    <line x1="160" y1="110" x2={160 + wireVisualR * Math.cos(-Math.PI / 4)} y2={110 + wireVisualR * Math.sin(-Math.PI / 4)} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 2" />
                    <text x={160 + wireVisualR * 0.6} y={110 - wireVisualR * 0.6} fill="#f59e0b" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      R={wireRadiusCm}cm
                    </text>

                    {/* Concentric Amperian Loop (Dashed Cyan/Emerald) */}
                    <circle
                      cx="160"
                      cy="110"
                      r={loopVisualR}
                      fill="none"
                      stroke={isInside ? "#38bdf8" : "#34d399"}
                      strokeWidth="2.5"
                      strokeDasharray="5 3"
                    />

                    {/* Loop Traversal Direction Arrows */}
                    <path
                      d={
                        traversalDir === 'ccw'
                          ? `M ${160 + loopVisualR} 110 A ${loopVisualR} ${loopVisualR} 0 0 0 160 ${110 - loopVisualR}`
                          : `M 160 ${110 - loopVisualR} A ${loopVisualR} ${loopVisualR} 0 0 0 ${160 + loopVisualR} 110`
                      }
                      fill="none"
                      stroke={isInside ? "#38bdf8" : "#34d399"}
                      strokeWidth="2"
                    />
                    <polygon
                      points={
                        traversalDir === 'ccw'
                          ? `160,${110 - loopVisualR} 165,${110 - loopVisualR - 4} 165,${110 - loopVisualR + 4}`
                          : `160,${110 - loopVisualR} 155,${110 - loopVisualR - 4} 155,${110 - loopVisualR + 4}`
                      }
                      fill={isInside ? "#38bdf8" : "#34d399"}
                    />

                    {/* Center Point */}
                    <circle cx="160" cy="110" r="3" fill="#ffffff" />
                    <text x="145" y="105" fill="#ffffff" opacity="0.6" fontSize="8" fontFamily="monospace">O</text>

                    {/* Loop Radius Indicator */}
                    <line x1="160" y1="110" x2={160 + loopVisualR} y2="110" stroke={isInside ? "#38bdf8" : "#34d399"} strokeWidth="1.5" />
                    <text x={160 + loopVisualR / 2} y="122" fill={isInside ? "#38bdf8" : "#34d399"} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      r={loopRadiusCm}cm
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Loop Status Bar */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Enclosed Current (<InlineMath math="I_{\text{enc}}" />): <strong className="text-amber-400 font-mono">{enclosedCurrent.toFixed(2)} A ({((enclosedCurrent / totalCurrentI) * 100).toFixed(1)}%)</strong>
              </span>
              <span className="text-[11px] font-mono text-emerald-400 font-bold">
                ∮B·dℓ = {(Math.abs(circulation) * 1e6).toFixed(2)} μT·m
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Field at Loop (B)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {(fieldB_Tesla * 1e6).toFixed(2)} μT
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Surface Peak Field</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {(peakField * 1e6).toFixed(2)} μT
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Current Density (J)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                {(currentDensityJ / 1e3).toFixed(1)} kA/m²
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Field Law Regime</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-purple-400">
                {isInside ? 'B ∝ r (Linear)' : 'B ∝ 1/r (Decay)'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
