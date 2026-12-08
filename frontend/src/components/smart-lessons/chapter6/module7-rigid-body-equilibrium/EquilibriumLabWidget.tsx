import { useState } from 'react';
import { Scale, RotateCcw, CheckCircle2 } from 'lucide-react';

export function EquilibriumLabWidget() {
  const [m1, setM1] = useState(4); // kg on left
  const [d1, setD1] = useState(1.5); // meters from pivot
  const [m2, setM2] = useState(6); // kg on right
  const [d2, setD2] = useState(1.0); // meters from pivot
  const [beamMass, setBeamMass] = useState(2); // kg uniform beam of length 4m

  const g = 9.8;
  const torqueCCW = m1 * g * d1; // counter-clockwise
  const torqueCW = m2 * g * d2; // clockwise
  const netTorque = torqueCCW - torqueCW; // positive = tilts left
  const normalReaction = (m1 + m2 + beamMass) * g;

  const isBalanced = Math.abs(netTorque) < 0.1;
  // Tilt angle for visualization (clamped between -15 and +15 degrees)
  const tiltDeg = Math.max(-15, Math.min(15, (netTorque / 15) * 5));

  // SVG dimensions: fulcrum at (260, 160)
  const fx = 260;
  const fy = 160;
  const beamHalfLengthPx = 180;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Scale className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Beam Balance & Principle of Moments
          </h3>
        </div>
        <span
          className={`text-[11px] font-mono px-2 py-0.5 rounded-full border self-start sm:self-auto ${
            isBalanced
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
          }`}
        >
          {isBalanced ? '✓ Rotational Equilibrium' : '⚠️ Unbalanced (τ_net ≠ 0)'}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        For complete equilibrium, both conditions must hold: <code className="text-cyan-300">Σ F = 0</code> (Normal reaction balances weights) and <code className="text-amber-300">Σ τ = 0</code> (Clockwise torque = Counter-clockwise torque).
      </p>

      {/* SVG See-saw Canvas */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 520 240" preserveAspectRatio="xMidYMid meet">
          {/* Ground */}
          <line x1="60" y1="210" x2="460" y2="210" stroke="#334155" strokeWidth="2" />

          {/* Triangular Fulcrum Pivot */}
          <polygon
            points={`${fx},${fy} ${fx - 24},210 ${fx + 24},210`}
            fill="#1e293b"
            stroke="#f59e0b"
            strokeWidth="2"
          />
          <circle cx={fx} cy={fy} r="4" fill="#f59e0b" />
          <text x={fx} y="225" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Fulcrum (Pivot O)
          </text>

          {/* Rotating Beam Group */}
          <g transform={`rotate(${-tiltDeg}, ${fx}, ${fy})`}>
            {/* Beam plank */}
            <rect
              x={fx - beamHalfLengthPx}
              y={fy - 6}
              width={beamHalfLengthPx * 2}
              height="12"
              rx="3"
              fill="#475569"
              stroke="#cbd5e1"
              strokeWidth="1.5"
            />

            {/* Mass 1 (Left) */}
            {(() => {
              const m1Px = fx - (d1 / 2.0) * beamHalfLengthPx;
              return (
                <g>
                  <rect
                    x={m1Px - 16}
                    y={fy - 6 - (16 + m1 * 2)}
                    width="32"
                    height={16 + m1 * 2}
                    rx="4"
                    fill="#3b82f6"
                    stroke="#93c5fd"
                    strokeWidth="1.5"
                  />
                  <text
                    x={m1Px}
                    y={fy - 14}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {m1}kg
                  </text>
                  <text
                    x={m1Px}
                    y={fy + 22}
                    textAnchor="middle"
                    fill="#60a5fa"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    d₁={d1}m
                  </text>
                </g>
              );
            })()}

            {/* Mass 2 (Right) */}
            {(() => {
              const m2Px = fx + (d2 / 2.0) * beamHalfLengthPx;
              return (
                <g>
                  <rect
                    x={m2Px - 16}
                    y={fy - 6 - (16 + m2 * 2)}
                    width="32"
                    height={16 + m2 * 2}
                    rx="4"
                    fill="#10b981"
                    stroke="#6ee7b7"
                    strokeWidth="1.5"
                  />
                  <text
                    x={m2Px}
                    y={fy - 14}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {m2}kg
                  </text>
                  <text
                    x={m2Px}
                    y={fy + 22}
                    textAnchor="middle"
                    fill="#34d399"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    d₂={d2}m
                  </text>
                </g>
              );
            })()}
          </g>

          {/* Normal Reaction Force Vector at Fulcrum */}
          <line x1={fx} y1={fy} x2={fx} y2={fy - 50} stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points={`${fx},${fy - 56} ${fx - 5},${fy - 48} ${fx + 5},${fy - 48}`} fill="#38bdf8" />
          <text x={fx + 10} y={fy - 35} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
            N = {normalReaction.toFixed(0)} N
          </text>
        </svg>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-blue-300/80">CCW Torque (Left)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-blue-300">
            {torqueCCW.toFixed(1)} N·m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">CW Torque (Right)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {torqueCW.toFixed(1)} N·m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Net Torque (τ_net)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {Math.abs(netTorque).toFixed(1)} N·m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-cyan-300/80">Fulcrum Reaction (N)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {normalReaction.toFixed(1)} N
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-blue-300">m₁: {m1} kg</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={m1}
            onChange={(e) => setM1(Number(e.target.value))}
            className="w-full accent-blue-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-blue-300">d₁: {d1} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.0"
            step="0.1"
            value={d1}
            onChange={(e) => setD1(Number(e.target.value))}
            className="w-full accent-blue-400 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-emerald-300">m₂: {m2} kg</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={m2}
            onChange={(e) => setM2(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-emerald-300">d₂: {d2} m</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.0"
            step="0.1"
            value={d2}
            onChange={(e) => setD2(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
