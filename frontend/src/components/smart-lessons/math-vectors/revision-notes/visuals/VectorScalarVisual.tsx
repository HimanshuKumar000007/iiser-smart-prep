import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const VectorScalarVisual: React.FC = () => {
  const [transX, setTransX] = useState<number>(60);
  const [transY, setTransY] = useState<number>(50);
  const [tab, setTab] = useState<'free-vector' | 'comparison'>('free-vector');

  // Vector delta: fixed direction (dx = 110, dy = -55)
  const dx = 110;
  const dy = -55;
  const mag = Math.sqrt(dx * dx + dy * dy);
  const angleDeg = (Math.atan2(-dy, dx) * 180) / Math.PI;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Foundations of Vectors
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Directed Line Segments, Free Vector Translation &amp; Scalar vs Vector
          </h4>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            onClick={() => setTab('free-vector')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'free-vector'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Free Vector Invariance
          </button>
          <button
            onClick={() => setTab('comparison')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'comparison'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Scalar vs Vector Matrix
          </button>
        </div>
      </div>

      {tab === 'free-vector' ? (
        <div className="space-y-4">
          {/* Sliders for initial point translation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Initial Point X Position:</span>
                <span className="text-cyan-300 font-bold">{transX} px</span>
              </div>
              <input
                type="range"
                min="20"
                max="140"
                value={transX}
                onChange={(e) => setTransX(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Initial Point Y Position:</span>
                <span className="text-pink-300 font-bold">{transY} px</span>
              </div>
              <input
                type="range"
                min="60"
                max="140"
                value={transY}
                onChange={(e) => setTransY(parseInt(e.target.value, 10))}
                className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* SVG Canvas */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
              <svg viewBox="0 0 320 200" className="w-full h-44 select-none">
                <defs>
                  <marker
                    id="arrow-amber"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
                  </marker>
                  <marker
                    id="arrow-cyan"
                    viewBox="0 0 10 10"
                    refX="6"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
                  </marker>
                </defs>

                {/* Coordinate Grid Lines */}
                <line x1="20" y1="170" x2="300" y2="170" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
                <line x1="30" y1="20" x2="30" y2="180" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />

                {/* Reference Vector at Origin (30, 170) */}
                <line
                  x1="30"
                  y1="170"
                  x2={30 + dx}
                  y2={170 + dy}
                  stroke="#06B6D4"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow-cyan)"
                  strokeDasharray="4 4"
                />
                <circle cx="30" cy="170" r="3.5" fill="#06B6D4" />
                <text x="35" y="165" fill="#22D3EE" fontSize="9.5" fontFamily="monospace">
                  Origin (0,0)
                </text>
                <text x={30 + dx / 2} y={170 + dy / 2 - 8} fill="#22D3EE" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  v (Base)
                </text>

                {/* Translated Free Vector */}
                <line
                  x1={transX}
                  y1={transY}
                  x2={transX + dx}
                  y2={transY + dy}
                  stroke="#F59E0B"
                  strokeWidth="3"
                  markerEnd="url(#arrow-amber)"
                />
                <circle cx={transX} cy={transY} r="4" fill="#F59E0B" />
                <circle cx={transX + dx} cy={transY + dy} r="4" fill="#FBBF24" />

                <text x={transX - 10} y={transY + 14} fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  A (Initial)
                </text>
                <text x={transX + dx + 6} y={transY + dy - 4} fill="#FDE68A" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  B (Terminal)
                </text>
              </svg>

              <div className="w-full flex justify-between text-[10.5px] font-mono text-white/60 px-2 pt-1">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <span className="w-2.5 h-0.5 border-t border-cyan-400 border-dashed inline-block" /> Position vector at (0,0)
                </span>
                <span className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Translated free vector AB
                </span>
              </div>
            </div>

            {/* Diagnostic Box */}
            <div className="md:col-span-5 space-y-2.5 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <span className="text-amber-400 font-bold block text-xs">
                  Free Vector Translation Invariance:
                </span>
                <div className="space-y-1 text-white/80 text-[11px]">
                  <div>• Magnitude |AB|: <strong className="text-amber-300">{mag.toFixed(1)} units</strong></div>
                  <div>• Angle with +x axis: <strong className="text-cyan-300">{angleDeg.toFixed(1)}°</strong></div>
                  <div>• Displacement Δx: +{dx}, Δy: {dy}</div>
                </div>
                <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] leading-relaxed">
                  Translating the initial point A without altering length or orientation yields the <strong>exact same vector</strong>: <InlineMath math="\vec{AB} = \vec{v}" />.
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[10.5px] text-white/60 leading-relaxed font-sans">
                A directed line segment is an <em>instance</em> of a vector. A <strong>free vector</strong> represents an equivalence class of all parallel directed segments sharing the same length and direction.
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Comparison Table Tab */
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#090D22]">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-white/70 text-[11px]">
                <th className="p-3">Characteristic</th>
                <th className="p-3 text-cyan-400">Scalar Quantity</th>
                <th className="p-3 text-amber-400">Vector Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 text-[11.5px]">
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-3 font-bold text-white">Specification</td>
                <td className="p-3">Magnitude only (real number with unit)</td>
                <td className="p-3 font-bold text-amber-300">Magnitude AND direction</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-3 font-bold text-white">Algebra Law</td>
                <td className="p-3">Standard real number arithmetic</td>
                <td className="p-3 font-bold text-amber-300">Triangle / Parallelogram law of addition</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-3 font-bold text-white">Sign Significance</td>
                <td className="p-3">Scale position (+5°C vs -5°C temperature)</td>
                <td className="p-3 font-bold text-amber-300">Direction reversal (-a = opposite direction)</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-3 font-bold text-white">Kinematics Example</td>
                <td className="p-3">Distance, Speed (e.g., 60 km/h)</td>
                <td className="p-3 font-bold text-amber-300">Displacement, Velocity (60 km/h North)</td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-3 font-bold text-white">Dynamics Example</td>
                <td className="p-3">Mass (kg), Energy/Work (Joule)</td>
                <td className="p-3 font-bold text-amber-300">Force (Newton), Momentum (kg·m/s)</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
