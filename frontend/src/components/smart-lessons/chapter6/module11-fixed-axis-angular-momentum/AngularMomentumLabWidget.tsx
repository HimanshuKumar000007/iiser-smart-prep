import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Compass } from 'lucide-react';

export function AngularMomentumLabWidget() {
  const [armSpread, setArmSpread] = useState(0.8); // meters (0.2 to 1.0)
  const [isPlaying, setIsPlaying] = useState(true);
  const [angle, setAngle] = useState(0);

  // Constants for the figure skater / turntable model:
  // Base torso inertia: I_body = 1.0 kg*m^2
  // Two dumbbells of mass m_hand = 3 kg each at distance r from axis:
  // I_hands = 2 * (m_hand * r^2) = 2 * (3 * r^2) = 6 * r^2
  const I_body = 1.0;
  const m_hand = 3;
  const I_total = I_body + 2 * m_hand * armSpread * armSpread;

  // Let initial angular momentum be fixed at L = 30 kg*m^2/s
  const fixedL = 30.0;
  // Angular velocity: omega = L / I
  const omega = fixedL / I_total; // rad/s
  const rpm = (omega * 60) / (2 * Math.PI);

  // Rotational Kinetic Energy: K = L^2 / (2 * I)
  const kineticEnergy = (fixedL * fixedL) / (2 * I_total);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAngle((prev) => (prev + (omega * 0.03)) % (2 * Math.PI));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying, omega]);

  // SVG rendering
  const cx = 170;
  const cy = 120;
  const scale = 80; // px per meter for arm spread
  const armPx = armSpread * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Figure Skater Angular Momentum Conservation
          </h3>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            L = I · ω = CONSTANT
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Drag the <strong className="text-amber-300">Arm Spread (r)</strong> slider to pull the skater's dumbbells inward. As <code className="text-cyan-300">I</code> decreases, spin velocity <code className="text-amber-300">ω</code> skyrockets while <code className="text-emerald-300">L</code> remains strictly conserved!
      </p>

      {/* SVG Skater Canvas */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 520 240" preserveAspectRatio="xMidYMid meet">
          {/* Turntable platform */}
          <ellipse cx={cx} cy={cy + 75} rx="85" ry="20" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <ellipse cx={cx} cy={cy + 70} rx="80" ry="18" fill="#0f172a" stroke="#334155" strokeWidth="1" />

          {/* Central Vertical Rotation Axis */}
          <line x1={cx} y1="20" x2={cx} y2={cy + 75} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Rotating Skater Group (Top View / Isometric) */}
          <g transform={`rotate(${(angle * 180) / Math.PI}, ${cx}, ${cy})`}>
            {/* Outstretched Arms */}
            <line x1={cx - armPx} y1={cy} x2={cx + armPx} y2={cy} stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />

            {/* Hand weights (Dumbbells) */}
            <circle cx={cx - armPx} cy={cy} r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
            <circle cx={cx + armPx} cy={cy} r="10" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />

            {/* Skater Head / Body */}
            <circle cx={cx} cy={cy} r="18" fill="#3b82f6" stroke="#93c5fd" strokeWidth="2" />
            <text x={cx} y={cy + 4} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
              Skater
            </text>
          </g>

          {/* Real-Time Mathematical Telemetry Card */}
          <g transform="translate(305, 25)">
            <rect x="0" y="0" width="195" height="190" rx="12" fill="#080C1F" stroke="#334155" strokeWidth="1.5" />
            <text x="97" y="24" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
              Dynamic Conservation
            </text>

            <text x="15" y="52" fill="#94a3b8" fontSize="11" fontFamily="monospace">Arm Radius (r):</text>
            <text x="180" y="52" textAnchor="end" fill="#fcd34d" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {armSpread.toFixed(2)} m
            </text>

            <text x="15" y="76" fill="#94a3b8" fontSize="11" fontFamily="monospace">Total Inertia (I):</text>
            <text x="180" y="76" textAnchor="end" fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {I_total.toFixed(2)} kg·m²
            </text>

            <text x="15" y="100" fill="#94a3b8" fontSize="11" fontFamily="monospace">Spin Speed (ω):</text>
            <text x="180" y="100" textAnchor="end" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {omega.toFixed(2)} rad/s
            </text>

            <text x="15" y="124" fill="#94a3b8" fontSize="11" fontFamily="monospace">Spin RPM:</text>
            <text x="180" y="124" textAnchor="end" fill="#fbbf24" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {rpm.toFixed(1)} RPM
            </text>

            <line x1="15" y1="138" x2="180" y2="138" stroke="#334155" strokeWidth="1" />

            <text x="15" y="158" fill="#34d399" fontSize="11" fontFamily="monospace">L = I · ω (Fixed):</text>
            <text x="180" y="158" textAnchor="end" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {fixedL.toFixed(1)} J·s
            </text>

            <text x="15" y="180" fill="#f43f5e" fontSize="11" fontFamily="monospace">Kinetic Energy (K):</text>
            <text x="180" y="180" textAnchor="end" fill="#f43f5e" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {kineticEnergy.toFixed(1)} J
            </text>
          </g>
        </svg>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Moment of Inertia (I)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {I_total.toFixed(2)} kg·m²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Spin Velocity (ω)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {omega.toFixed(2)} rad/s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Angular Momentum (L)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {fixedL.toFixed(1)} kg·m²/s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-rose-300/80">Rotational KE (K_rot)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-rose-300">
            {kineticEnergy.toFixed(1)} J
          </div>
        </div>
      </div>

      {/* Arm Spread Slider */}
      <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Arm Spread Distance (r):</span>
          <span className="text-amber-300 font-bold">{armSpread.toFixed(2)} meters</span>
        </div>
        <input
          type="range"
          min="0.2"
          max="1.0"
          step="0.05"
          value={armSpread}
          onChange={(e) => setArmSpread(Number(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer"
        />
        <div className="text-[11px] text-white/50 font-mono flex justify-between">
          <span>Arms Tucked In (r=0.2m • Max Spin)</span>
          <span>Arms Outstretched (r=1.0m • Slow Spin)</span>
        </div>
      </div>
    </div>
  );
}
