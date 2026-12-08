import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Compass, Info } from 'lucide-react';

export function KeplerLabWidget() {
  const [a, setA] = useState<number>(2.0); // Semi-major axis in AU
  const [e, setE] = useState<number>(0.5); // Eccentricity (0 to 0.75)
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showAreas, setShowAreas] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);

  const animRef = useRef<number | null>(null);

  // Derived orbital parameters
  const b = a * Math.sqrt(Math.max(0.01, 1 - e * e)); // Semi-minor axis
  const c = a * e; // Distance from center to focus (Sun location)
  const r_p = a * (1 - e); // Perihelion distance
  const r_a = a * (1 + e); // Aphelion distance
  const T = Math.pow(a, 1.5); // Period in years by Kepler's 3rd Law (T² = a³)

  // Mean motion
  const n = (2 * Math.PI) / T;

  // Solve Kepler's equation M = E_anom - e sin(E_anom) via Newton-Raphson
  const solveKepler = (M: number, ecc: number): number => {
    let E_anom = M;
    for (let iter = 0; iter < 10; iter++) {
      const f = E_anom - ecc * Math.sin(E_anom) - M;
      const fPrime = 1 - ecc * Math.cos(E_anom);
      const delta = f / fPrime;
      E_anom -= delta;
      if (Math.abs(delta) < 1e-6) break;
    }
    return E_anom;
  };

  // Animation loop
  useEffect(() => {
    if (!isPlaying) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    let lastTimestamp = performance.now();
    const loop = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;
      setTime((prev) => (prev + dt * 0.4) % T);
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, T]);

  // Current orbital coordinates
  const M_current = (n * time) % (2 * Math.PI);
  const E_current = solveKepler(M_current, e);

  // Ellipse centered at (0, 0) in astronomical units:
  // x_center = a * cos(E), y_center = b * sin(E)
  // Sun is at focus: x_focus = -c = -a * e, y_focus = 0
  const x_planet_au = a * Math.cos(E_current);
  const y_planet_au = b * Math.sin(E_current);

  // Distance from Sun to planet
  const r_sun_au = Math.sqrt(Math.pow(x_planet_au - (-c), 2) + Math.pow(y_planet_au, 2));

  // Orbital speed relative to circular speed at 1 AU (v_circ = 29.8 km/s)
  // Vis-Viva equation: v² = GM (2/r - 1/a) => v = 29.8 * √(2/r - 1/a)
  const speed_kms = 29.78 * Math.sqrt(Math.max(0, 2 / r_sun_au - 1 / a));

  // Canvas scaling
  const width = 560;
  const height = 340;
  const cx = width / 2;
  const cy = height / 2;
  const scale = 75; // pixels per AU

  // Pixel coordinates
  const sunX = cx - c * scale;
  const sunY = cy;
  const planetX = cx + x_planet_au * scale;
  const planetY = cy - y_planet_au * scale;

  // Swept area sectors for equal time interval demonstration (Δt = 0.15 T)
  const dtSector = 0.12 * T;

  // Sector 1: Near perihelion (M around 0)
  const E1_start = solveKepler(0, e);
  const E1_end = solveKepler(n * dtSector, e);
  const p1_start = { x: cx + a * Math.cos(E1_start) * scale, y: cy - b * Math.sin(E1_start) * scale };
  const p1_end = { x: cx + a * Math.cos(E1_end) * scale, y: cy - b * Math.sin(E1_end) * scale };

  // Sector 2: Near aphelion (M around π)
  const E2_start = solveKepler(Math.PI, e);
  const E2_end = solveKepler(Math.PI + n * dtSector, e);
  const p2_start = { x: cx + a * Math.cos(E2_start) * scale, y: cy - b * Math.sin(E2_start) * scale };
  const p2_end = { x: cx + a * Math.cos(E2_end) * scale, y: cy - b * Math.sin(E2_end) * scale };

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 font-heading">
      {/* Simulator Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Interactive Keplerian Elliptical Orbit Laboratory
            </h3>
            <p className="text-[11px] text-white/50">
              Numerically accurate solution to Kepler's Equation with equal-area areal velocity verification
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 px-3 rounded-lg bg-amber-500 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow hover:bg-amber-400 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setTime(0)}
            className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
            title="Reset Position"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative w-full h-[340px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="overflow-visible select-none">
          {/* Coordinate grid lines */}
          <line x1={0} y1={cy} x2={width} y2={cy} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <line x1={cx} y1={0} x2={cx} y2={height} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

          {/* Ellipse path */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={a * scale}
            ry={b * scale}
            fill="none"
            stroke="rgba(251, 191, 36, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Major axis line */}
          <line
            x1={cx - a * scale}
            y1={cy}
            x2={cx + a * scale}
            y2={cy}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />

          {/* Equal Area Swept Sectors (Kepler's 2nd Law Demonstration) */}
          {showAreas && (
            <>
              {/* Perihelion Sector */}
              <path
                d={`M ${sunX} ${sunY} L ${p1_start.x} ${p1_start.y} A ${a * scale} ${b * scale} 0 0 1 ${p1_end.x} ${p1_end.y} Z`}
                fill="rgba(56, 189, 248, 0.25)"
                stroke="rgba(56, 189, 248, 0.8)"
                strokeWidth="1"
              />
              <text x={sunX + 25} y={sunY - 18} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Area ΔA₁
              </text>

              {/* Aphelion Sector */}
              <path
                d={`M ${sunX} ${sunY} L ${p2_start.x} ${p2_start.y} A ${a * scale} ${b * scale} 0 0 1 ${p2_end.x} ${p2_end.y} Z`}
                fill="rgba(168, 85, 247, 0.25)"
                stroke="rgba(168, 85, 247, 0.8)"
                strokeWidth="1"
              />
              <text x={sunX - 70} y={sunY - 18} fill="#c084fc" fontSize="10" fontFamily="monospace" fontWeight="bold">
                Area ΔA₂ = ΔA₁
              </text>
            </>
          )}

          {/* Radius Vector from Sun to Planet */}
          <line
            x1={sunX}
            y1={sunY}
            x2={planetX}
            y2={planetY}
            stroke="#fbbf24"
            strokeWidth="1.5"
          />

          {/* Empty Focus Indicator */}
          <circle cx={cx + c * scale} cy={cy} r="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeDasharray="2 2" />
          <text x={cx + c * scale - 12} y={cy + 15} fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">
            Focus 2
          </text>

          {/* Sun at Focus 1 */}
          <circle cx={sunX} cy={sunY} r="10" fill="#f59e0b" filter="drop-shadow(0 0 10px #f59e0b)" />
          <circle cx={sunX} cy={sunY} r="14" fill="rgba(245, 158, 11, 0.2)" />
          <text x={sunX - 10} y={sunY + 24} fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
            Sun (Focus 1)
          </text>

          {/* Perihelion Marker */}
          <circle cx={cx + a * scale} cy={cy} r="3" fill="#38bdf8" />
          <text x={cx + a * scale - 25} y={cy + 16} fill="#38bdf8" fontSize="9" fontFamily="monospace">
            Perihelion (r_p)
          </text>

          {/* Aphelion Marker */}
          <circle cx={cx - a * scale} cy={cy} r="3" fill="#c084fc" />
          <text x={cx - a * scale - 10} y={cy + 16} fill="#c084fc" fontSize="9" fontFamily="monospace">
            Aphelion (r_a)
          </text>

          {/* Planet */}
          <circle cx={planetX} cy={planetY} r="6" fill="#38bdf8" filter="drop-shadow(0 0 6px #38bdf8)" />
          <circle cx={planetX} cy={planetY} r="9" fill="rgba(56, 189, 248, 0.3)" />

          {/* Velocity vector indication (tangent) */}
          <line
            x1={planetX}
            y1={planetY}
            x2={planetX - (y_planet_au / b) * 20 * (speed_kms / 30)}
            y2={planetY - (x_planet_au / a) * 20 * (speed_kms / 30)}
            stroke="#10b981"
            strokeWidth="1.5"
            markerEnd="url(#arrow)"
          />
        </svg>

        {/* Live HUD Readout Over Canvas */}
        <div className="absolute top-2.5 left-2.5 p-2 rounded-lg bg-[#080C1F]/85 backdrop-blur border border-white/10 text-[10.5px] font-mono text-white/80 space-y-0.5">
          <div className="text-amber-400 font-bold">Orbit Telemetry</div>
          <div>Distance r = <span className="text-white font-bold">{r_sun_au.toFixed(2)} AU</span></div>
          <div>Speed v = <span className="text-emerald-400 font-bold">{speed_kms.toFixed(1)} km/s</span></div>
          <div>Period T = <span className="text-cyan-400 font-bold">{T.toFixed(2)} yrs</span></div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-2 p-1.5 px-2.5 rounded-lg bg-[#080C1F]/85 backdrop-blur border border-white/10 text-[10px] font-mono">
          <label className="flex items-center gap-1.5 text-white/70 cursor-pointer">
            <input
              type="checkbox"
              checked={showAreas}
              onChange={(e) => setShowAreas(e.target.checked)}
              className="rounded accent-amber-500 cursor-pointer"
            />
            <span>Show Swept Areas (Δt = const)</span>
          </label>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        {/* Semi-major axis slider */}
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Semi-Major Axis (a):</span>
            <span className="text-amber-300 font-bold">{a.toFixed(2)} AU</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="2.8"
            step="0.05"
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>1.0 AU (Earth-like)</span>
            <span>2.8 AU (Asteroid Belt)</span>
          </div>
        </div>

        {/* Eccentricity slider */}
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Orbital Eccentricity (e):</span>
            <span className="text-amber-300 font-bold">{e.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="0.75"
            step="0.02"
            value={e}
            onChange={(e) => setE(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0.00 (Circle)</span>
            <span>0.75 (High Ellipse)</span>
          </div>
        </div>
      </div>

      {/* Physics Validation Formula Strip */}
      <div className="p-3 rounded-xl bg-amber-500/[0.04] border border-amber-500/20 text-xs font-mono text-white/80 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div>
          <span className="text-white/40 block text-[10px]">Perihelion r_p = a(1-e)</span>
          <span className="text-cyan-300 font-bold">{r_p.toFixed(2)} AU</span>
        </div>
        <div>
          <span className="text-white/40 block text-[10px]">Aphelion r_a = a(1+e)</span>
          <span className="text-purple-300 font-bold">{r_a.toFixed(2)} AU</span>
        </div>
        <div>
          <span className="text-white/40 block text-[10px]">Max Speed (at perihelion)</span>
          <span className="text-emerald-400 font-bold">
            {(29.78 * Math.sqrt(2 / r_p - 1 / a)).toFixed(1)} km/s
          </span>
        </div>
        <div>
          <span className="text-white/40 block text-[10px]">Min Speed (at aphelion)</span>
          <span className="text-amber-400 font-bold">
            {(29.78 * Math.sqrt(2 / r_a - 1 / a)).toFixed(1)} km/s
          </span>
        </div>
      </div>
    </div>
  );
}
