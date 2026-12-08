import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Disc } from 'lucide-react';

export function AngularVelocityLabWidget() {
  const [omega, setOmega] = useState(3); // rad/s
  const [alpha, setAlpha] = useState(1); // rad/s^2
  const [radius, setRadius] = useState(4); // meters (0.5 to 6)
  const [isPlaying, setIsPlaying] = useState(true);
  const [angle, setAngle] = useState(0); // current rotation angle in radians

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAngle((prev) => (prev + (omega * 0.03)) % (2 * Math.PI));
    }, 30);
    return () => clearInterval(interval);
  }, [isPlaying, omega]);

  const v_linear = omega * radius;
  const a_tangential = alpha * radius;
  const a_radial = omega * omega * radius;
  const a_total = Math.sqrt(a_tangential * a_tangential + a_radial * a_radial);

  // SVG dimensions: center at (200, 130)
  const cx = 200;
  const cy = 130;
  const scale = 22; // px per meter
  const r_px = radius * scale;

  // Particle position on disc
  const px = cx + r_px * Math.cos(angle);
  const py = cy - r_px * Math.sin(angle); // negative because SVG y is downwards

  // Tangential velocity vector unit direction: (-sin(angle), -cos(angle)) in standard coords -> SVG coords
  const v_dir_x = -Math.sin(angle);
  const v_dir_y = -Math.cos(angle);

  // Radial acceleration vector points from particle toward center (cx, cy)
  const ar_dir_x = -Math.cos(angle);
  const ar_dir_y = Math.sin(angle);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Disc className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Rigid Body Rotation & Velocity Vectors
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
            v = ω × r
          </span>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Every particle in a rigid rotating body has identical angular velocity <code className="text-amber-300">ω</code>. However, tangential speed <code className="text-cyan-300">v = ω · r</code> grows linearly with distance from the rotation axis!
      </p>

      {/* SVG Disc Viewport */}
      <div className="relative w-full h-56 sm:h-64 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 500 260" preserveAspectRatio="xMidYMid meet">
          {/* Outer disc boundary */}
          <circle cx={cx} cy={cy} r={6.5 * scale} fill="#0f172a" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Active circular orbit of particle */}
          <circle cx={cx} cy={cy} r={r_px} fill="#1e1b4b" fillOpacity="0.4" stroke="#4338ca" strokeWidth="1.5" />

          {/* Central fixed rotation axis */}
          <circle cx={cx} cy={cy} r="5" fill="#f59e0b" />
          <text x={cx} y={cy - 12} textAnchor="middle" fill="#f59e0b" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Rotation Axis
          </text>

          {/* Radial connector line */}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#64748b" strokeWidth="1.5" strokeDasharray="2 2" />

          {/* Moving Particle */}
          <circle cx={px} cy={py} r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />

          {/* Tangential Velocity Vector (Cyan) */}
          <line
            x1={px}
            y1={py}
            x2={px + v_dir_x * Math.min(v_linear * 3.5, 55)}
            y2={py + v_dir_y * Math.min(v_linear * 3.5, 55)}
            stroke="#06b6d4"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <text
            x={px + v_dir_x * 40}
            y={py + v_dir_y * 40}
            fill="#67e8f9"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
          >
            v
          </text>

          {/* Centripetal / Radial Acceleration Vector (Rose) */}
          <line
            x1={px}
            y1={py}
            x2={px + ar_dir_x * Math.min(a_radial * 1.5, 45)}
            y2={py + ar_dir_y * Math.min(a_radial * 1.5, 45)}
            stroke="#f43f5e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text
            x={px + ar_dir_x * 30}
            y={py + ar_dir_y * 30}
            fill="#fb7185"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
          >
            a_r
          </text>

          {/* Direction of Angular Velocity Vector Info */}
          <g transform="translate(350, 25)">
            <rect x="0" y="0" width="135" height="75" rx="8" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
            <text x="68" y="18" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
              Axial Vector ω
            </text>
            <text x="68" y="34" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">
              ⊙ Out of Screen (+z)
            </text>
            <text x="68" y="52" textAnchor="middle" fill="#94a3b8" fontSize="9">
              Right Hand Rule:
            </text>
            <text x="68" y="65" textAnchor="middle" fill="#fcd34d" fontSize="9">
              Thumb along +z axis
            </text>
          </g>
        </svg>
      </div>

      {/* Numerical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-cyan-300/80">Linear Speed (v = ωr)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {v_linear.toFixed(2)} m/s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">Tangential Accel (a_t)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {a_tangential.toFixed(2)} m/s²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-rose-300/80">Centripetal Accel (a_r)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-rose-300">
            {a_radial.toFixed(2)} m/s²
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Total Accel (|a|)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {a_total.toFixed(2)} m/s²
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Angular Velocity ω:</span>
            <span className="text-cyan-300 font-bold">{omega} rad/s</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="8"
            step="0.5"
            value={omega}
            onChange={(e) => setOmega(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Angular Accel α:</span>
            <span className="text-amber-300 font-bold">{alpha} rad/s²</span>
          </div>
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Radius Distance r:</span>
            <span className="text-emerald-300 font-bold">{radius} m</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            step="0.5"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
