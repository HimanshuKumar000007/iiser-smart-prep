import { useState } from 'react';
import { Compass, Sparkles, RotateCcw } from 'lucide-react';

export function VectorProductLabWidget() {
  const [magA, setMagA] = useState(5);
  const [angleA, setAngleA] = useState(15); // degrees
  const [magB, setMagB] = useState(4);
  const [angleB, setAngleB] = useState(75); // degrees

  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;

  // Components
  const ax = magA * Math.cos(radA);
  const ay = magA * Math.sin(radA);
  const bx = magB * Math.cos(radB);
  const by = magB * Math.sin(radB);

  // Cross product in 2D (along z axis): A_x B_y - A_y B_x
  const cz = ax * by - ay * bx;
  const angleBetween = Math.abs(angleB - angleA);
  const areaParallelogram = Math.abs(cz);

  // SVG coordinates: origin at (150, 150), scale factor 18 px/unit
  const scale = 18;
  const ox = 180;
  const oy = 160;

  const pAx = ox + ax * scale;
  const pAy = oy - ay * scale; // inverted y in SVG
  const pBx = ox + bx * scale;
  const pBy = oy - by * scale;
  const pParallelogramX = ox + (ax + bx) * scale;
  const pParallelogramY = oy - (ay + by) * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Vector (Cross) Product & Parallelogram Area
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 self-start sm:self-auto">
          C = A × B = (AB sinθ) n
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Adjust vector magnitudes and angles to observe how the cross product magnitude matches the shaded area of the parallelogram formed by <span className="text-amber-400 font-bold">A</span> and <span className="text-cyan-400 font-bold">B</span>. Notice direction flips sign when B passes A!
      </p>

      {/* SVG Vector Canvas */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 500 240" preserveAspectRatio="xMidYMid meet">
          {/* Coordinate axes */}
          <line x1="40" y1={oy} x2="460" y2={oy} stroke="#334155" strokeWidth="1.5" />
          <line x1={ox} y1="20" x2={ox} y2="220" stroke="#334155" strokeWidth="1.5" />
          <text x="450" y={oy - 8} fill="#64748b" fontSize="10" fontFamily="monospace">+x</text>
          <text x={ox + 8} y="32" fill="#64748b" fontSize="10" fontFamily="monospace">+y</text>

          {/* Parallelogram shaded area */}
          <polygon
            points={`${ox},${oy} ${pAx},${pAy} ${pParallelogramX},${pParallelogramY} ${pBx},${pBy}`}
            fill="#f59e0b"
            fillOpacity="0.15"
            stroke="#f59e0b"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Vector A */}
          <line
            x1={ox}
            y1={oy}
            x2={pAx}
            y2={pAy}
            stroke="#f59e0b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx={pAx} cy={pAy} r="4" fill="#f59e0b" />
          <text x={pAx + 8} y={pAy + 4} fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
            A ({magA}u, {angleA}°)
          </text>

          {/* Vector B */}
          <line
            x1={ox}
            y1={oy}
            x2={pBx}
            y2={pBy}
            stroke="#06b6d4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx={pBx} cy={pBy} r="4" fill="#06b6d4" />
          <text x={pBx + 8} y={pBy - 4} fill="#67e8f9" fontSize="12" fontWeight="bold" fontFamily="monospace">
            B ({magB}u, {angleB}°)
          </text>

          {/* 3D Direction Pill Indicator */}
          <g transform="translate(360, 30)">
            <rect x="0" y="0" width="120" height="42" rx="8" fill="#1e1b4b" stroke={cz >= 0 ? '#34d399' : '#f43f5e'} strokeWidth="1.5" />
            <text x="60" y="18" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="monospace">
              Direction of A × B
            </text>
            <text
              x="60"
              y="32"
              textAnchor="middle"
              fill={cz >= 0 ? '#34d399' : '#f43f5e'}
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              {cz >= 0 ? '⊙ Out of Page (+k)' : '⊗ Into Page (-k)'}
            </text>
          </g>
        </svg>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Subtended Angle θ</div>
          <div className="text-base sm:text-lg font-bold font-mono text-white">{angleBetween.toFixed(1)}°</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">sin(θ)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {Math.sin((angleBetween * Math.PI) / 180).toFixed(3)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-cyan-300/80">|A × B| (Area)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {areaParallelogram.toFixed(2)} sq. u
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Triangle Area</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {(areaParallelogram / 2).toFixed(2)} sq. u
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-amber-300 font-bold">Vector A: |A| = {magA}</span>
            <span className="text-amber-200">Angle = {angleA}°</span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="0.5"
            value={magA}
            onChange={(e) => setMagA(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={angleA}
            onChange={(e) => setAngleA(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-cyan-300 font-bold">Vector B: |B| = {magB}</span>
            <span className="text-cyan-200">Angle = {angleB}°</span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="0.5"
            value={magB}
            onChange={(e) => setMagB(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={angleB}
            onChange={(e) => setAngleB(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
