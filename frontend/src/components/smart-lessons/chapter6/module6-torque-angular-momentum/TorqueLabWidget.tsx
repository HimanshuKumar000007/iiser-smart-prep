import { useState } from 'react';
import { Wrench, RotateCcw, Compass } from 'lucide-react';

export function TorqueLabWidget() {
  const [force, setForce] = useState(25); // N
  const [armLength, setArmLength] = useState(0.6); // m (0.2 to 1.0)
  const [angleDeg, setAngleDeg] = useState(60); // degrees (0 to 180)

  const angleRad = (angleDeg * Math.PI) / 180;
  const r_perp = armLength * Math.sin(angleRad); // lever arm in meters
  const torque = armLength * force * Math.sin(angleRad); // N*m
  const isCCW = angleDeg > 0 && angleDeg < 180;

  // SVG Canvas mapping: origin bolt at (140, 150)
  const ox = 140;
  const oy = 150;
  const scale = 220; // px per meter
  const wrenchPx = armLength * scale;
  const tipX = ox + wrenchPx;
  const tipY = oy;

  // Force vector end point: length proportional to force (e.g. 50 N -> 80 px)
  const fScale = 2.0;
  const fPx = force * fScale;
  const fx = fPx * Math.cos(angleRad);
  const fy = -fPx * Math.sin(angleRad); // up is negative in SVG
  const fEndX = tipX + fx;
  const fEndY = tipY + fy;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Torque & Lever Arm Explorer
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 self-start sm:self-auto">
          τ = r · F · sinθ = F · r_⊥
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Explore how wrench length <code className="text-cyan-300">r</code> and force angle <code className="text-amber-300">θ</code> govern the perpendicular moment arm <code className="text-emerald-300">r_⊥</code>. Maximum rotational effectiveness occurs at θ = 90°!
      </p>

      {/* SVG Wrench Simulation */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 540 240" preserveAspectRatio="xMidYMid meet">
          {/* Fixed Pivot Bolt (Origin O) */}
          <circle cx={ox} cy={oy} r="14" fill="#334155" stroke="#f59e0b" strokeWidth="2.5" />
          <polygon
            points={`${ox},${oy - 8} ${ox + 7},${oy - 4} ${ox + 7},${oy + 4} ${ox},${oy + 8} ${ox - 7},${oy + 4} ${ox - 7},${oy - 4}`}
            fill="#f59e0b"
          />
          <text x={ox} y={oy + 28} textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
            Pivot O (Axis)
          </text>

          {/* Wrench body */}
          <rect x={ox} y={oy - 7} width={wrenchPx} height="14" rx="3" fill="#475569" stroke="#94a3b8" strokeWidth="1" />
          <circle cx={tipX} cy={tipY} r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <text x={ox + wrenchPx / 2} y={oy - 12} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            r = {armLength.toFixed(2)} m
          </text>

          {/* Line of action of force */}
          <line
            x1={tipX - fx * 1.5}
            y1={tipY - fy * 1.5}
            x2={tipX + fx * 2}
            y2={tipY + fy * 2}
            stroke="#64748b"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Applied Force Vector (Amber Arrow) */}
          <line
            x1={tipX}
            y1={tipY}
            x2={fEndX}
            y2={fEndY}
            stroke="#f59e0b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx={fEndX} cy={fEndY} r="4" fill="#f59e0b" />
          <text x={fEndX + 10} y={fEndY + 4} fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace">
            F = {force} N (θ={angleDeg}°)
          </text>

          {/* Perpendicular Lever Arm (r_perp) from O to line of action */}
          {/* Angle theta arc at tip */}
          <path
            d={`M ${tipX + 25} ${tipY} A 25 25 0 0 0 ${tipX + 25 * Math.cos(angleRad)} ${tipY - 25 * Math.sin(angleRad)}`}
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
          />
          <text x={tipX + 32} y={tipY - 10} fill="#38bdf8" fontSize="10" fontFamily="monospace">
            θ
          </text>

          {/* Torque direction badge */}
          <g transform="translate(370, 20)">
            <rect x="0" y="0" width="150" height="65" rx="8" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
            <text x="75" y="18" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              Rotational Tendency
            </text>
            <text x="75" y="36" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {isCCW ? '↺ Counter-Clockwise' : '↻ Clockwise'}
            </text>
            <text x="75" y="52" textAnchor="middle" fill="#fcd34d" fontSize="10" fontFamily="monospace">
              τ_vector = {torque.toFixed(2)} N·m (+k)
            </text>
          </g>
        </svg>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Lever Arm Length (r)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">{armLength.toFixed(2)} m</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Perpendicular r_⊥</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {r_perp.toFixed(3)} m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Force Component F_⊥</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {(force * Math.sin(angleRad)).toFixed(1)} N
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-purple-300/80">Torque Magnitude (τ)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {torque.toFixed(2)} N·m
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Wrench Length:</span>
            <span className="text-cyan-300 font-bold">{armLength} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="1.0"
            step="0.05"
            value={armLength}
            onChange={(e) => setArmLength(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Applied Force:</span>
            <span className="text-amber-300 font-bold">{force} N</span>
          </div>
          <input
            type="range"
            min="5"
            max="50"
            step="1"
            value={force}
            onChange={(e) => setForce(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Angle of Pull θ:</span>
            <span className="text-emerald-300 font-bold">{angleDeg}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={angleDeg}
            onChange={(e) => setAngleDeg(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
