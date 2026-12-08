import { useState } from 'react';
import { Compass, RotateCcw, Move, ArrowRight, Layers } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function ScalarVectorExplorer() {
  const [magnitude, setMagnitude] = useState(6);
  const [angleDeg, setAngleDeg] = useState(45);
  const [initX, setInitX] = useState(0);
  const [initY, setInitY] = useState(0);
  const [is3D, setIs3D] = useState(false);
  const [initZ, setInitZ] = useState(0);
  const [zComponent, setZComponent] = useState(3);
  const [mode, setMode] = useState<'vector' | 'scalar'>('vector');

  // Computed coordinates
  const rad = (angleDeg * Math.PI) / 180;
  const dx = magnitude * Math.cos(rad);
  const dy = magnitude * Math.sin(rad);
  const termX = initX + dx;
  const termY = initY + dy;
  const termZ = is3D ? initZ + zComponent : 0;

  // 3D projection helper (isometric-like)
  const project = (x: number, y: number, z: number) => {
    // Screen origin at (150, 150)
    const scale = 14;
    const px = 150 + (x - (z * 0.5) * 0.707) * scale;
    const py = 150 - (y - (z * 0.5) * 0.707) * scale;
    return { px, py };
  };

  const startPt = project(initX, initY, initZ);
  const endPt = project(termX, termY, termZ);
  const originPt = project(0, 0, 0);
  const stdEndPt = project(dx, dy, is3D ? zComponent : 0);

  const resetAll = () => {
    setMagnitude(6);
    setAngleDeg(45);
    setInitX(0);
    setInitY(0);
    setInitZ(0);
    setZComponent(3);
    setMode('vector');
    setIs3D(false);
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
              Interactive Lab 01: Scalar vs Free Vector Explorer
            </h4>
            <p className="text-xs text-white/50">
              Translate the vector to see that position changes while vector value <InlineMath math="\vec v" /> remains invariant.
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

      {/* Controls & SVG Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visualizer Canvas */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            {/* Grid Lines */}
            <defs>
              <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
              <marker id="arrowAmber" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#38bdf8" />
              </marker>
            </defs>
            <rect width="300" height="300" fill="url(#gridPattern)" />

            {/* Coordinate Axes */}
            <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            <text x="285" y="154" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">x</text>
            <text x="146" y="15" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="monospace">y</text>

            {is3D && (
              <>
                <line x1="230" y1="70" x2="70" y2="230" stroke="rgba(168,85,247,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />
                <text x="65" y="240" fill="#c084fc" fontSize="10" fontFamily="monospace">z</text>
              </>
            )}

            {/* Standard Position Vector (at origin) if translated */}
            {(initX !== 0 || initY !== 0 || (is3D && initZ !== 0)) && (
              <g opacity="0.45">
                <line
                  x1={originPt.px}
                  y1={originPt.py}
                  x2={stdEndPt.px}
                  y2={stdEndPt.py}
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  markerEnd="url(#arrowCyan)"
                />
                <circle cx={originPt.px} cy={originPt.py} r="3" fill="#38bdf8" />
                <text x={stdEndPt.px + 5} y={stdEndPt.py - 5} fill="#38bdf8" fontSize="10" fontFamily="monospace">
                  Standard Pos
                </text>
              </g>
            )}

            {/* Active Vector Arrow */}
            {mode === 'vector' ? (
              <g>
                {/* Arrow Shaft */}
                <line
                  x1={startPt.px}
                  y1={startPt.py}
                  x2={endPt.px}
                  y2={endPt.py}
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowAmber)"
                />
                {/* Initial Point Dot */}
                <circle cx={startPt.px} cy={startPt.py} r="4" fill="#fbbf24" />
                <text x={startPt.px - 14} y={startPt.py - 6} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  A
                </text>
                {/* Terminal Point Label */}
                <text x={endPt.px + 6} y={endPt.py + 4} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  B
                </text>
              </g>
            ) : (
              /* Scalar Mode (Circle of Radius = Magnitude) */
              <g>
                <circle
                  cx={startPt.px}
                  cy={startPt.py}
                  r={magnitude * 14}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx={startPt.px} cy={startPt.py} r="4" fill="#34d399" />
                <text x={startPt.px + 10} y={startPt.py - 10} fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  Scalar Mag = {magnitude} (No fixed direction)
                </text>
              </g>
            )}
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {mode === 'vector' ? (
              <span>
                <InlineMath math={`\\vec v = (${dx.toFixed(1)},\\, ${dy.toFixed(1)}${is3D ? `,\\, ${zComponent.toFixed(1)}` : ''})`} />
              </span>
            ) : (
              <span className="text-emerald-400">Pure Scalar Quantity: S = {magnitude}</span>
            )}
          </div>
        </div>

        {/* Control Sliders */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Mode Switcher */}
          <div className="flex gap-2">
            <button
              onClick={() => setMode('vector')}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'vector'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Vector Mode
            </button>
            <button
              onClick={() => setMode('scalar')}
              className={`flex-1 py-1.5 rounded-lg border text-center transition-all cursor-pointer ${
                mode === 'scalar'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              Scalar Mode
            </button>
            <button
              onClick={() => setIs3D(!is3D)}
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
                is3D
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/5 hover:bg-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>3D</span>
            </button>
          </div>

          {/* Magnitude Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude <InlineMath math="|\vec v|" />:</span>
              <span className="text-amber-400 font-bold">{magnitude.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="0.5"
              value={magnitude}
              onChange={(e) => setMagnitude(parseFloat(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          {/* Direction Slider */}
          {mode === 'vector' && (
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Direction Angle θ:</span>
                <span className="text-amber-400 font-bold">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="5"
                value={angleDeg}
                onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>
          )}

          {/* Initial Point Translation (Free Vector) */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
            <span className="text-[11px] text-cyan-300 font-bold flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5" /> Translate Initial Point A:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-white/50 block">Initial X: {initX}</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={initX}
                  onChange={(e) => setInitX(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block">Initial Y: {initY}</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={initY}
                  onChange={(e) => setInitY(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-500"
                />
              </div>
            </div>
            {is3D && (
              <div>
                <label className="text-[10px] text-purple-300 block">Z Component: {zComponent}</label>
                <input
                  type="range"
                  min="-5"
                  max="5"
                  value={zComponent}
                  onChange={(e) => setZComponent(parseInt(e.target.value, 10))}
                  className="w-full accent-purple-500"
                />
              </div>
            )}
          </div>

          {/* Mathematical Reading */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-white/50">Initial Point A:</span>
              <span className="text-white">({initX}, {initY}{is3D ? `, ${initZ}` : ''})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Terminal Point B:</span>
              <span className="text-white">({termX.toFixed(1)}, {termY.toFixed(1)}{is3D ? `, ${termZ.toFixed(1)}` : ''})</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-white/5">
              <span className="text-amber-400">Free Vector <InlineMath math="\overrightarrow{AB}" />:</span>
              <span className="text-amber-300 font-bold">
                <InlineMath math={`(${dx.toFixed(1)},\\, ${dy.toFixed(1)}${is3D ? `,\\, ${zComponent.toFixed(1)}` : ''})`} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
