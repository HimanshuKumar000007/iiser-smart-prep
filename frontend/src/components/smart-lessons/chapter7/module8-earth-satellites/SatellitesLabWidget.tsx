import { useState, useEffect, useRef } from 'react';
import { Disc, Play, Pause, RotateCcw } from 'lucide-react';

export function SatellitesLabWidget() {
  const [altitudeKm, setAltitudeKm] = useState<number>(2000); // Altitude in km
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [angle, setAngle] = useState<number>(0);

  const animRef = useRef<number | null>(null);

  const R_earth = 6371; // km
  const r_orbit_km = R_earth + altitudeKm;
  const G = 6.674e-11;
  const M_earth = 5.972e24; // kg

  // Orbital speed v_o = √(GM / r) in km/s
  const r_orbit_m = r_orbit_km * 1000;
  const v_orbital_kms = (Math.sqrt((G * M_earth) / r_orbit_m)) / 1000;

  // Period in seconds and hours: T = 2π r / v
  const period_sec = (2 * Math.PI * r_orbit_m) / (v_orbital_kms * 1000);
  const period_hours = period_sec / 3600;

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

      // Angular speed scaled for smooth interactive visual observation
      const omega = (2 * Math.PI) / Math.max(2, Math.sqrt(period_hours) * 4);
      setAngle((prev) => (prev + omega * dt) % (2 * Math.PI));
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isPlaying, period_hours]);

  const width = 560;
  const height = 260;
  const cx = width / 2;
  const cy = height / 2;

  // Visual scaling: Earth radius = 45px
  const r_earth_pix = 45;
  const r_orbit_pix = r_earth_pix * (r_orbit_km / R_earth);
  // Clamp orbit pixels so it fits on screen nicely
  const clamped_orbit_pix = Math.min(115, Math.max(55, r_earth_pix + (altitudeKm / 40000) * 65));

  const satX = cx + clamped_orbit_pix * Math.cos(angle);
  const satY = cy + clamped_orbit_pix * Math.sin(angle);

  // Orbit Presets
  const setPreset = (alt: number) => {
    setAltitudeKm(alt);
  };

  return (
    <div className="w-full p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-cyan-500/20 space-y-4 font-heading">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Disc className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              Earth Satellite Circular Orbit Dynamics Simulator
            </h3>
            <p className="text-[11px] text-white/50">
              Interactive orbital speed v_o = √(GM/r), orbital periods, and LEO, MEO, GEO regime navigation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 px-3 rounded-lg bg-cyan-500 text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow hover:bg-cyan-400 transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            onClick={() => setAngle(0)}
            className="p-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 cursor-pointer transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Orbit Presets */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <span className="text-xs text-white/40 font-mono shrink-0">Presets:</span>
        <button
          onClick={() => setPreset(400)}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
            altitudeKm === 400 ? 'bg-cyan-500 text-black shadow' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          LEO (ISS ~400 km)
        </button>
        <button
          onClick={() => setPreset(20200)}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
            altitudeKm === 20200 ? 'bg-cyan-500 text-black shadow' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          MEO (GPS ~20,200 km)
        </button>
        <button
          onClick={() => setPreset(35786)}
          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
            altitudeKm === 35786 ? 'bg-cyan-500 text-black shadow' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          GEO (Geostationary ~35,786 km)
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[260px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} className="select-none">
          {/* Earth Body */}
          <circle cx={cx} cy={cy} r={r_earth_pix} fill="#0369a1" filter="drop-shadow(0 0 12px rgba(3,105,161,0.6))" />
          <circle cx={cx} cy={cy} r={r_earth_pix - 2} fill="#0284c7" />
          <text x={cx} y={cy + 4} fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
            Earth
          </text>

          {/* Orbit Circle */}
          <circle
            cx={cx}
            cy={cy}
            r={clamped_orbit_pix}
            fill="none"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Radius Vector */}
          <line x1={cx} y1={cy} x2={satX} y2={satY} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          {/* Orbiting Satellite */}
          <circle cx={satX} cy={satY} r="5" fill="#f59e0b" filter="drop-shadow(0 0 6px #f59e0b)" />
          {/* Solar panels */}
          <line x1={satX - 9} y1={satY} x2={satX + 9} y2={satY} stroke="#38bdf8" strokeWidth="2" />
        </svg>

        {/* HUD Data Readout */}
        <div className="absolute top-2.5 right-2.5 p-2.5 rounded-xl bg-[#080C1F]/90 backdrop-blur border border-white/10 text-[11px] font-mono text-right space-y-1">
          <div>Altitude h = <span className="text-white font-bold">{altitudeKm.toLocaleString()} km</span></div>
          <div>Radius r = <span className="text-white font-bold">{r_orbit_km.toLocaleString()} km</span></div>
          <div>Orbital Speed v_o = <span className="text-emerald-400 font-bold">{v_orbital_kms.toFixed(2)} km/s</span></div>
          <div className="border-t border-white/10 pt-1 text-cyan-400 font-bold">
            Period T = {period_hours >= 24
              ? `${(period_hours / 24).toFixed(2)} days`
              : period_hours >= 1
              ? `${period_hours.toFixed(2)} hrs (${(period_sec / 60).toFixed(0)} min)`
              : `${(period_sec / 60).toFixed(1)} min`}
          </div>
        </div>
      </div>

      {/* Altitude Slider */}
      <div className="p-3.5 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/60">Orbital Altitude h:</span>
          <span className="text-cyan-400 font-bold">{altitudeKm.toLocaleString()} km</span>
        </div>
        <input
          type="range"
          min="200"
          max="42000"
          step="200"
          value={altitudeKm}
          onChange={(e) => setAltitudeKm(parseFloat(e.target.value))}
          className="w-full accent-cyan-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-white/40 font-mono">
          <span>200 km (Low LEO)</span>
          <span>35,786 km (GEO Geostationary: T = 23h 56m)</span>
          <span>42,000 km</span>
        </div>
      </div>

      {/* Physical Rule */}
      <div className="p-3 rounded-xl bg-cyan-500/[0.04] border border-cyan-500/20 text-xs font-mono text-cyan-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <span>As orbital altitude increases, orbital speed v_o DECREASES, while period T increases!</span>
        <span className="text-amber-400 font-bold shrink-0">v_o = √(GM/r) ✓</span>
      </div>
    </div>
  );
}
