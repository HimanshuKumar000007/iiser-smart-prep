import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Activity, Info, AlertTriangle, Sparkles, Scale } from 'lucide-react';

interface Fluid {
  name: string;
  density: number; // kg/m³
  viscosity: number; // Pa·s
  color: string;
  bgRgba: string;
}

interface Material {
  name: string;
  density: number; // kg/m³
  color: string;
}

const FLUIDS: Record<string, Fluid> = {
  glycerine: {
    name: 'Glycerine (Pure)',
    density: 1260,
    viscosity: 1.412, // Pa·s at 20°C
    color: '#a78bfa',
    bgRgba: 'rgba(167, 139, 250, 0.15)'
  },
  castorOil: {
    name: 'Castor Oil',
    density: 960,
    viscosity: 0.985, // Pa·s
    color: '#facc15',
    bgRgba: 'rgba(250, 204, 21, 0.15)'
  },
  machineOil: {
    name: 'Heavy Machine Oil (SAE 40)',
    density: 900,
    viscosity: 0.319, // Pa·s
    color: '#fb923c',
    bgRgba: 'rgba(251, 146, 60, 0.15)'
  },
  water: {
    name: 'Water (Low Viscosity)',
    density: 1000,
    viscosity: 0.001002, // 1.002 mPa·s
    color: '#38bdf8',
    bgRgba: 'rgba(56, 189, 248, 0.12)'
  }
};

const MATERIALS: Record<string, Material> = {
  steel: { name: 'Steel Ball', density: 7850, color: '#94a3b8' },
  glass: { name: 'Glass Bead', density: 2500, color: '#38bdf8' },
  aluminum: { name: 'Aluminum Ball', density: 2700, color: '#cbd5e1' },
  lead: { name: 'Lead Shot', density: 11340, color: '#64748b' }
};

