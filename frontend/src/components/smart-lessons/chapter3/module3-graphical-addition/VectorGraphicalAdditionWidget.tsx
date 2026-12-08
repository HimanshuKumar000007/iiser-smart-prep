import { useState } from 'react';
import { Network, Sparkles, RefreshCw, Layers } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function VectorGraphicalAdditionWidget() {
  const [method, setMethod] = useState<'triangle' | 'parallelogram' | 'subtraction'>('triangle');
  const [theta, setTheta] = useState<number>(60); // Angle between A and B
  const [magA, setMagA] = useState<number>(4.0);
  const [magB, setMagB] = useState<number>(3.0);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const cx = 80;
  const cy = 150;
  const scale = 22;

  // Vector A lies along horizontal +x
  const ax = magA * scale;
  const ay = 0;

  // Vector B is at angle theta (in radians)
  const rad = (theta * Math.PI) / 180;
  const bx = magB * Math.cos(rad) * scale;
  const by = -magB * Math.sin(rad) * scale;

  // For subtraction A - B = A + (-B)
  const negBx = -bx;
  const negBy = -by;

  // Resultant R = A + B
  const rx = ax + bx;
  const ry = ay + by;
  const rMag = Math.sqrt(Math.pow(magA + magB * Math.cos(rad), 2) + Math.pow(magB * Math.sin(rad), 2)).toFixed(2);

  // Subtraction resultant S = A - B
  const sx = ax + negBx;
  const sy = ay + negBy;
  const sMag = Math.sqrt(Math.pow(magA - magB * Math.cos(rad), 2) + Math.pow(magB * Math.sin(rad), 2)).toFixed(2);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Layers className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Graphical Vector Geometry Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 w-fit">
          Geometric Canvas
        </span>
      </div>

      {/* Method Switcher */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => setMethod('triangle')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            method === 'triangle'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Triangle Law (Head-to-Tail)
        </button>
        <button
          onClick={() => setMethod('parallelogram')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            method === 'parallelogram'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Parallelogram Law
        </button>
        <button
          onClick={() => setMethod('subtraction')}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            method === 'subtraction'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Vector Subtraction (A - B)
        </button>
      </div>

      {/* SVG Canvas & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 320 240">
            <defs>
              <marker id="arr-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
              </marker>
              <marker id="arr-negb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
              <marker id="arr-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
              </marker>
              <marker id="arr-s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
            </defs>

            {/* Base origin */}
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
            <text x={cx - 14} y={cy + 14} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">O</text>

            {/* Vector A (always from origin horizontally) */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + ax}
              y2={cy}
              stroke="#38bdf8"
              strokeWidth="2.5"
              markerEnd="url(#arr-a)"
            />
            <text x={cx + ax / 2 - 8} y={cy + 18} fill="#38bdf8" fontSize="11" fontWeight="bold">
              A ({magA})
            </text>

            {/* Triangle Law: B starts at head of A */}
            {method === 'triangle' && (
              <>
                <line
                  x1={cx + ax}
                  y1={cy}
                  x2={cx + rx}
                  y2={cy + ry}
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  markerEnd="url(#arr-b)"
                />
                <text x={cx + ax + bx / 2 + 6} y={cy + by / 2} fill="#a78bfa" fontSize="11" fontWeight="bold">
                  B ({magB})
                </text>

                {/* Resultant R closing the triangle */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + rx}
                  y2={cy + ry}
                  stroke="#34d399"
                  strokeWidth="3"
                  markerEnd="url(#arr-r)"
                />
                <text x={cx + rx / 2 - 20} y={cy + ry / 2 - 8} fill="#34d399" fontSize="11" fontWeight="bold">
                  R = A + B ({rMag})
                </text>
              </>
            )}

            {/* Parallelogram Law: both A and B start at O */}
            {method === 'parallelogram' && (
              <>
                {/* Vector B from common tail O */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + bx}
                  y2={cy + by}
                  stroke="#a78bfa"
                  strokeWidth="2.5"
                  markerEnd="url(#arr-b)"
                />
                <text x={cx + bx / 2 - 14} y={cy + by / 2 - 6} fill="#a78bfa" fontSize="11" fontWeight="bold">
                  B ({magB})
                </text>

                {/* Dotted completing sides of parallelogram */}
                <line x1={cx + ax} y1={cy} x2={cx + rx} y2={cy + ry} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />
                <line x1={cx + bx} y1={cy + by} x2={cx + rx} y2={cy + ry} stroke="rgba(255,255,255,0.3)" strokeDasharray="3 3" />

                {/* Main Diagonal Resultant R */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + rx}
                  y2={cy + ry}
                  stroke="#34d399"
                  strokeWidth="3"
                  markerEnd="url(#arr-r)"
                />
                <text x={cx + rx / 2 - 20} y={cy + ry / 2 - 8} fill="#34d399" fontSize="11" fontWeight="bold">
                  R ({rMag})
                </text>
              </>
            )}

            {/* Subtraction: A + (-B) */}
            {method === 'subtraction' && (
              <>
                {/* Original B (faint) */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + bx}
                  y2={cy + by}
                  stroke="rgba(167, 139, 250, 0.3)"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
                <text x={cx + bx + 4} y={cy + by} fill="rgba(167, 139, 250, 0.4)" fontSize="10">
                  +B
                </text>

                {/* Reversed Vector -B from head of A */}
                <line
                  x1={cx + ax}
                  y1={cy}
                  x2={cx + sx}
                  y2={cy + sy}
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  markerEnd="url(#arr-negb)"
                />
                <text x={cx + ax + negBx / 2 + 6} y={cy + negBy / 2 + 6} fill="#f43f5e" fontSize="11" fontWeight="bold">
                  -B
                </text>

                {/* Subtraction Resultant S = A - B */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + sx}
                  y2={cy + sy}
                  stroke="#fbbf24"
                  strokeWidth="3"
                  markerEnd="url(#arr-s)"
                />
                <text x={cx + sx / 2 - 16} y={cy + sy / 2 + 16} fill="#fbbf24" fontSize="11" fontWeight="bold">
                  S = A - B ({sMag})
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Sliders & Geometry Explanation */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle Between Vectors (θ):</span>
              <span className="font-mono text-indigo-300 font-bold">{theta}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={theta}
              onChange={(e) => setTheta(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>|A|:</span>
                <span className="font-mono text-cyan-300 font-bold">{magA}</span>
              </div>
              <input
                type="range"
                min="2"
                max="5"
                step="0.5"
                value={magA}
                onChange={(e) => setMagA(parseFloat(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>|B|:</span>
                <span className="font-mono text-purple-300 font-bold">{magB}</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="4.5"
                step="0.5"
                value={magB}
                onChange={(e) => setMagB(parseFloat(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          {/* Metric Readout Box */}
          <div className="p-3 rounded-lg bg-indigo-950/20 border border-indigo-500/20 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
              <span className="text-indigo-300">
                {method === 'subtraction' ? 'Difference |A - B|:' : 'Resultant |A + B|:'}
              </span>
              <span className="text-emerald-400 font-bold text-sm">
                {method === 'subtraction' ? sMag : rMag} units
              </span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed font-heading">
              {method === 'triangle' && 'Head-to-Tail Rule: Tail of B is placed at Head of A. The closing vector from tail of A to head of B forms the resultant R.'}
              {method === 'parallelogram' && 'Tail-to-Tail Rule: Vectors A and B share a common origin. The diagonal starting from that common tail gives the resultant R.'}
              {method === 'subtraction' && 'Vector Subtraction is addition of the negative vector: A - B = A + (-B). Notice the vector -B is flipped by 180°.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
