import React, { useState } from 'react';
import { RefreshCw, Activity, CheckCircle2, TrendingUp } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function DiscriminantParabolaExplorer() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  const safeA = a === 0 ? 1 : a;

  // Discriminant
  const D = b * b - 4 * safeA * c;

  // Vertex
  const vx = -b / (2 * safeA);
  const vy = -D / (4 * safeA);

  // SVG Canvas scale
  const size = 260;
  const center = size / 2;
  const scale = 14; // pixels per unit

  const toPxX = (x: number) => center + x * scale;
  const toPxY = (y: number) => center - y * scale;

  // Generate parabola path points: x from -8 to 8
  const points: string[] = [];
  for (let x = -7; x <= 7; x += 0.25) {
    const y = safeA * x * x + b * x + c;
    const px = toPxX(x);
    const py = toPxY(y);
    if (py >= -20 && py <= size + 20) {
      points.push(`${px},${py}`);
    }
  }
  const pathD = points.length > 0 ? `M ${points.join(' L ')}` : '';

  // Intercepts
  let x1: number | null = null;
  let x2: number | null = null;
  if (D > 0) {
    x1 = (-b + Math.sqrt(D)) / (2 * safeA);
    x2 = (-b - Math.sqrt(D)) / (2 * safeA);
  } else if (D === 0) {
    x1 = -b / (2 * safeA);
    x2 = x1;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 09
            </span>
            <span className="text-xs font-mono text-white/50">Parabola &amp; Discriminant</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Discriminant D = b² - 4ac &amp; Real Parabola Geometry
          </h3>
        </div>
        <button
          onClick={() => {
            setA(1);
            setB(-2);
            setC(-3);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-white/40">Presets:</span>
        <button
          onClick={() => { setA(1); setB(-2); setC(-3); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          D &gt; 0 (x² - 2x - 3)
        </button>
        <button
          onClick={() => { setA(1); setB(-4); setC(4); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          D = 0 (x² - 4x + 4)
        </button>
        <button
          onClick={() => { setA(1); setB(-2); setC(3); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          D &lt; 0 (x² - 2x + 3)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Parabola Plot */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[260px] h-[260px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

              <text x={size - 18} y={center - 5} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">x</text>
              <text x={center + 5} y={15} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">y</text>

              {/* Axis of Symmetry (dashed) */}
              <line
                x1={toPxX(vx)}
                y1={10}
                x2={toPxX(vx)}
                y2={size - 10}
                stroke="rgba(245,158,11,0.25)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Parabola curve */}
              <path d={pathD} fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

              {/* Vertex Point */}
              <circle cx={toPxX(vx)} cy={toPxY(vy)} r="5" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.5" />
              <text x={toPxX(vx) + 6} y={toPxY(vy) - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
                V({vx.toFixed(1)}, {vy.toFixed(1)})
              </text>

              {/* Real Root Points (if D >= 0) */}
              {x1 !== null && (
                <circle cx={toPxX(x1)} cy={center} r="4.5" fill="#10B981" stroke="#ffffff" strokeWidth="1" />
              )}
              {x2 !== null && D > 0 && (
                <circle cx={toPxX(x2)} cy={center} r="4.5" fill="#10B981" stroke="#ffffff" strokeWidth="1" />
              )}

              {/* Origin */}
              <circle cx={center} cy={center} r="2.5" fill="#ffffff" />
            </svg>
          </div>

          <div className="mt-2 text-center text-xs font-mono">
            <span className={`font-bold block ${D > 0 ? 'text-emerald-400' : D === 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
              {D > 0 ? '2 Real X-Intercepts (D > 0)' : D === 0 ? '1 Tangency Point on X-Axis (D = 0)' : 'No Real Intercepts (D < 0, Complex Roots)'}
            </span>
          </div>
        </div>

        {/* Right Column: Controls & Calculations */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold">Coefficient a = {safeA}</span>
              <span className="text-white/60">{safeA > 0 ? 'Opens Upwards' : 'Opens Downwards'}</span>
            </div>
            <input
              type="range"
              min="-3"
              max="3"
              step="1"
              value={safeA}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setA(val === 0 ? 1 : val);
              }}
              className="w-full accent-amber-500"
            />

            <div className="flex justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold">Coefficient b = {b}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              step="1"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />

            <div className="flex justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold">Constant c = {c}</span>
            </div>
            <input
              type="range"
              min="-8"
              max="8"
              step="1"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>

          {/* Mathematical Status Card */}
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-white/50">Discriminant D:</span>
              <span className="text-amber-300 font-bold">({b})² - 4({safeA})({c}) = {D}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Vertex Coordinates:</span>
              <span className="text-cyan-300">({vx.toFixed(2)}, {vy.toFixed(2)})</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Axis of Symmetry:</span>
              <span className="text-white font-bold">x = {vx.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
