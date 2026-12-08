import { useState } from 'react';
import { Compass, RotateCcw, Eye, ShieldCheck } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function DirectionCosinesStudio() {
  const [ax, setAx] = useState(2);
  const [ay, setAy] = useState(-3);
  const [az, setAz] = useState(6);
  const [cameraAngle, setCameraAngle] = useState(35); // rotation in degrees
  const [showAngles, setShowAngles] = useState(true);

  // Magnitude & Direction Cosines
  const mag = Math.sqrt(ax * ax + ay * ay + az * az);
  const isZero = mag === 0;

  const l = isZero ? 0 : ax / mag;
  const m = isZero ? 0 : ay / mag;
  const n = isZero ? 0 : az / mag;

  // Direction angles in degrees (0 to 180 deg)
  const alphaRad = isZero ? 0 : Math.acos(Math.max(-1, Math.min(1, l)));
  const betaRad = isZero ? 0 : Math.acos(Math.max(-1, Math.min(1, m)));
  const gammaRad = isZero ? 0 : Math.acos(Math.max(-1, Math.min(1, n)));

  const alphaDeg = (alphaRad * 180) / Math.PI;
  const betaDeg = (betaRad * 180) / Math.PI;
  const gammaDeg = (gammaRad * 180) / Math.PI;

  const identitySum = isZero ? 0 : l * l + m * m + n * n;

  // 3D Isometric projection with rotatable azimuth
  const project = (x: number, y: number, z: number) => {
    const rad = (cameraAngle * Math.PI) / 180;
    const cosR = Math.cos(rad);
    const sinR = Math.sin(rad);

    // Rotate about vertical y-axis
    const rx = x * cosR - z * sinR;
    const rz = x * sinR + z * cosR;

    // Project onto 2D screen: x right, y up, z depth
    const scale = 13;
    const px = 150 + (rx - rz * 0.4) * scale;
    const py = 155 - (y - rz * 0.3) * scale;
    return { px, py };
  };

  const origin = project(0, 0, 0);
  const tip = project(ax, ay, az);
  const axisX = project(8, 0, 0);
  const axisY = project(0, 8, 0);
  const axisZ = project(0, 0, 8);

  const resetAll = () => {
    setAx(2);
    setAy(-3);
    setAz(6);
    setCameraAngle(35);
    setShowAngles(true);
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
              Interactive Lab 03: 3D Direction Cosines &amp; Identity Studio
            </h4>
            <p className="text-xs text-white/50">
              Visualize direction angles α, β, γ in 3D space and verify the invariant <InlineMath math="l^2 + m^2 + n^2 = 1" />.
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
        {/* 3D Visualizer Canvas */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            <defs>
              <marker id="arrowAmberM3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowRedM3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0.5 L 5 3 L 0 5.5 z" fill="#ef4444" />
              </marker>
              <marker id="arrowGreenM3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0.5 L 5 3 L 0 5.5 z" fill="#10b981" />
              </marker>
              <marker id="arrowBlueM3" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M 0 0.5 L 5 3 L 0 5.5 z" fill="#3b82f6" />
              </marker>
            </defs>

            {/* Principal Axes */}
            {/* X-axis (Red) */}
            <line x1={origin.px} y1={origin.py} x2={axisX.px} y2={axisX.py} stroke="#ef4444" strokeWidth="1.5" markerEnd="url(#arrowRedM3)" />
            <text x={axisX.px + 4} y={axisX.py + 4} fill="#ef4444" fontSize="10" fontFamily="monospace" fontWeight="bold">+X</text>

            {/* Y-axis (Green) */}
            <line x1={origin.px} y1={origin.py} x2={axisY.px} y2={axisY.py} stroke="#10b981" strokeWidth="1.5" markerEnd="url(#arrowGreenM3)" />
            <text x={axisY.px - 6} y={axisY.py - 6} fill="#10b981" fontSize="10" fontFamily="monospace" fontWeight="bold">+Y</text>

            {/* Z-axis (Blue) */}
            <line x1={origin.px} y1={origin.py} x2={axisZ.px} y2={axisZ.py} stroke="#3b82f6" strokeWidth="1.5" markerEnd="url(#arrowBlueM3)" />
            <text x={axisZ.px - 14} y={axisZ.py + 6} fill="#3b82f6" fontSize="10" fontFamily="monospace" fontWeight="bold">+Z</text>

            {/* Negative Axis Extenders */}
            <line x1={origin.px} y1={origin.py} x2={origin.px - (axisX.px - origin.px) * 0.5} y2={origin.py - (axisX.py - origin.py) * 0.5} stroke="rgba(239,68,68,0.2)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={origin.px} y1={origin.py} x2={origin.px - (axisY.px - origin.py) * 0.5} y2={origin.py - (axisY.py - origin.py) * 0.5} stroke="rgba(16,185,129,0.2)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={origin.px} y1={origin.py} x2={origin.px - (axisZ.px - origin.px) * 0.5} y2={origin.py - (axisZ.py - origin.py) * 0.5} stroke="rgba(59,130,246,0.2)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Main Vector */}
            {!isZero && (
              <g>
                <line
                  x1={origin.px}
                  y1={origin.py}
                  x2={tip.px}
                  y2={tip.py}
                  stroke="#fbbf24"
                  strokeWidth="3"
                  markerEnd="url(#arrowAmberM3)"
                />
                <circle cx={origin.px} cy={origin.py} r="3" fill="#fbbf24" />
                <text x={tip.px + 6} y={tip.py - 4} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  v ({mag.toFixed(1)})
                </text>
              </g>
            )}

            {/* Angle Arcs Indicators */}
            {showAngles && !isZero && (
              <g strokeWidth="1.2" fill="none">
                {/* Arc to X axis (Red) */}
                <path
                  d={`M ${origin.px + (axisX.px - origin.px) * 0.25} ${origin.py + (axisX.py - origin.py) * 0.25} Q ${origin.px + 15} ${origin.py - 10} ${origin.px + (tip.px - origin.px) * 0.25} ${origin.py + (tip.py - origin.py) * 0.25}`}
                  stroke="#ef4444"
                />
                <text x={origin.px + (axisX.px - origin.px) * 0.28 + 4} y={origin.py - 4} fill="#fca5a5" fontSize="9" fontFamily="monospace">
                  α={alphaDeg.toFixed(0)}°
                </text>

                {/* Arc to Y axis (Green) */}
                <path
                  d={`M ${origin.px + (axisY.px - origin.px) * 0.25} ${origin.py + (axisY.py - origin.py) * 0.25} Q ${origin.px} ${origin.py - 25} ${origin.px + (tip.px - origin.px) * 0.25} ${origin.py + (tip.py - origin.py) * 0.25}`}
                  stroke="#10b981"
                />
                <text x={origin.px - 28} y={origin.py + (axisY.py - origin.py) * 0.2} fill="#86efac" fontSize="9" fontFamily="monospace">
                  β={betaDeg.toFixed(0)}°
                </text>

                {/* Arc to Z axis (Blue) */}
                <path
                  d={`M ${origin.px + (axisZ.px - origin.px) * 0.25} ${origin.py + (axisZ.py - origin.py) * 0.25} Q ${origin.px - 15} ${origin.py + 10} ${origin.px + (tip.px - origin.px) * 0.25} ${origin.py + (tip.py - origin.py) * 0.25}`}
                  stroke="#3b82f6"
                />
                <text x={origin.px - 10} y={origin.py + (axisZ.py - origin.py) * 0.28 + 10} fill="#93c5fd" fontSize="9" fontFamily="monospace">
                  γ={gammaDeg.toFixed(0)}°
                </text>
              </g>
            )}
          </svg>

          {/* Quick HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            {isZero ? (
              <span className="text-rose-400">Zero vector: direction cosines undefined</span>
            ) : (
              <span>
                <InlineMath math={`l^2 + m^2 + n^2 = ${l.toFixed(2)}^2 + ${m.toFixed(2)}^2 + ${n.toFixed(2)}^2 = ${identitySum.toFixed(3)}`} />
              </span>
            )}
          </div>
        </div>

        {/* Controls & Metrics */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Camera Rotation Slider */}
          <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
            <div className="flex justify-between text-white/70">
              <span className="flex items-center gap-1.5 text-amber-300">
                <Eye className="w-3.5 h-3.5" /> 3D Camera Azimuth:
              </span>
              <span className="font-bold text-white">{cameraAngle}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={cameraAngle}
              onChange={(e) => setCameraAngle(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>

          {/* Component Sliders */}
          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-rose-400">x-component (<InlineMath math="a_x" />):</span>
                <span className="font-bold text-white">{ax}</span>
              </div>
              <input
                type="range"
                min="-8"
                max="8"
                value={ax}
                onChange={(e) => setAx(parseInt(e.target.value, 10))}
                className="w-full accent-rose-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-emerald-400">y-component (<InlineMath math="a_y" />):</span>
                <span className="font-bold text-white">{ay}</span>
              </div>
              <input
                type="range"
                min="-8"
                max="8"
                value={ay}
                onChange={(e) => setAy(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span className="text-blue-400">z-component (<InlineMath math="a_z" />):</span>
                <span className="font-bold text-white">{az}</span>
              </div>
              <input
                type="range"
                min="-8"
                max="8"
                value={az}
                onChange={(e) => setAz(parseInt(e.target.value, 10))}
                className="w-full accent-blue-500"
              />
            </div>
          </div>

          {/* Preset Buttons for Classic IISER Triples */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[10px] text-white/40 block w-full">Quick IISER Presets:</span>
            <button
              onClick={() => { setAx(2); setAy(-3); setAz(6); }}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-[10px] cursor-pointer"
            >
              (2, -3, 6) → |v|=7
            </button>
            <button
              onClick={() => { setAx(1); setAy(2); setAz(2); }}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-[10px] cursor-pointer"
            >
              (1, 2, 2) → |v|=3
            </button>
            <button
              onClick={() => { setAx(3); setAy(4); setAz(12); }}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-[10px] cursor-pointer"
            >
              (3, 4, 12) → |v|=13
            </button>
          </div>

          {/* Mathematical Results Card */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-[11px]">
            <div className="grid grid-cols-3 gap-2 text-center pb-2 border-b border-white/5">
              <div className="p-1.5 rounded bg-rose-500/10 border border-rose-500/20">
                <span className="text-[10px] text-rose-300 block font-bold">l = cos α</span>
                <span className="text-white font-mono">{l.toFixed(3)}</span>
                <span className="text-[10px] text-white/40 block">{alphaDeg.toFixed(1)}°</span>
              </div>
              <div className="p-1.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                <span className="text-[10px] text-emerald-300 block font-bold">m = cos β</span>
                <span className="text-white font-mono">{m.toFixed(3)}</span>
                <span className="text-[10px] text-white/40 block">{betaDeg.toFixed(1)}°</span>
              </div>
              <div className="p-1.5 rounded bg-blue-500/10 border border-blue-500/20">
                <span className="text-[10px] text-blue-300 block font-bold">n = cos γ</span>
                <span className="text-white font-mono">{n.toFixed(3)}</span>
                <span className="text-[10px] text-white/40 block">{gammaDeg.toFixed(1)}°</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-amber-300 font-bold pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Identity Check:</span>
              </span>
              <span className="font-mono text-emerald-400">
                {isZero ? 'N/A' : `${identitySum.toFixed(4)} ≡ 1`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
