import React, { useState, useEffect } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Play, Pause, Zap, Target, Sliders, Info, ShieldAlert } from 'lucide-react';

interface TargetElement {
  name: string;
  symbol: string;
  z: number;
  color: string;
}

const TARGETS: TargetElement[] = [
  { name: 'Gold', symbol: 'Au', z: 79, color: '#f59e0b' },
  { name: 'Silver', symbol: 'Ag', z: 47, color: '#94a3b8' },
  { name: 'Copper', symbol: 'Cu', z: 29, color: '#f97316' },
  { name: 'Aluminum', symbol: 'Al', z: 13, color: '#38bdf8' },
];

export const RutherfordLab: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [targetIdx, setTargetIdx] = useState<number>(0);
  const [kineticEnergyMev, setKineticEnergyMev] = useState<number>(5.5); // MeV
  const [impactParamFm, setImpactParamFm] = useState<number>(15); // fm (10^-15 m)
  const [simProgress, setSimProgress] = useState<number>(0);

  const target = TARGETS[targetIdx];

  // Physics calculations:
  // e^2 / (4 * pi * eps0) = 1.44 MeV * fm
  // 2 * Z * e^2 / (4 * pi * eps0) = 2 * Z * 1.44 MeV * fm
  const factorMevFm = 2 * target.z * 1.43996; // in MeV * fm
  const rMinHeadOnFm = factorMevFm / kineticEnergyMev; // fm

  // Scattering angle theta from impact parameter b:
  // b = (1/(4*pi*eps0)) * (Z*e^2 / K) * cot(theta/2)
  // For alpha (+2e): b = (factorMevFm / (2 * K)) * cot(theta/2) = (rMinHeadOnFm / 2) * cot(theta/2)
  // cot(theta/2) = 2 * b / rMinHeadOnFm
  // tan(theta/2) = rMinHeadOnFm / (2 * b)
  let thetaDeg = 180;
  if (impactParamFm > 0.05) {
    const tanHalfTheta = rMinHeadOnFm / (2 * impactParamFm);
    const halfThetaRad = Math.atan(tanHalfTheta);
    thetaDeg = (2 * halfThetaRad * 180) / Math.PI;
  }

  // Distance of closest approach at this impact parameter b:
  // r_closest = (rMinHeadOnFm / 2) * (1 + 1 / sin(theta/2))
  const halfThetaRad = (thetaDeg * Math.PI) / 360;
  const sinHalfTheta = Math.sin(halfThetaRad) || 0.001;
  const rClosestFm = (rMinHeadOnFm / 2) * (1 + 1 / sinHalfTheta);

  // Rutherford scattering cross section relative factor: 1 / sin^4(theta/2)
  const rutherfordFactor = 1 / Math.pow(Math.max(0.01, sinHalfTheta), 4);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSimProgress((p) => (p >= 1 ? 0 : p + 0.025));
    }, 35);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const resetAll = () => {
    setTargetIdx(0);
    setKineticEnergyMev(5.5);
    setImpactParamFm(15);
    setSimProgress(0);
    setIsPlaying(true);
  };

  // Trajectory generation in SVG coordinates:
  // Nucleus is at (cx = 320, cy = 130)
  // Incoming alpha particle starts at x = 40, y = 130 - b_px
  const cx = 320;
  const cy = 130;
  const bPx = impactParamFm * 2.2; // scaling factor fm to pixels

  // Approximate hyperbolic trajectory path
  const numSteps = 60;
  const pathPoints: { x: number; y: number }[] = [];

  for (let i = 0; i <= numSteps; i++) {
    const t = (i / numSteps) * 2 - 1; // from -1 to +1
    let x = 0;
    let y = 0;

    if (t < 0) {
      // Approach
      const approachFrac = t + 1; // 0 to 1
      x = 40 + approachFrac * (cx - 40 - Math.max(10, rClosestFm * 1.5));
      // Deflects upwards as it nears
      const infl = Math.pow(approachFrac, 3);
      y = cy - bPx - infl * (thetaDeg > 90 ? 25 : 10);
    } else {
      // Recession along scattering angle
      const recFrac = t; // 0 to 1
      const rad = (thetaDeg * Math.PI) / 180;
      const dist = recFrac * 220;
      // scattering angle theta measured from incident x-axis direction
      x = cx - Math.cos(rad) * dist * 0.8;
      y = cy - bPx - Math.sin(rad) * dist * 0.9;
    }
    pathPoints.push({ x, y });
  }

  const currentIdx = Math.min(numSteps, Math.floor(simProgress * numSteps));
  const currentPos = pathPoints[currentIdx] || pathPoints[0];

  const svgPathD = pathPoints
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  return (
    <div className="my-8 rounded-2xl border border-sky-500/30 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold tracking-wider text-amber-400 uppercase">
              Simulation 26.01
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Rutherford Hyperbolic Orbit Engine
            </span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white">
            Rutherford Alpha-Particle Coulomb Scattering Laboratory
          </h3>
          <p className="text-xs text-slate-400">
            Simulate classical inverse-square central force trajectories, calculate distances of closest approach, and measure scattering angles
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

      {/* Main Grid: Visualizer + Controls */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* SVG Scattering Canvas (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950 p-3 flex flex-col justify-between">
          <div className="relative w-full overflow-hidden">
            <svg viewBox="0 0 520 260" className="w-full h-auto select-none">
              <defs>
                <radialGradient id="nuclearGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="1" />
                  <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>

              {/* Grid / coordinate lines */}
              <line x1="20" y1={cy} x2="500" y2={cy} stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />
              <line x1={cx} y1="20" x2={cx} y2="240" stroke="#1e293b" strokeWidth="1" strokeDasharray="3,3" />

              {/* Nucleus at (cx, cy) */}
              <circle cx={cx} cy={cy} r="28" fill="url(#nuclearGlow)" />
              <circle cx={cx} cy={cy} r="9" fill={target.color} stroke="#ffffff" strokeWidth="1.5" />
              <text x={cx} y={cy + 3} fill="#000000" fontSize="8" fontWeight="bold" textAnchor="middle">
                +{target.z}e
              </text>
              <text x={cx} y={cy + 22} fill={target.color} fontSize="9" fontWeight="bold" textAnchor="middle">
                {target.name} Nucleus
              </text>

              {/* Head-on minimum radius circle (r_min) */}
              <circle
                cx={cx}
                cy={cy}
                r={Math.max(12, rMinHeadOnFm * 1.5)}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="0.8"
                strokeDasharray="2,2"
                opacity="0.4"
              />

              {/* Impact parameter dashed line & annotation */}
              <line x1="40" y1={cy - bPx} x2={cx} y2={cy - bPx} stroke="#38bdf8" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
              <line x1="80" y1={cy} x2="80" y2={cy - bPx} stroke="#38bdf8" strokeWidth="1.2" />
              <text x="85" y={cy - bPx / 2 + 3} fill="#38bdf8" fontSize="8.5" fontFamily="monospace">
                b = {impactParamFm} fm
              </text>

              {/* Incident beam axis */}
              <text x="45" y={cy - 6} fill="#64748b" fontSize="8" fontFamily="monospace">
                Centerline Axis
              </text>

              {/* Full Trajectory Path */}
              <path d={svgPathD} fill="none" stroke="#ef4444" strokeWidth="2.2" opacity="0.75" />

              {/* Moving Alpha Particle */}
              <circle cx={currentPos.x} cy={currentPos.y} r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
              <text x={currentPos.x} y={currentPos.y - 8} fill="#fca5a5" fontSize="7.5" textAnchor="middle" fontWeight="bold">
                α (+2e)
              </text>

              {/* Scattering Angle (θ) Arc and Labels */}
              {thetaDeg < 175 && (
                <g>
                  {/* Extension of incident line past nucleus */}
                  <line x1={cx} y1={cy - bPx} x2={cx + 90} y2={cy - bPx} stroke="#64748b" strokeWidth="1" strokeDasharray="3,2" />
                  <text x={cx + 85} y={cy - bPx - 10} fill="#f59e0b" fontSize="9" fontWeight="bold">
                    θ = {thetaDeg.toFixed(1)}°
                  </text>
                </g>
              )}

              {/* Head-on indicator if b is near 0 */}
              {impactParamFm < 2 && (
                <g>
                  <rect x="180" y="25" width="160" height="26" rx="4" fill="#450a0a" stroke="#ef4444" strokeWidth="1" />
                  <text x="260" y="42" fill="#fca5a5" fontSize="9" textAnchor="middle" fontWeight="bold">
                    Head-On Encounter (Rebound θ ≈ 180°)
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-slate-900 pt-2 text-[11px] text-slate-400">
            <span>
              Target: <strong className="text-white">{target.name} (Z = {target.z})</strong> • Closest Approach (b = 0):{' '}
              <span className="font-mono text-amber-400">{rMinHeadOnFm.toFixed(2)} fm</span>
            </span>
            <span className="font-mono text-sky-400">
              Scattering Angle: <strong className="text-white">{thetaDeg.toFixed(1)}°</strong>
            </span>
          </div>
        </div>

        {/* Controls Deck (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="space-y-4">
            {/* Target Element Selector */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Target Foil Element (Nuclear Charge Z)
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {TARGETS.map((t, idx) => (
                  <button
                    key={t.name}
                    onClick={() => setTargetIdx(idx)}
                    className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-all ${
                      targetIdx === idx
                        ? 'border border-amber-400 bg-amber-500/20 text-white shadow-sm'
                        : 'border border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{t.name}</span>
                      <span className="font-mono text-[10px] text-amber-400">Z = {t.z}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Kinetic Energy Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Alpha Kinetic Energy (K)</span>
                <span className="font-mono font-bold text-amber-400">{kineticEnergyMev.toFixed(1)} MeV</span>
              </div>
              <input
                type="range"
                min="3.0"
                max="10.0"
                step="0.1"
                value={kineticEnergyMev}
                onChange={(e) => setKineticEnergyMev(parseFloat(e.target.value))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>3.0 MeV (Slow)</span>
                <span>5.5 MeV (Geiger-Marsden)</span>
                <span>10.0 MeV (Fast)</span>
              </div>
            </div>

            {/* Impact Parameter Slider */}
            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">Impact Parameter (b)</span>
                <span className="font-mono font-bold text-sky-400">{impactParamFm} fm</span>
              </div>
              <input
                type="range"
                min="0"
                max="45"
                step="1"
                value={impactParamFm}
                onChange={(e) => setImpactParamFm(parseInt(e.target.value, 10))}
                className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>0 fm (Head-on)</span>
                <span>20 fm (Intermediate)</span>
                <span>45 fm (Glancing)</span>
              </div>
            </div>
          </div>

          {/* Telemetry Output Box */}
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1.5 text-xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Live Coulomb Dynamics Telemetry
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Head-on Closest Approach (r_min):</span>
              <span className="font-mono font-bold text-amber-400">{rMinHeadOnFm.toFixed(2)} fm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Effective Closest Approach:</span>
              <span className="font-mono font-bold text-emerald-400">{rClosestFm.toFixed(2)} fm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Scattering Deflection (θ):</span>
              <span className="font-mono font-bold text-sky-400">{thetaDeg.toFixed(1)}°</span>
            </div>
            <div className="flex justify-between pt-1 border-t border-slate-900">
              <span className="text-slate-400">Rutherford Factor 1/sin⁴(θ/2):</span>
              <span className="font-mono font-bold text-purple-400">
                {rutherfordFactor > 10000 ? '> 10⁴ (Backscatter)' : rutherfordFactor.toFixed(1)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RutherfordLab;
