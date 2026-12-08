import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const VectorMagnitudeExplorer: React.FC = () => {
  const [ax, setAx] = useState<number>(3);
  const [ay, setAy] = useState<number>(4);
  const [az, setAz] = useState<number>(0);
  const [mode3D, setMode3D] = useState<boolean>(false);

  const effAz = mode3D ? az : 0;
  const magSquared = ax * ax + ay * ay + effAz * effAz;
  const mag = Math.sqrt(magSquared);
  const isZero = mag === 0;

  const ux = isZero ? 0 : ax / mag;
  const uy = isZero ? 0 : ay / mag;
  const uz = isZero ? 0 : effAz / mag;

  // 2D Canvas mapping: origin at (150, 150), scale 24 px per unit
  const ox = 150;
  const oy = 150;
  const scale = 22;

  // Projection for 2D/pseudo-3D
  // x goes right (+x), y goes up (-y in SVG), z goes down-left (-x*0.7, +y*0.7 in SVG)
  const px = ox + ax * scale - effAz * scale * 0.55;
  const py = oy - ay * scale + effAz * scale * 0.4;

  const upx = ox + ux * scale * 2.2 - (mode3D ? uz * scale * 2.2 * 0.55 : 0);
  const upy = oy - uy * scale * 2.2 + (mode3D ? uz * scale * 2.2 * 0.4 : 0);

  // 2D angle
  const angleDeg = (Math.atan2(ay, ax) * 180) / Math.PI;
  const positiveAngleDeg = angleDeg >= 0 ? angleDeg : angleDeg + 360;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
            Magnitude &amp; Unit Vector
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Euclidean Norm, Normalization &amp; Direction Angles
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/60 font-mono">Dimension:</span>
          <button
            onClick={() => setMode3D(!mode3D)}
            className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
              mode3D
                ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            {mode3D ? '3D Space (x, y, z)' : '2D Plane (x, y)'}
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className={`grid grid-cols-1 ${mode3D ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3 font-mono text-xs`}>
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Component a_x:</span>
            <span className="text-cyan-400 font-bold">{ax}</span>
          </div>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={ax}
            onChange={(e) => setAx(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Component a_y:</span>
            <span className="text-pink-400 font-bold">{ay}</span>
          </div>
          <input
            type="range"
            min="-5"
            max="5"
            step="1"
            value={ay}
            onChange={(e) => setAy(parseInt(e.target.value, 10))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        {mode3D && (
          <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
            <div className="flex justify-between text-white/80">
              <span>Component a_z:</span>
              <span className="text-emerald-400 font-bold">{az}</span>
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              step="1"
              value={az}
              onChange={(e) => setAz(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Canvas & Calculations */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Display */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 300 280" className="w-full h-56 select-none">
            <defs>
              <marker id="arr-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
            </defs>

            {/* Grid Lines */}
            {[-4, -2, 2, 4].map((gridVal) => (
              <g key={gridVal} opacity="0.15">
                <line x1={ox + gridVal * scale} y1="20" x2={ox + gridVal * scale} y2="260" stroke="#FFFFFF" strokeDasharray="2,2" />
                <line x1="20" y1={oy - gridVal * scale} x2="280" y2={oy - gridVal * scale} stroke="#FFFFFF" strokeDasharray="2,2" />
              </g>
            ))}

            {/* Axes */}
            <line x1="20" y1={oy} x2="280" y2={oy} stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.4" />
            <line x1={ox} y1="20" x2={ox} y2="260" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.4" />
            <text x="275" y={oy - 8} fill="#94A3B8" fontSize="10" fontFamily="monospace">+X</text>
            <text x={ox + 6} y="25" fill="#94A3B8" fontSize="10" fontFamily="monospace">+Y</text>

            {mode3D && (
              <>
                <line x1={ox + 70} y1={oy - 50} x2={ox - 90} y2={oy + 65} stroke="#34D399" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="4,3" />
                <text x={ox - 95} y={oy + 75} fill="#34D399" fontSize="10" fontFamily="monospace">+Z</text>
              </>
            )}

            {/* Unit Circle (2D) */}
            {!mode3D && (
              <circle cx={ox} cy={oy} r={scale * 2.2} fill="none" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3,3" strokeOpacity="0.4" />
            )}

            {/* Component projections */}
            {!isZero && (
              <>
                <line x1={ox} y1={oy} x2={ox + ax * scale} y2={oy} stroke="#06B6D4" strokeWidth="2" strokeDasharray="3,3" opacity="0.6" />
                <line x1={ox + ax * scale} y1={oy} x2={ox + ax * scale} y2={oy - ay * scale} stroke="#EC4899" strokeWidth="2" strokeDasharray="3,3" opacity="0.6" />
              </>
            )}

            {/* Main Vector a */}
            {!isZero ? (
              <line
                x1={ox}
                y1={oy}
                x2={px}
                y2={py}
                stroke="#06B6D4"
                strokeWidth="3.5"
                markerEnd="url(#arr-cyan)"
              />
            ) : (
              <circle cx={ox} cy={oy} r="4" fill="#06B6D4" />
            )}

            {/* Normalized Unit Vector a_hat */}
            {!isZero && (
              <line
                x1={ox}
                y1={oy}
                x2={upx}
                y2={upy}
                stroke="#F59E0B"
                strokeWidth="2.5"
                markerEnd="url(#arr-amber)"
              />
            )}

            {/* Labels */}
            {!isZero && (
              <>
                <text x={px + 8} y={py - 6} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  a&#8407;
                </text>
                <text x={upx + 5} y={upy + 12} fill="#F59E0B" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  a&#770; (unit)
                </text>
              </>
            )}

            <circle cx={ox} cy={oy} r="3" fill="#FFFFFF" />
            <text x={ox - 14} y={oy + 14} fill="#64748B" fontSize="9" fontFamily="monospace">O(0,0)</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2.5 h-0.5 bg-cyan-400 inline-block" /> Vector <InlineMath math="\vec{a}" />
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Unit Vector <InlineMath math="\hat{a}" /> (<InlineMath math="||\hat{a}|| = 1" />)
            </span>
          </div>
        </div>

        {/* Math & Analytical Breakdown */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              Vector Algebraic Expression
            </span>
            <div className="text-white font-mono bg-white/5 p-2 rounded border border-white/5 overflow-x-auto">
              {mode3D ? (
                <InlineMath math={`\\vec{a} = (${ax})\\hat{i} + (${ay})\\hat{j} + (${az})\\hat{k}`} />
              ) : (
                <InlineMath math={`\\vec{a} = (${ax})\\hat{i} + (${ay})\\hat{j}`} />
              )}
            </div>

            <div className="flex justify-between items-center pt-1 border-t border-white/5">
              <span className="text-white/70">Euclidean Norm <InlineMath math="||\vec{a}||" />:</span>
              <span className="font-mono font-bold text-cyan-400 text-sm">
                {isZero ? '0' : `√${magSquared} ≈ ${mag.toFixed(3)}`}
              </span>
            </div>

            <div className="pt-2 border-t border-white/5 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block">
                Normalized Unit Vector <InlineMath math="\hat{a} = \frac{\vec{a}}{||\vec{a}||}" />
              </span>
              <div className="text-amber-300 font-mono text-[11px] bg-amber-500/10 p-2 rounded border border-amber-500/20 overflow-x-auto">
                {isZero ? (
                  <span className="text-rose-400">Undefined for null vector (0/0)</span>
                ) : mode3D ? (
                  <InlineMath
                    math={`\\hat{a} = ${ux.toFixed(2)}\\hat{i} + ${uy.toFixed(2)}\\hat{j} + ${uz.toFixed(2)}\\hat{k}`}
                  />
                ) : (
                  <InlineMath math={`\\hat{a} = ${ux.toFixed(2)}\\hat{i} + ${uy.toFixed(2)}\\hat{j}`} />
                )}
              </div>
            </div>

            {!mode3D && !isZero && (
              <div className="flex justify-between items-center text-[11px] text-white/70 pt-1">
                <span>Angle with +X axis:</span>
                <span className="font-mono font-bold text-pink-400">{positiveAngleDeg.toFixed(1)}°</span>
              </div>
            )}
          </div>

          <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Key Insight:</span>
            Any non-zero vector <InlineMath math="\vec{a}" /> factors uniquely as magnitude times pure direction:{' '}
            <InlineMath math="\vec{a} = ||\vec{a}||\,\hat{a}" />. A unit vector retains 100% of the directional information while possessing zero scaling distortion.
          </div>
        </div>
      </div>
    </div>
  );
};
