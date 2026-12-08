import React, { useState, useEffect } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Play, Pause, Zap, Disc, ArrowRight, ShieldCheck, Compass } from 'lucide-react';

export const PhotonLab: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [powerW, setPowerW] = useState<number>(5.0); // Watts
  const [wavelengthNm, setWavelengthNm] = useState<number>(500); // nm
  const [reflectivity, setReflectivity] = useState<number>(1.0); // 0 (absorbing) to 1 (mirror)
  const [incidentAngleDeg, setIncidentAngleDeg] = useState<number>(0); // 0 to 60 deg
  const [tick, setTick] = useState<number>(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTick((t) => (t + 1) % 1000);
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const resetAll = () => {
    setPowerW(5.0);
    setWavelengthNm(500);
    setReflectivity(1.0);
    setIncidentAngleDeg(0);
    setIsPlaying(true);
    setTick(0);
  };

  // Fundamental constants
  const H = 6.62607e-34; // J*s
  const C = 2.99792e8; // m/s
  const E_CHARGE = 1.60218e-19;

  // Single photon physics
  const lambdaM = wavelengthNm * 1e-9;
  const photonEnergyJ = (H * C) / lambdaM;
  const photonEnergyEv = photonEnergyJ / E_CHARGE;
  const photonMomentum = H / lambdaM; // kg*m/s

  // Macroscopic beam physics
  const photonFlux = powerW / (photonEnergyJ || 1e-30); // photons/sec
  const thetaRad = (incidentAngleDeg * Math.PI) / 180;
  const normalMomentumTransferPerPhoton = photonMomentum * (1 + reflectivity) * Math.cos(thetaRad);
  const radiationForceN = (powerW / C) * (1 + reflectivity) * Math.cos(thetaRad);
  const radiationForceNn = radiationForceN * 1e9; // in nano-Newtons

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-purple-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-purple-400 uppercase">
              Simulation 25.06
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-sky-400">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
              Relativistic Momentum Bench
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            Photon Momentum, Elastic Collisions &amp; Radiation Pressure Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Verify <InlineMath math="p = h/\lambda" />, calculate single-photon impulses, and measure radiation forces on solar sails
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Pause' : 'Resume'}
          </button>
          <button
            onClick={resetAll}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Surface Mode Presets */}
      <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-800/60 pb-3">
        <button
          onClick={() => { setReflectivity(1.0); setIncidentAngleDeg(0); }}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            reflectivity === 1.0 && incidentAngleDeg === 0
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Disc className="h-3.5 w-3.5" />
          <span>Case 1: Ideal Mirror (r = 1, Δp = 2p, F = 2P/c)</span>
        </button>

        <button
          onClick={() => { setReflectivity(0.0); setIncidentAngleDeg(0); }}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            reflectivity === 0.0 && incidentAngleDeg === 0
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Case 2: Ideal Absorber (r = 0, Δp = p, F = P/c)</span>
        </button>

        <button
          onClick={() => { setReflectivity(1.0); setIncidentAngleDeg(45); }}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            incidentAngleDeg === 45
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          <span>Case 3: Oblique Solar Sail (θ = 45°)</span>
        </button>
      </div>

      {/* Main Simulation View */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Laser / Surface Canvas (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
          <div className="relative w-full overflow-hidden">
            <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
              <defs>
                {/* Laser emitter gradient */}
                <linearGradient id="laserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              {/* Laser Source Housing */}
              <rect x="20" y="90" width="80" height="50" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="95" cy="115" r="7" fill="#38bdf8" />
              <text x="60" y="112" fill="#e2e8f0" fontSize="9" textAnchor="middle" fontWeight="bold">
                Laser Source
              </text>
              <text x="60" y="125" fill="#38bdf8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                {powerW} W • {wavelengthNm} nm
              </text>

              {/* Target Surface at right */}
              {/* Rotate target surface according to incident angle */}
              <g transform={`translate(380, 115) rotate(${incidentAngleDeg})`}>
                <rect
                  x="-8"
                  y="-70"
                  width="16"
                  height="140"
                  rx="3"
                  fill={reflectivity > 0.5 ? '#cbd5e1' : '#1e1e2e'}
                  stroke={reflectivity > 0.5 ? '#38bdf8' : '#64748b'}
                  strokeWidth="2"
                />
                <text
                  x="20"
                  y="4"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                >
                  {reflectivity === 1.0 ? 'Mirror (r = 1.0)' : reflectivity === 0 ? 'Blackbody (r = 0)' : `Sail (r = ${reflectivity.toFixed(2)})`}
                </text>

                {/* Normal vector */}
                <line x1="0" y1="0" x2="-45" y2="0" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
                <polygon points="-45,0 -40,-3 -40,3" fill="#f59e0b" />
                <text x="-48" y="-6" fill="#f59e0b" fontSize="8" textAnchor="end">Normal</text>

                {/* Radiation Force Vector pointing into surface */}
                <line x1="8" y1="0" x2={8 + Math.min(60, radiationForceNn * 1.5)} y2="0" stroke="#ef4444" strokeWidth="2.5" />
                <polygon
                  points={`${8 + Math.min(60, radiationForceNn * 1.5)},0 ${8 + Math.min(60, radiationForceNn * 1.5) - 6},-4 ${8 + Math.min(60, radiationForceNn * 1.5) - 6},4`}
                  fill="#ef4444"
                />
                <text x={18 + Math.min(60, radiationForceNn * 1.5)} y="4" fill="#ef4444" fontSize="9" fontWeight="bold">
                  F_rad: {radiationForceNn.toFixed(1)} nN
                </text>
              </g>

              {/* Streaming Incident Photons */}
              {[0, 1, 2, 3, 4].map((idx) => {
                const distanceAlong = ((tick * 5 + idx * 55) % 270);
                const startX = 105;
                const targetX = 370;
                const pX = startX + distanceAlong;
                const pY = 115;
                return (
                  <g key={idx}>
                    {/* Photon bullet with wave ripples */}
                    <circle cx={pX} cy={pY} r="4" fill="#38bdf8" />
                    <line x1={pX - 10} y1={pY} x2={pX + 10} y2={pY} stroke="#38bdf8" strokeWidth="1.5" />
                    {/* Momentum vector arrow */}
                    <polygon points={`${pX + 12},${pY} ${pX + 7},${pY - 3} ${pX + 7},${pY + 3}`} fill="#38bdf8" />
                  </g>
                );
              })}

              {/* Streaming Reflected Photons (if reflectivity > 0) */}
              {reflectivity > 0 && (
                <>
                  {[0, 1, 2].map((idx) => {
                    const dist = ((tick * 5 + idx * 60) % 200);
                    // Angle of reflection = 2 * theta
                    const rad = (2 * incidentAngleDeg * Math.PI) / 180;
                    const rX = 370 - dist * Math.cos(rad);
                    const rY = 115 - dist * Math.sin(rad);
                    if (rX < 60 || rY < 15 || rY > 220) return null;
                    return (
                      <g key={idx} opacity={reflectivity}>
                        <circle cx={rX} cy={rY} r="3.5" fill="#a855f7" />
                        <line
                          x1={rX}
                          y1={rY}
                          x2={rX - 12 * Math.cos(rad)}
                          y2={rY - 12 * Math.sin(rad)}
                          stroke="#a855f7"
                          strokeWidth="1.5"
                        />
                      </g>
                    );
                  })}
                </>
              )}
            </svg>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
            <span>
              {reflectivity === 1.0
                ? 'Full Reflection: Complete momentum reversal (Δp = 2p) doubles the imparted force.'
                : reflectivity === 0.0
                ? 'Complete Absorption: Photon vanishes, depositing all initial forward momentum (Δp = p).'
                : `Partial Reflection: Imparted force scaled by factor of (1 + r) = ${(1 + reflectivity).toFixed(2)}.`}
            </span>
            <span className="font-mono text-sky-400">c = 3.00 × 10⁸ m/s</span>
          </div>
        </div>

        {/* Controls & Telemetry Deck (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="space-y-4">
            {/* Laser Power Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Beam Optical Power (P)</span>
                <span className="font-mono font-bold text-sky-400">{powerW.toFixed(1)} W</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="50.0"
                step="0.5"
                value={powerW}
                onChange={(e) => setPowerW(parseFloat(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>0.5 W (Lab Laser)</span>
                <span>50 W (Industrial)</span>
              </div>
            </div>

            {/* Wavelength Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Radiation Wavelength (λ)</span>
                <span className="font-mono font-bold text-amber-400">{wavelengthNm} nm</span>
              </div>
              <input
                type="range"
                min="250"
                max="750"
                step="10"
                value={wavelengthNm}
                onChange={(e) => setWavelengthNm(parseInt(e.target.value, 10))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>250 nm (UV)</span>
                <span>500 nm (Green)</span>
                <span>750 nm (IR)</span>
              </div>
            </div>

            {/* Surface Reflectivity Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Surface Reflectivity (r)</span>
                <span className="font-mono font-bold text-purple-400">{reflectivity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={reflectivity}
                onChange={(e) => setReflectivity(parseFloat(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-purple-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>0.0 (Black Absorber)</span>
                <span>0.5 (Grey)</span>
                <span>1.0 (Ideal Mirror)</span>
              </div>
            </div>

            {/* Incident Angle Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Angle of Incidence (θ)</span>
                <span className="font-mono font-bold text-emerald-400">{incidentAngleDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="60"
                step="5"
                value={incidentAngleDeg}
                onChange={(e) => setIncidentAngleDeg(parseInt(e.target.value, 10))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>0° (Normal)</span>
                <span>30°</span>
                <span>60° (Glancing)</span>
              </div>
            </div>
          </div>

          {/* Telemetry Panel */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Relativistic Dynamics
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">Single Photon E:</span>{' '}
                <span className="font-mono font-bold text-sky-400">{photonEnergyEv.toFixed(2)} eV</span>
              </div>
              <div>
                <span className="text-slate-400">Single Photon p:</span>{' '}
                <span className="font-mono font-bold text-amber-400">{(photonMomentum * 1e27).toFixed(2)} × 10⁻²⁷ N·s</span>
              </div>
              <div>
                <span className="text-slate-400">Photon Flux Ṅ:</span>{' '}
                <span className="font-mono font-bold text-purple-400">{photonFlux.toExponential(2)} s⁻¹</span>
              </div>
              <div>
                <span className="text-slate-400">Impulse per Hit:</span>{' '}
                <span className="font-mono font-bold text-emerald-400">{(normalMomentumTransferPerPhoton * 1e27).toFixed(2)} × 10⁻²⁷ N·s</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-900">
                <span className="text-slate-400">Net Radiation Force:</span>{' '}
                <span className="font-mono font-bold text-rose-400 text-sm">
                  {radiationForceNn.toFixed(2)} nN ({radiationForceN.toExponential(2)} N)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PhotonLab;
