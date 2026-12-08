import { useState } from 'react';
import { Compass, RotateCcw, Box, Eye, Check } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function MagnitudeDirectionExplorer() {
  const [ax, setAx] = useState(3);
  const [ay, setAy] = useState(4);
  const [az, setAz] = useState(0);
  const [is3D, setIs3D] = useState(false);
  const [showUnitVector, setShowUnitVector] = useState(true);
  const [showBoxProjections, setShowBoxProjections] = useState(true);

  // Computed math
  const effectiveAz = is3D ? az : 0;
  const magSquared = ax * ax + ay * ay + effectiveAz * effectiveAz;
  const mag = Math.sqrt(magSquared);
  const angleRad = Math.atan2(ay, ax);
  const angleDeg = ((angleRad * 180) / Math.PI + 360) % 360;

  // Unit vector components
  const isZero = mag === 0;
  const ux = isZero ? 0 : ax / mag;
  const uy = isZero ? 0 : ay / mag;
  const uz = isZero ? 0 : effectiveAz / mag;

  // 3D projection engine
  const project = (x: number, y: number, z: number) => {
    const scale = 11;
    // Standard oblique projection
    const px = 150 + (x - z * 0.5 * 0.707) * scale;
    const py = 150 - (y - z * 0.5 * 0.707) * scale;
    return { px, py };
  };

  const origin = project(0, 0, 0);
  const tip = project(ax, ay, effectiveAz);
  const unitTip = project(ux * 2.5, uy * 2.5, uz * 2.5); // Scaled for visibility

  // Projection box vertices
  const pX = project(ax, 0, 0);
  const pY = project(0, ay, 0);
  const pZ = project(0, 0, effectiveAz);
  const pXY = project(ax, ay, 0);
  const pXZ = project(ax, 0, effectiveAz);
  const pYZ = project(0, ay, effectiveAz);

  const resetAll = () => {
    setAx(3);
    setAy(4);
    setAz(0);
    setIs3D(false);
    setShowUnitVector(true);
    setShowBoxProjections(true);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Interactive Lab 02: 2D &amp; 3D Vector Magnitude &amp; Normalization Studio
            </h4>
            <p className="text-xs text-white/50">
              Manipulate components to see the 3D spatial space-diagonal and unit vector normalization.
            </p>
          </div>
        </div>
        <button
          onClick={resetAll}
          className="self-start sm:self-center px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-xs font-mono flex items-center gap-1.5 border border-white/10 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            <defs>
              <marker id="arrowAmberM2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowCyanM2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#38bdf8" />
              </marker>
              <marker id="arrowEmeraldM2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#34d399" />
              </marker>
            </defs>

            {/* Coordinate Axes */}
            <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="282" y="153" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x</text>
            <text x="146" y="16" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">y</text>

            {is3D && (
              <>
                <line x1="225" y1="75" x2="75" y2="225" stroke="rgba(168,85,247,0.25)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="68" y="235" fill="#c084fc" fontSize="9" fontFamily="monospace">z</text>
              </>
            )}

            {/* 3D Rectangular Bounding Box Guides */}
            {showBoxProjections && !isZero && (
              <g stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeDasharray="2 2" fill="none">
                {/* 2D base lines */}
                <line x1={origin.px} y1={origin.py} x2={pX.px} y2={pX.py} stroke="#38bdf8" strokeWidth="1.2" />
                <line x1={pX.px} y1={pX.py} x2={pXY.px} y2={pXY.py} />
                <line x1={origin.px} y1={origin.py} x2={pY.px} y2={pY.py} stroke="#34d399" strokeWidth="1.2" />
                <line x1={pY.px} y1={pY.py} x2={pXY.px} y2={pXY.py} />
                {/* 3D space extensions */}
                {is3D && (
                  <>
                    <line x1={origin.px} y1={origin.py} x2={pZ.px} y2={pZ.py} stroke="#c084fc" strokeWidth="1.2" />
                    <line x1={pXY.px} y1={pXY.py} x2={tip.px} y2={tip.py} stroke="#f59e0b" strokeWidth="1" />
                    <line x1={pXZ.px} y1={pXZ.py} x2={tip.px} y2={tip.py} />
                    <line x1={pYZ.px} y1={pYZ.py} x2={tip.px} y2={tip.py} />
                    <line x1={pZ.px} y1={pZ.py} x2={pXZ.px} y2={pXZ.py} />
                    <line x1={pZ.px} y1={pZ.py} x2={pYZ.px} y2={pYZ.py} />
                    <line x1={pX.px} y1={pX.py} x2={pXZ.px} y2={pXZ.py} />
                    <line x1={pY.px} y1={pY.py} x2={pYZ.px} y2={pYZ.py} />
                  </>
                )}
              </g>
            )}

            {/* Main Vector Arrow (Space Diagonal) */}
            {!isZero && (
              <g>
                <line
                  x1={origin.px}
                  y1={origin.py}
                  x2={tip.px}
                  y2={tip.py}
                  stroke="#fbbf24"
                  strokeWidth="3"
                  markerEnd="url(#arrowAmberM2)"
                />
                <circle cx={origin.px} cy={origin.py} r="3" fill="#fbbf24" />
                <text x={tip.px + 6} y={tip.py + 4} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  v ({mag.toFixed(2)})
                </text>
              </g>
            )}

            {/* Unit Vector (Normalized) */}
            {showUnitVector && !isZero && (
              <g>
                <line
                  x1={origin.px}
                  y1={origin.py}
                  x2={unitTip.px}
                  y2={unitTip.py}
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowCyanM2)"
                />
                <text x={unitTip.px + 5} y={unitTip.py - 4} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  v̂ (len=1)
                </text>
              </g>
            )}

            {isZero && (
              <g>
                <circle cx={origin.px} cy={origin.py} r="5" fill="#f43f5e" />
                <text x={origin.px + 10} y={origin.py - 10} fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  Zero Vector (Mag = 0, Dir Undefined)
                </text>
              </g>
            )}
          </svg>

          {/* Quick HUD overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {isZero ? (
              <span className="text-rose-400">Zero Vector: |0| = 0</span>
            ) : (
              <span>
                <InlineMath math={`|\\vec v| = \\sqrt{${ax}^2 + ${ay}^2${is3D ? ` + ${az}^2` : ''}} = ${mag.toFixed(3)}`} />
              </span>
            )}
          </div>
        </div>

        {/* Sliders and Configuration */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Dimension Toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => { setIs3D(false); setAz(0); }}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                !is3D
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              2D Plane Vector
            </button>
            <button
              onClick={() => { setIs3D(true); if (az === 0) setAz(4); }}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                is3D
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              3D Space Vector
            </button>
          </div>

          {/* Sliders */}
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-cyan-400">x-component (<InlineMath math="a_x\hat i" />):</span>
                <span className="font-bold text-white">{ax}</span>
              </div>
              <input
                type="range"
                min="-6"
                max="6"
                value={ax}
                onChange={(e) => setAx(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-emerald-400">y-component (<InlineMath math="a_y\hat j" />):</span>
                <span className="font-bold text-white">{ay}</span>
              </div>
              <input
                type="range"
                min="-6"
                max="6"
                value={ay}
                onChange={(e) => setAy(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-500"
              />
            </div>

            {is3D && (
              <div className="space-y-1">
                <div className="flex justify-between text-white/70">
                  <span className="text-purple-400">z-component (<InlineMath math="a_z\hat k" />):</span>
                  <span className="font-bold text-white">{az}</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="6"
                  value={az}
                  onChange={(e) => setAz(parseInt(e.target.value, 10))}
                  className="w-full accent-purple-500"
                />
              </div>
            )}
          </div>

          {/* Toggles */}
          <div className="flex gap-4 pt-1 text-[11px] text-white/70">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showUnitVector}
                onChange={(e) => setShowUnitVector(e.target.checked)}
                className="rounded accent-cyan-500"
              />
              <span>Show Unit Vector <InlineMath math="\hat v" /></span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showBoxProjections}
                onChange={(e) => setShowBoxProjections(e.target.checked)}
                className="rounded accent-amber-500"
              />
              <span>Bounding Box</span>
            </label>
          </div>

          {/* Numerical Results Card */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[11px]">
            <div className="flex justify-between">
              <span className="text-white/50">Vector Formula:</span>
              <span className="text-white font-mono">
                <InlineMath math={`\\vec v = ${ax}\\hat i ${ay >= 0 ? '+' : ''}${ay}\\hat j${is3D ? ` ${az >= 0 ? '+' : ''}${az}\\hat k` : ''}`} />
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-400 font-bold">Length / Magnitude:</span>
              <span className="text-amber-300 font-bold font-mono">
                <InlineMath math={`|\\vec v| = \\sqrt{${magSquared}} \\approx ${mag.toFixed(3)}`} />
              </span>
            </div>
            {!is3D && (
              <div className="flex justify-between">
                <span className="text-white/50">2D Angle θ (atan2):</span>
                <span className="text-white font-mono">{angleDeg.toFixed(1)}°</span>
              </div>
            )}
            <div className="flex justify-between pt-1 border-t border-white/5">
              <span className="text-cyan-400 font-bold">Unit Vector <InlineMath math="\hat v" />:</span>
              <span className="text-cyan-300 font-mono">
                {isZero ? (
                  <span className="text-rose-400">Undefined for zero vector</span>
                ) : (
                  <InlineMath math={`(${ux.toFixed(2)}, ${uy.toFixed(2)}${is3D ? `, ${uz.toFixed(2)}` : ''})`} />
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
