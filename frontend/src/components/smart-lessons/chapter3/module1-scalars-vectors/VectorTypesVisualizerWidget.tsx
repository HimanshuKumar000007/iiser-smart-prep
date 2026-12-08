import { useState } from 'react';
import { Compass, Sparkles, Info, RefreshCw } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function VectorTypesVisualizerWidget() {
  const [selectedType, setSelectedType] = useState<'unit' | 'zero' | 'position' | 'collinear'>('unit');
  const [vectorLength, setVectorLength] = useState<number>(4);
  const [vectorAngle, setVectorAngle] = useState<number>(35);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  // Canvas coordinates (origin at center: 150, 120)
  const cx = 150;
  const cy = 120;
  const scale = 22;

  const rad = (vectorAngle * Math.PI) / 180;
  const vx = Math.cos(rad) * vectorLength * scale;
  const vy = -Math.sin(rad) * vectorLength * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-[#272B4B] shadow-xl space-y-4">
      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Compass className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Vector Types & Unit Vector Visualizer
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Visual Simulation
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: 'unit', label: 'Unit Vector (â)' },
          { id: 'zero', label: 'Zero Vector (0)' },
          { id: 'position', label: 'Position Vector (r)' },
          { id: 'collinear', label: 'Collinear Vectors' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedType(item.id as any)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
              selectedType === item.id
                ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* SVG Canvas & Readout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 300 240">
            {/* Grid lines */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
              <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arrow-unit" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
              <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
              </marker>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Axes */}
            <line x1="20" y1={cy} x2="280" y2={cy} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <line x1={cx} y1="20" x2={cx} y2="220" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <text x="275" y={cy - 6} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+x</text>
            <text x={cx + 6} y="30" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">+y</text>

            {/* Origin marker */}
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
            <text x={cx - 14} y={cy + 14} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">O</text>

            {/* Visualizer content based on mode */}
            {selectedType === 'unit' && (
              <>
                {/* Full Vector A */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + vx}
                  y2={cy + vy}
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow)"
                />
                <text x={cx + vx + 8} y={cy + vy} fill="#38bdf8" fontSize="11" fontWeight="bold">
                  A (|A| = {vectorLength})
                </text>

                {/* Overlaid Unit Vector (length = 1) */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + Math.cos(rad) * scale}
                  y2={cy - Math.sin(rad) * scale}
                  stroke="#fbbf24"
                  strokeWidth="3.5"
                  markerEnd="url(#arrow-unit)"
                />
                <text
                  x={cx + Math.cos(rad) * scale + 6}
                  y={cy - Math.sin(rad) * scale - 6}
                  fill="#fbbf24"
                  fontSize="11"
                  fontWeight="bold"
                >
                  â (magnitude = 1)
                </text>
              </>
            )}

            {selectedType === 'zero' && (
              <>
                <circle cx={cx} cy={cy} r="7" fill="#f43f5e" opacity="0.8" />
                <circle cx={cx} cy={cy} r="14" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x={cx + 12} y={cy - 12} fill="#f43f5e" fontSize="12" fontWeight="bold">
                  0 (Zero Vector: |0| = 0)
                </text>
                <text x={cx + 12} y={cy + 4} fill="rgba(255,255,255,0.6)" fontSize="10">
                  Direction is indeterminate
                </text>
              </>
            )}

            {selectedType === 'position' && (
              <>
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + vx}
                  y2={cy + vy}
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow)"
                />
                <circle cx={cx + vx} cy={cy + vy} r="4" fill="#a78bfa" />
                <text x={cx + vx + 8} y={cy + vy - 4} fill="#a78bfa" fontSize="11" fontWeight="bold">
                  P(x, y)
                </text>
                <text x={cx + vx / 2 - 14} y={cy + vy / 2 - 8} fill="#c4b5fd" fontSize="11" fontWeight="bold">
                  r = xî + yĵ
                </text>
                {/* Dotted component guides */}
                <line x1={cx + vx} y1={cy} x2={cx + vx} y2={cy + vy} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
                <line x1={cx} y1={cy + vy} x2={cx + vx} y2={cy + vy} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
              </>
            )}

            {selectedType === 'collinear' && (
              <>
                {/* Parallel Vector 1 */}
                <line
                  x1={cx - 60}
                  y1={cy - 30}
                  x2={cx + 50}
                  y2={cy - 30}
                  stroke="#38bdf8"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow)"
                />
                <text x={cx + 58} y={cy - 26} fill="#38bdf8" fontSize="10" fontWeight="bold">A</text>

                {/* Parallel Vector 2 (scaled) */}
                <line
                  x1={cx - 60}
                  y1={cy}
                  x2={cx + 100}
                  y2={cy}
                  stroke="#34d399"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow-green)"
                />
                <text x={cx + 108} y={cy + 4} fill="#34d399" fontSize="10" fontWeight="bold">B = 1.5 A</text>

                {/* Anti-parallel Vector 3 */}
                <line
                  x1={cx + 40}
                  y1={cy + 35}
                  x2={cx - 40}
                  y2={cy + 35}
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  markerEnd="url(#arrow)"
                />
                <text x={cx - 64} y={cy + 39} fill="#f43f5e" fontSize="10" fontWeight="bold">C = -A</text>
              </>
            )}
          </svg>
        </div>

        {/* Dynamic Controls & Theory Box */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          {selectedType === 'unit' && (
            <>
              <div className="space-y-1.5">
                <div className="flex justify-between text-white/70">
                  <span>Vector Magnitude (|A|):</span>
                  <span className="font-mono text-cyan-300 font-bold">{vectorLength} units</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="0.5"
                  value={vectorLength}
                  onChange={(e) => setVectorLength(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-white/70">
                  <span>Angle with +x (θ):</span>
                  <span className="font-mono text-amber-300 font-bold">{vectorAngle}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="5"
                  value={vectorAngle}
                  onChange={(e) => setVectorAngle(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div className="p-2.5 rounded-lg bg-indigo-950/30 border border-indigo-500/20 text-white/80 space-y-1">
                <span className="text-[10px] font-mono text-indigo-300 uppercase font-bold block">
                  Unit Vector Formula:
                </span>
                <div
                  className="text-center py-1 text-sm text-amber-200"
                  dangerouslySetInnerHTML={{ __html: renderMath('\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|} \\implies |\\hat{A}| = 1') }}
                />
                <p className="text-[11px] text-white/60">
                  Unit vector â points in the exact direction of A but has length strictly 1. It has no physical dimensions.
                </p>
              </div>
            </>
          )}

          {selectedType === 'zero' && (
            <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/20 text-white/80 space-y-2">
              <span className="text-[10px] font-mono text-rose-300 uppercase font-bold block">
                The Null / Zero Vector (0):
              </span>
              <p className="text-[11.5px] leading-relaxed">
                Magnitude is strictly zero: |0| = 0. Its direction is undefined or can be assigned any arbitrary direction.
              </p>
              <div
                className="text-center py-1 text-xs text-rose-200"
                dangerouslySetInnerHTML={{ __html: renderMath('\\vec{A} + (-\\vec{A}) = \\vec{0}, \\quad 0 \\cdot \\vec{A} = \\vec{0}') }}
              />
            </div>
          )}

          {selectedType === 'position' && (
            <div className="p-3 rounded-lg bg-purple-950/30 border border-purple-500/20 text-white/80 space-y-2">
              <span className="text-[10px] font-mono text-purple-300 uppercase font-bold block">
                Position Vector r:
              </span>
              <p className="text-[11.5px] leading-relaxed">
                Drawn from the origin O(0, 0) to point P(x, y). Defines both the distance from origin and the direction in space:
              </p>
              <div
                className="text-center py-1 text-xs text-purple-200"
                dangerouslySetInnerHTML={{ __html: renderMath('\\vec{r} = x\\hat{i} + y\\hat{j}, \\quad |\\vec{r}| = \\sqrt{x^2 + y^2}') }}
              />
            </div>
          )}

          {selectedType === 'collinear' && (
            <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-white/80 space-y-2">
              <span className="text-[10px] font-mono text-emerald-300 uppercase font-bold block">
                Collinear & Parallel Vectors:
              </span>
              <p className="text-[11.5px] leading-relaxed">
                Two vectors are collinear if they act along the same straight line or along parallel lines. Angle between them is either 0° (parallel) or 180° (anti-parallel).
              </p>
              <div
                className="text-center py-1 text-xs text-emerald-200"
                dangerouslySetInnerHTML={{ __html: renderMath('\\vec{B} = \\lambda \\vec{A} \\quad (\\lambda > 0: \\text{parallel}, \\; \\lambda < 0: \\text{anti-parallel})') }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