export function ViscosityTerminalLab() {
  const [fluidKey, setFluidKey] = useState<string>('glycerine');
  const [matKey, setMatKey] = useState<string>('steel');
  const [radiusMm, setRadiusMm] = useState<number>(3.0); // 3.0 mm
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [simTime, setSimTime] = useState<number>(0);
  const [ballYPercent, setBallYPercent] = useState<number>(0);

  const fluid = FLUIDS[fluidKey];
  const material = MATERIALS[matKey];
  const g = 9.8; // m/s²

  // Physics Quantities
  const rM = (radiusMm * 1e-3); // radius in meters
  const diameterM = 2 * rM;
  const volM3 = (4 / 3) * Math.PI * Math.pow(rM, 3);
  const massKg = material.density * volM3;

  // Forces
  const fGravityN = massKg * g;
  const fBuoyantN = fluid.density * volM3 * g;
  const effectiveDrivingForceN = fGravityN - fBuoyantN;

  // Theoretical Terminal Velocity: v_t = 2 r² (ρ_s - ρ_f) g / (9 η)
  const vtTheoretical = (2 * Math.pow(rM, 2) * (material.density - fluid.density) * g) / (9 * fluid.viscosity);
  const vt = Math.max(0, vtTheoretical);

  // Relaxation time constant: tau = m / (6 π η r) = 2 ρ_s r² / (9 η)
  const tauSec = (2 * material.density * Math.pow(rM, 2)) / (9 * fluid.viscosity);

  // Live Velocity at current simTime: v(t) = vt * (1 - e^(-t / tau))
  const currentSpeed = vt > 0 ? vt * (1 - Math.exp(-simTime / Math.max(tauSec, 1e-5))) : 0;

  // Live viscous drag: F_v = 6 π η r v
  const fViscousN = 6 * Math.PI * fluid.viscosity * rM * currentSpeed;

  // Reynolds number at terminal velocity: Re = ρ_f * vt * (2r) / η
  const reynoldsNumber = (fluid.density * vt * diameterM) / fluid.viscosity;
  const isStokesValid = reynoldsNumber < 1.0;

  // Animation Loop
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      lastTimeRef.current = null;
      return;
    }

    const animate = (timestamp: number) => {
      if (lastTimeRef.current == null) {
        lastTimeRef.current = timestamp;
      }
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = timestamp;

      setSimTime((prevTime) => {
        const nextTime = prevTime + dt;
        // Cylinder height modeled as 0.50 m
        const cylinderHeightM = 0.50;
        // Live speed at nextTime
        const spd = vt > 0 ? vt * (1 - Math.exp(-nextTime / Math.max(tauSec, 1e-5))) : 0;
        // Update distance
        setBallYPercent((prevY) => {
          const dyPercent = (spd * dt / cylinderHeightM) * 100;
          const newY = prevY + dyPercent;
          if (newY >= 92) {
            setIsPlaying(false);
            return 92;
          }
          return newY;
        });
        return nextTime;
      });

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, vt, tauSec]);

  const handleReset = () => {
    setIsPlaying(false);
    setSimTime(0);
    setBallYPercent(0);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0A0E24] to-[#060916] border border-cyan-500/20 shadow-xl space-y-6 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-white">
              Viscosity &amp; Stokes Terminal Velocity Lab
            </h3>
          </div>
          <p className="text-xs text-white/60 font-sans mt-0.5">
            Simulate a falling sphere through a viscous liquid column. Verify Stokes' Law and force equilibrium.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Drop Sphere'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all cursor-pointer"
            title="Reset Simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Visual Apparatus (5 cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="text-xs font-mono text-white/50 mb-2 flex items-center justify-between w-full px-2">
            <span>Viscous Column (0.5 m)</span>
            <span className="text-cyan-400">t = {simTime.toFixed(2)} s</span>
          </div>

          {/* Glass Cylinder Container */}
          <div className="relative w-44 sm:w-52 h-[340px] rounded-3xl border-2 border-cyan-400/30 bg-[#040714] overflow-hidden shadow-2xl p-2 flex justify-center">
            {/* Fluid fill with subtle gradient */}
            <div
              className="absolute inset-x-2 top-4 bottom-4 rounded-2xl transition-colors duration-500 border border-white/5"
              style={{ backgroundColor: fluid.bgRgba }}
            >
              {/* Depth ruler graduation ticks */}
              <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-2 text-[9px] font-mono text-white/30 select-none">
                <span>0.0m</span>
                <span>0.1m</span>
                <span>0.2m</span>
                <span>0.3m</span>
                <span>0.4m</span>
                <span>0.5m</span>
              </div>

              {/* Free surface meniscus at top */}
              <div
                className="absolute top-0 inset-x-0 h-2 border-b border-white/30"
                style={{ backgroundColor: fluid.color, opacity: 0.4 }}
              />

              {/* Falling Sphere */}
              <div
                className="absolute left-1/2 -translate-x-1/2 rounded-full transition-transform shadow-lg flex items-center justify-center pointer-events-none"
                style={{
                  top: `${4 + ballYPercent * 0.88}%`,
                  width: `${Math.min(32, Math.max(14, radiusMm * 3.5))}px`,
                  height: `${Math.min(32, Math.max(14, radiusMm * 3.5))}px`,
                  backgroundColor: material.color,
                  boxShadow: `0 0 12px ${material.color}88`
                }}
              >
                {/* Center dot */}
                <div className="w-1.5 h-1.5 rounded-full bg-white/80" />
              </div>

              {/* Force Vectors on Sphere (Overlay) */}
              <div
                className="absolute left-1/2 pointer-events-none flex flex-col items-center"
                style={{
                  top: `${4 + ballYPercent * 0.88}%`,
                  transform: 'translateX(26px)'
                }}
              >
                {/* Upward forces indicator */}
                <div className="flex flex-col items-center text-[9px] font-mono text-emerald-400 -mt-10">
                  <span>↑ F_B + F_v</span>
                  <div className="w-0.5 h-5 bg-emerald-400" />
                </div>
                {/* Downward force indicator */}
                <div className="flex flex-col items-center text-[9px] font-mono text-rose-400 mt-2">
                  <div className="w-0.5 h-6 bg-rose-400" />
                  <span>↓ F_g</span>
                </div>
              </div>
            </div>

            {/* Base Stand */}
            <div className="absolute bottom-0 inset-x-4 h-3 rounded-t-lg bg-white/10 border-t border-white/20" />
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs font-mono text-white/70">
            <span>Instant Speed:</span>
            <span className="text-cyan-400 font-bold">
              {currentSpeed < 0.01 ? (currentSpeed * 100).toFixed(2) + ' cm/s' : currentSpeed.toFixed(3) + ' m/s'}
            </span>
            <span className="text-white/40">({((currentSpeed / Math.max(vt, 1e-6)) * 100).toFixed(0)}% v_t)</span>
          </div>
        </div>

        {/* Right Column: Controls & Real-Time Physics Readouts (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Controls: Fluid Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white/80 uppercase tracking-wider block font-heading">
              Select Liquid Medium (Viscosity η &amp; Density ρ_f)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(FLUIDS).map(([key, f]) => (
                <button
                  key={key}
                  onClick={() => {
                    setFluidKey(key);
                    handleReset();
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    fluidKey === key
                      ? 'border-cyan-400 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-white font-heading">{f.name}</div>
                  <div className="text-[11px] font-mono text-cyan-300/80 mt-0.5">
                    η = {f.viscosity >= 0.01 ? f.viscosity.toFixed(3) : f.viscosity.toExponential(2)} Pa·s
                  </div>
                  <div className="text-[10px] text-white/50">ρ = {f.density} kg/m³</div>
                </button>
              ))}
            </div>
          </div>

          {/* Material & Radius Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Material */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-white/80 uppercase tracking-wider block font-heading">
                Sphere Material
              </label>
              <select
                value={matKey}
                onChange={(e) => {
                  setMatKey(e.target.value);
                  handleReset();
                }}
                className="w-full px-3 py-2 rounded-xl bg-[#080D1D] border border-white/10 text-white text-xs font-mono focus:border-cyan-400 outline-none"
              >
                {Object.entries(MATERIALS).map(([key, m]) => (
                  <option key={key} value={key} className="bg-[#080D1D] text-white">
                    {m.name} ({m.density} kg/m³)
                  </option>
                ))}
              </select>
            </div>

            {/* Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-white/80 uppercase tracking-wider font-heading">Sphere Radius (r)</span>
                <span className="font-mono text-cyan-300 font-bold">{radiusMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="8.0"
                step="0.5"
                value={radiusMm}
                onChange={(e) => {
                  setRadiusMm(parseFloat(e.target.value));
                  handleReset();
                }}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-white/40">
                <span>0.5 mm</span>
                <span>Diameter: {(2 * radiusMm).toFixed(1)} mm</span>
                <span>8.0 mm</span>
              </div>
            </div>
          </div>

          {/* Live Physics Metrics Box */}
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-bold text-white uppercase text-[11px] font-heading">Calculated Dynamic Parameters</span>
              <span className="text-[11px] text-cyan-400">Stokes Creeping Flow Model</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <span className="text-white/50 block text-[10px]">Terminal Velocity (v_t)</span>
                <span className="text-sm font-bold text-emerald-400">
                  {vt < 0.01 ? (vt * 1000).toFixed(2) + ' mm/s' : vt < 0.1 ? (vt * 100).toFixed(2) + ' cm/s' : vt.toFixed(4) + ' m/s'}
                </span>
              </div>

              <div>
                <span className="text-white/50 block text-[10px]">Relaxation Time (τ)</span>
                <span className="text-sm font-bold text-cyan-300">
                  {tauSec < 0.001 ? (tauSec * 1e6).toFixed(1) + ' µs' : (tauSec * 1000).toFixed(2) + ' ms'}
                </span>
              </div>

              <div>
                <span className="text-white/50 block text-[10px]">Reynolds Number (Re)</span>
                <span className={`text-sm font-bold ${isStokesValid ? 'text-cyan-300' : 'text-amber-400'}`}>
                  {reynoldsNumber < 0.001 ? reynoldsNumber.toExponential(2) : reynoldsNumber.toFixed(3)}
                </span>
              </div>

              <div>
                <span className="text-white/50 block text-[10px]">Gravity Force (F_g)</span>
                <span className="text-xs text-rose-300 font-bold">
                  {(fGravityN * 1e3).toFixed(3)} mN
                </span>
              </div>

              <div>
                <span className="text-white/50 block text-[10px]">Buoyant Force (F_B)</span>
                <span className="text-xs text-emerald-300 font-bold">
                  {(fBuoyantN * 1e3).toFixed(3)} mN
                </span>
              </div>

              <div>
                <span className="text-white/50 block text-[10px]">Viscous Drag at vt (F_v)</span>
                <span className="text-xs text-cyan-300 font-bold">
                  {(effectiveDrivingForceN * 1e3).toFixed(3)} mN
                </span>
              </div>
            </div>

            {/* Stokes Validity Alert */}
            <div className={`p-2.5 rounded-lg border flex items-start gap-2 ${
              isStokesValid
                ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                : 'bg-amber-950/20 border-amber-500/30 text-amber-300'
            }`}>
              {isStokesValid ? (
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              )}
              <div className="text-[11px] font-sans leading-relaxed">
                <strong>{isStokesValid ? 'Stokes Creeping Flow Regime (Re < 1.0):' : 'Inertial Corrections Required (Re > 1.0):'}</strong>{' '}
                {isStokesValid
                  ? `Re = ${reynoldsNumber.toFixed(3)} < 1.0. Viscous shearing dominates over fluid inertia. Stokes' law (F_v = 6πηrv) is an excellent creeping-flow approximation whose theoretical accuracy approaches exactness as Re → 0.`
                  : `Re = ${reynoldsNumber.toFixed(1)} > 1.0. Inertial fluid forces and wake vorticity become significant (Oseen/transition regime); actual drag is higher and terminal velocity will be lower than the linear Stokes prediction.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
