import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Activity, Disc, Layers } from 'lucide-react';

interface ParticleSpec {
  name: string;
  symbol: string;
  massKg: number; // kg
  chargeC: number; // C
  chargeSign: number;
  color: string;
}

const PARTICLES: ParticleSpec[] = [
  { name: 'Proton', symbol: 'p⁺', massKg: 1.6726e-27, chargeC: 1.602e-19, chargeSign: 1, color: '#f43f5e' },
  { name: 'Alpha Particle', symbol: 'α²⁺', massKg: 6.644e-27, chargeC: 3.204e-19, chargeSign: 1, color: '#fb923c' },
  { name: 'Deuteron', symbol: 'd⁺', massKg: 3.343e-27, chargeC: 1.602e-19, chargeSign: 1, color: '#38bdf8' },
  { name: 'Electron', symbol: 'e⁻', massKg: 9.109e-31, chargeC: 1.602e-19, chargeSign: -1, color: '#22d3ee' }
];

export const ChargedParticleTrajectoryLab: React.FC = () => {
  const [selectedParticleIndex, setSelectedParticleIndex] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(4); // in 10^5 m/s
  const [fieldB, setFieldB] = useState<number>(0.5); // Tesla
  const [angleDeg, setAngleDeg] = useState<number>(90); // degrees

  const particle = PARTICLES[selectedParticleIndex];
  const vSI = speedMultiplier * 1e5; // m/s
  const thetaRad = (angleDeg * Math.PI) / 180;
  const vPerp = vSI * Math.sin(thetaRad);
  const vParallel = vSI * Math.cos(thetaRad);

  // Exact physics calculations
  const radiusMeters = vPerp > 0 ? (particle.massKg * vPerp) / (particle.chargeC * fieldB) : 0;
  const cyclotronFreqHz = (particle.chargeC * fieldB) / (2 * Math.PI * particle.massKg);
  const timePeriodSec = 1 / cyclotronFreqHz;
  const pitchMeters = vParallel * timePeriodSec;

  const handleReset = () => {
    setSelectedParticleIndex(0);
    setSpeedMultiplier(4);
    setFieldB(0.5);
    setAngleDeg(90);
  };

  // Helper for scientific notation display
  const formatSci = (num: number, unit: string) => {
    if (num === 0) return `0 ${unit}`;
    if (num >= 0.01 && num <= 999) return `${num.toFixed(2)} ${unit}`;
    return `${num.toExponential(2)} ${unit}`;
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <Activity className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 02</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Charged Particle Trajectory & Cyclotron Dynamics
          </h3>
          <p className="text-xs text-slate-300">
            Simulate circular and helical orbits in uniform magnetic fields. Compare electrons, protons, and ions to discover the isochronous property of cyclotron periods.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-white/5">
          {/* Particle Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Select Particle Species:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PARTICLES.map((p, idx) => (
                <button
                  key={p.name}
                  onClick={() => setSelectedParticleIndex(idx)}
                  className={`py-2 px-2.5 rounded-lg text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                    selectedParticleIndex === idx
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-850'
                  }`}
                >
                  <span>{p.name}</span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/5">
                    {p.symbol}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Speed Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Particle Speed (<InlineMath math="v" />):</span>
              <span className="font-mono text-amber-300 font-bold">{speedMultiplier} × 10⁵ m/s</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="0.5"
              value={speedMultiplier}
              onChange={(e) => setSpeedMultiplier(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Magnetic Field Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Magnetic Field (<InlineMath math="B" />):</span>
              <span className="font-mono text-amber-300 font-bold">{fieldB.toFixed(2)} T</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.05"
              value={fieldB}
              onChange={(e) => setFieldB(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Angle Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Entry Angle relative to <InlineMath math="\vec{B}" /> (<InlineMath math="\theta" />):</span>
              <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="90"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 font-mono">
              <span>0° (Straight line)</span>
              <span>45° (Helix)</span>
              <span>90° (Pure circle)</span>
            </div>
          </div>
        </div>

        {/* Visualizer & Trajectory Graphic (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Trajectory Visualizer ({angleDeg === 90 ? 'Circular Orbit' : angleDeg === 0 ? 'Collinear Drift' : 'Helical Spiral'})</span>
              <span className="text-amber-400 font-bold">B into page (⨂)</span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 340 210" className="w-full max-w-[360px] h-52">
              {/* Background Uniform Magnetic Field Symbols (crosses for into page) */}
              {[30, 80, 130, 180, 230, 280, 320].map((x) =>
                [30, 75, 120, 165, 195].map((y) => (
                  <g key={`${x}-${y}`} opacity="0.18">
                    <circle cx={x} cy={y} r="5" fill="none" stroke="#a78bfa" strokeWidth="0.8" />
                    <line x1={x - 3} y1={y - 3} x2={x + 3} y2={y + 3} stroke="#a78bfa" strokeWidth="0.8" />
                    <line x1={x - 3} y1={y + 3} x2={x + 3} y2={y - 3} stroke="#a78bfa" strokeWidth="0.8" />
                  </g>
                ))
              )}

              {/* Render Trajectory */}
              {angleDeg === 90 ? (
                /* Pure Circular Motion */
                <g>
                  {/* Circular Orbit Path */}
                  <circle
                    cx="170"
                    cy="110"
                    r="55"
                    fill="none"
                    stroke={particle.color}
                    strokeWidth="2.5"
                    strokeDasharray="4 2"
                  />
                  {/* Central Radius Indicator */}
                  <line x1="170" y1="110" x2="225" y2="110" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="2 2" />
                  <text x="188" y="104" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    r
                  </text>
                  {/* Orbiting Particle */}
                  <circle cx="225" cy="110" r="7" fill={particle.color} stroke="#ffffff" strokeWidth="1.5" />
                  {/* Centripetal Force Vector inward */}
                  <line x1="225" y1="110" x2="195" y2="110" stroke="#34d399" strokeWidth="2" />
                  <polygon points="195,110 200,107 200,113" fill="#34d399" />
                  <text x="200" y="125" fill="#34d399" fontSize="9" fontFamily="monospace" fontWeight="bold">
                    F_c
                  </text>
                  {/* Tangential Velocity Vector */}
                  <line
                    x1="225"
                    y1="110"
                    x2="225"
                    y2={particle.chargeSign > 0 ? "70" : "150"}
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <polygon
                    points={particle.chargeSign > 0 ? "225,70 222,76 228,76" : "225,150 222,144 228,144"}
                    fill="#38bdf8"
                  />
                  <text
                    x="232"
                    y={particle.chargeSign > 0 ? "75" : "145"}
                    fill="#38bdf8"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    v_⊥
                  </text>
                  <text x="170" y="115" textAnchor="middle" fill="#ffffff" opacity="0.6" fontSize="9" fontFamily="monospace">
                    {particle.chargeSign > 0 ? '↺ CCW (Positive)' : '↻ CW (Negative)'}
                  </text>
                </g>
              ) : angleDeg === 0 ? (
                /* Pure Straight Line */
                <g>
                  <line x1="30" y1="110" x2="310" y2="110" stroke={particle.color} strokeWidth="2.5" />
                  <circle cx="270" cy="110" r="7" fill={particle.color} stroke="#ffffff" strokeWidth="1.5" />
                  <line x1="270" y1="110" x2="305" y2="110" stroke="#38bdf8" strokeWidth="2" />
                  <polygon points="305,110 299,107 299,113" fill="#38bdf8" />
                  <text x="280" y="100" fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    v_∥ (F_B = 0)
                  </text>
                  <text x="170" y="130" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                    Collinear Motion: No Centripetal Deflection
                  </text>
                </g>
              ) : (
                /* Helical Spiral */
                <g>
                  <path
                    d="M 40 110 Q 55 70, 70 110 T 100 110 T 130 110 T 160 110 T 190 110 T 220 110 T 250 110 T 280 110"
                    fill="none"
                    stroke={particle.color}
                    strokeWidth="2.5"
                  />
                  {/* Pitch Indicator */}
                  <line x1="130" y1="65" x2="160" y2="65" stroke="#fbbf24" strokeWidth="1.5" />
                  <line x1="130" y1="60" x2="130" y2="70" stroke="#fbbf24" strokeWidth="1.5" />
                  <line x1="160" y1="60" x2="160" y2="70" stroke="#fbbf24" strokeWidth="1.5" />
                  <text x="145" y="58" textAnchor="middle" fill="#fbbf24" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    Pitch p
                  </text>
                  <circle cx="280" cy="110" r="7" fill={particle.color} stroke="#ffffff" strokeWidth="1.5" />
                  <text x="170" y="145" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                    Helical Path = Circular Orbit + Uniform Axial Drift
                  </text>
                </g>
              )}
            </svg>

            {/* Dynamics Description */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex flex-wrap items-center justify-between text-xs gap-2">
              <span className="text-slate-300">
                Species: <strong style={{ color: particle.color }}>{particle.name} ({particle.symbol})</strong>
              </span>
              <span className="text-amber-400 font-mono text-[11px]">
                v_⊥ = {(vPerp / 1e5).toFixed(2)} × 10⁵ m/s | v_∥ = {(vParallel / 1e5).toFixed(2)} × 10⁵ m/s
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Orbital Radius (r)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {formatSci(radiusMeters, 'm')}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Cyclotron Frequency</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {formatSci(cyclotronFreqHz, 'Hz')}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Time Period (T)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                {formatSci(timePeriodSec, 's')}
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Helical Pitch (p)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-purple-400">
                {formatSci(pitchMeters, 'm')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
