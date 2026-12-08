import { useState } from 'react';
import { Compass, RotateCcw, ArrowRight, Layers, Split } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function VectorResolutionStudio() {
  const [magnitude, setMagnitude] = useState(8);
  const [angleDeg, setAngleDeg] = useState(30);
  const [showNegative, setShowNegative] = useState(false);
  const [showComponentArrows, setShowComponentArrows] = useState(true);

  // Computed 2D components
  const rad = (angleDeg * Math.PI) / 180;
  const ax = magnitude * Math.cos(rad);
  const ay = magnitude * Math.sin(rad);

  // SVG center at (150, 150), scale 13
  const cx = 150;
  const cy = 150;
  const scale = 12;

  const tipX = cx + ax * scale;
  const tipY = cy - ay * scale;

  const negTipX = cx - ax * scale;
  const negTipY = cy + ay * scale;

  const resetAll = () => {
    setMagnitude(8);
    setAngleDeg(30);
    setShowNegative(false);
    setShowComponentArrows(true);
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
              Interactive Lab 05: Vector Resolution &amp; Negative Vector Studio
            </h4>
            <p className="text-xs text-white/50">
              Resolve vectors into orthogonal scalar/vector components and inspect additive inverse <InlineMath math="-\vec a" />.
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
        {/* Visualizer Canvas */}
        <div className="lg:col-span-7 bg-[#060916] rounded-xl border border-white/5 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <svg viewBox="0 0 300 300" className="w-full aspect-square max-h-[300px]">
            <defs>
              <marker id="arrowGoldM5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#fbbf24" />
              </marker>
              <marker id="arrowRoseM5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 z" fill="#f43f5e" />
              </marker>
              <marker id="arrowCyanM5" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                <path d="M 0 0.5 L 6 3.5 L 0 6.5 z" fill="#38bdf8" />
              </marker>
              <marker id="arrowEmeraldM5" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
                <path d="M 0 0.5 L 6 3.5 L 0 6.5 z" fill="#34d399" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1="150" x2="280" y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="150" y1="20" x2="150" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <text x="282" y="153" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x</text>
            <text x="146" y="16" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">y</text>

            {/* Projection Dotted Lines */}
            <line x1={tipX} y1={tipY} x2={tipX} y2={cy} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
            <line x1={tipX} y1={tipY} x2={cx} y2={tipY} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Component Vectors on Axes */}
            {showComponentArrows && (
              <g>
                {/* Horizontal component ax * i (Cyan) */}
                <line x1={cx} y1={cy} x2={tipX} y2={cy} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrowCyanM5)" />
                <text x={(cx + tipX) / 2} y={cy + (ay >= 0 ? 15 : -8)} fill="#38bdf8" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  a_x = {ax.toFixed(2)}
                </text>

                {/* Vertical component ay * j (Emerald) */}
                <line x1={cx} y1={cy} x2={cx} y2={tipY} stroke="#34d399" strokeWidth="2.5" markerEnd="url(#arrowEmeraldM5)" />
                <text x={cx + (ax >= 0 ? -24 : 12)} y={(cy + tipY) / 2} fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  a_y = {ay.toFixed(2)}
                </text>
              </g>
            )}

            {/* Primary Vector a (Gold) */}
            <line x1={cx} y1={cy} x2={tipX} y2={tipY} stroke="#fbbf24" strokeWidth="3" markerEnd="url(#arrowGoldM5)" />
            <circle cx={cx} cy={cy} r="3" fill="#fbbf24" />
            <text x={tipX + 6} y={tipY - 6} fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
              a ({magnitude})
            </text>

            {/* Negative Vector -a (Rose) */}
            {showNegative && (
              <g>
                <line x1={cx} y1={cy} x2={negTipX} y2={negTipY} stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="4 2" markerEnd="url(#arrowRoseM5)" />
                <text x={negTipX - 8} y={negTipY + 12} fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  -a
                </text>
              </g>
            )}

            {/* Angle Arc */}
            <path
              d={`M ${cx + 25} ${cy} A 25 25 0 0 ${ay >= 0 ? 0 : 1} ${cx + 25 * Math.cos(rad)} ${cy - 25 * Math.sin(rad)}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1.2"
            />
            <text x={cx + 32 * Math.cos(rad / 2)} y={cy - 32 * Math.sin(rad / 2)} fill="#fbbf24" fontSize="9" fontFamily="monospace">
              {angleDeg}°
            </text>
          </svg>

          {/* HUD Overlay */}
          <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white/80">
            <span>
              <InlineMath math={`\\vec a = ${ax.toFixed(2)}\\hat i + ${ay.toFixed(2)}\\hat j`} />
            </span>
          </div>
        </div>

        {/* Control Sliders */}
        <div className="lg:col-span-5 space-y-4 text-xs font-mono">
          {/* Magnitude Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Magnitude <InlineMath math="A = |\vec a|" />:</span>
              <span className="font-bold text-amber-400">{magnitude}</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              step="0.5"
              value={magnitude}
              onChange={(e) => setMagnitude(parseFloat(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          {/* Angle Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle θ with positive x-axis:</span>
              <span className="font-bold text-amber-400">{angleDeg}°</span>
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

          {/* Toggles */}
          <div className="flex gap-3 pt-1 text-[11px] text-white/70">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showNegative}
                onChange={(e) => setShowNegative(e.target.checked)}
                className="rounded accent-rose-500"
              />
              <span className="text-rose-300 font-bold">Show Negative Vector <InlineMath math="-\vec a" /></span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showComponentArrows}
                onChange={(e) => setShowComponentArrows(e.target.checked)}
                className="rounded accent-cyan-500"
              />
              <span>Axis Components</span>
            </label>
          </div>

          {/* Analytical Breakdown Card */}
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2 text-[11px]">
            <div className="flex justify-between">
              <span className="text-cyan-400 font-bold">Scalar x-component:</span>
              <span className="font-mono text-white">
                <InlineMath math={`a_x = A\\cos\\theta = ${magnitude}\\cos(${angleDeg}^\\circ) = ${ax.toFixed(2)}`} />
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-emerald-400 font-bold">Scalar y-component:</span>
              <span className="font-mono text-white">
                <InlineMath math={`a_y = A\\sin\\theta = ${magnitude}\\sin(${angleDeg}^\\circ) = ${ay.toFixed(2)}`} />
              </span>
            </div>
            {showNegative && (
              <div className="flex justify-between pt-1 border-t border-rose-500/20 text-rose-300">
                <span className="font-bold">Negative Vector <InlineMath math="-\vec a" />:</span>
                <span className="font-mono">
                  <InlineMath math={`(-${ax.toFixed(2)})\\hat i + (-${ay.toFixed(2)})\\hat j`} />
                </span>
              </div>
            )}
            <div className="flex justify-between pt-1 border-t border-white/5 text-amber-300 font-bold">
              <span>Reconstructed Magnitude:</span>
              <span><InlineMath math={`\\sqrt{(${ax.toFixed(2)})^2 + (${ay.toFixed(2)})^2} = ${magnitude.toFixed(1)}`} /></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
