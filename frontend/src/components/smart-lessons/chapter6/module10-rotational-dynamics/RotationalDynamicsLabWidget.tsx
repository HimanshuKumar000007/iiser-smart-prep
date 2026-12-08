import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';

export function RotationalDynamicsLabWidget() {
  const [hangingMass, setHangingMass] = useState(2); // kg (m)
  const [pulleyMass, setPulleyMass] = useState(4); // kg (M, solid disc I = 0.5 M R^2)
  const [pulleyRadius, setPulleyRadius] = useState(0.3); // meters (R)
  const [isPlaying, setIsPlaying] = useState(false);
  const [dropY, setDropY] = useState(0); // visual displacement in px

  const g = 9.8;
  const I_pulley = 0.5 * pulleyMass * pulleyRadius * pulleyRadius;

  // Linear acceleration: a = (m * g) / (m + M / 2)
  const accel = (hangingMass * g) / (hangingMass + pulleyMass / 2);
  const tension = 0.5 * pulleyMass * accel;
  const alpha = accel / pulleyRadius;

  // Energy fraction at any height h:
  // Total KE = 1/2 m v^2 + 1/2 I w^2 = 1/2 m v^2 + 1/2 (1/2 M R^2)(v/R)^2 = 1/2 (m + M/2) v^2
  const transKePct = (hangingMass / (hangingMass + pulleyMass / 2)) * 100;
  const rotKePct = ((pulleyMass / 2) / (hangingMass + pulleyMass / 2)) * 100;

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setDropY((prev) => (prev >= 90 ? 0 : prev + 1.2));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Massive Pulley Dynamics & Energy Partition
          </h3>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
            τ = I·α  &  a = g / (1 + M/2m)
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        When a pulley has mass <code className="text-amber-300">M</code>, cord tension is NOT equal to weight <code className="text-cyan-300">m·g</code>. The cord tension must exert torque <code className="text-emerald-300">τ = T·R = I·α</code> to overcome the pulley's rotational inertia!
      </p>

      {/* SVG Pulley Rig Canvas */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 520 240" preserveAspectRatio="xMidYMid meet">
          {/* Ceiling mount */}
          <line x1="80" y1="20" x2="220" y2="20" stroke="#64748b" strokeWidth="4" />
          <line x1="150" y1="20" x2="150" y2="65" stroke="#94a3b8" strokeWidth="2.5" />

          {/* Pulley center at (150, 65) */}
          {(() => {
            const px = 150;
            const py = 65;
            const pr = 40; // visual radius
            const stringX = px + pr;
            const massY = 90 + dropY;

            return (
              <g>
                {/* Pulley Disc */}
                <circle cx={px} cy={py} r={pr} fill="#1e293b" stroke="#f59e0b" strokeWidth="3" />
                <circle cx={px} cy={py} r={pr - 8} fill="none" stroke="#d97706" strokeWidth="1" strokeDasharray="3 3" />
                {/* Hub */}
                <circle cx={px} cy={py} r="8" fill="#f59e0b" />
                <text x={px - 50} y={py} textAnchor="end" fill="#f59e0b" fontSize="10" fontFamily="monospace">
                  Pulley (M={pulleyMass}kg)
                </text>

                {/* Rotating marks on pulley */}
                <line
                  x1={px}
                  y1={py}
                  x2={px + pr * Math.cos(dropY * 0.1)}
                  y2={py + pr * Math.sin(dropY * 0.1)}
                  stroke="#ffffff"
                  strokeWidth="2"
                />

                {/* Suspended Cord */}
                <line x1={stringX} y1={py} x2={stringX} y2={massY} stroke="#f8fafc" strokeWidth="2" />
                {/* Tension arrow */}
                <line x1={stringX + 8} y1={massY - 10} x2={stringX + 8} y2={massY - 35} stroke="#38bdf8" strokeWidth="2" />
                <polygon points={`${stringX + 8},${massY - 38} ${stringX + 5},${massY - 32} ${stringX + 11},${massY - 32}`} fill="#38bdf8" />
                <text x={stringX + 18} y={massY - 20} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  T = {tension.toFixed(1)} N
                </text>

                {/* Hanging Mass Block */}
                <rect x={stringX - 16} y={massY} width="32" height="30" rx="4" fill="#3b82f6" stroke="#93c5fd" strokeWidth="1.5" />
                <text x={stringX} y={massY + 18} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  {hangingMass}kg
                </text>
                <text x={stringX} y={massY + 45} textAnchor="middle" fill="#60a5fa" fontSize="10" fontFamily="monospace">
                  a = {accel.toFixed(2)} m/s²
                </text>
              </g>
            );
          })()}

          {/* Energy Partition Bar Chart */}
          <g transform="translate(300, 35)">
            <rect x="0" y="0" width="190" height="170" rx="10" fill="#080C1F" stroke="#334155" strokeWidth="1.5" />
            <text x="95" y="24" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
              Potential Energy Partition
            </text>

            <text x="15" y="52" fill="#94a3b8" fontSize="10" fontFamily="monospace">Linear Accel (a):</text>
            <text x="175" y="52" textAnchor="end" fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {accel.toFixed(2)} m/s²
            </text>

            <text x="15" y="74" fill="#94a3b8" fontSize="10" fontFamily="monospace">Angular Accel (α):</text>
            <text x="175" y="74" textAnchor="end" fill="#fcd34d" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {alpha.toFixed(1)} rad/s²
            </text>

            <line x1="15" y1="88" x2="175" y2="88" stroke="#334155" strokeWidth="1" />

            <text x="15" y="108" fill="#60a5fa" fontSize="10" fontFamily="monospace">
              Translational KE: {transKePct.toFixed(1)}%
            </text>
            <rect x="15" y="114" width="160" height="10" rx="3" fill="#1e293b" />
            <rect x="15" y="114" width={(160 * transKePct) / 100} height="10" rx="3" fill="#3b82f6" />

            <text x="15" y="142" fill="#f59e0b" fontSize="10" fontFamily="monospace">
              Rotational KE (Pulley): {rotKePct.toFixed(1)}%
            </text>
            <rect x="15" y="148" width="160" height="10" rx="3" fill="#1e293b" />
            <rect x="15" y="148" width={(160 * rotKePct) / 100} height="10" rx="3" fill="#f59e0b" />
          </g>
        </svg>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Acceleration (a)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {accel.toFixed(2)} m/s²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-cyan-300/80">Cord Tension (T)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {tension.toFixed(1)} N
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Net Torque on Pulley</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {(tension * pulleyRadius).toFixed(2)} N·m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-purple-300/80">Free-Fall Fraction</div>
          <div className="text-base sm:text-lg font-bold font-mono text-purple-300">
            {(accel / g).toFixed(2)} · g
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Falling Mass (m):</span>
            <span className="text-blue-300 font-bold">{hangingMass} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={hangingMass}
            onChange={(e) => setHangingMass(Number(e.target.value))}
            className="w-full accent-blue-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Pulley Mass (M):</span>
            <span className="text-amber-300 font-bold">{pulleyMass} kg</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={pulleyMass}
            onChange={(e) => setPulleyMass(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Pulley Radius (R):</span>
            <span className="text-emerald-300 font-bold">{pulleyRadius} m</span>
          </div>
          <input
            type="range"
            min="0.1"
            max="0.8"
            step="0.05"
            value={pulleyRadius}
            onChange={(e) => setPulleyRadius(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
