import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, Compass, Activity, Sliders } from 'lucide-react';

export const MagneticDipoleLab: React.FC = () => {
  const [dipoleMomentMu, setDipoleMomentMu] = useState<number>(3.0); // A*m^2
  const [fieldB, setFieldB] = useState<number>(0.6); // Tesla
  const [angleDeg, setAngleDeg] = useState<number>(45); // degrees

  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const cosTheta = Math.cos(thetaRad);

  // Torque tau = mu * B * sin(theta)
  const torque = dipoleMomentMu * fieldB * sinTheta;
  // Potential Energy U = -mu * B * cos(theta)
  const potentialEnergy = -dipoleMomentMu * fieldB * cosTheta;
  // Maximum Energy Barrier = 2 * mu * B
  const energyBarrier = 2 * dipoleMomentMu * fieldB;

  const handleReset = () => {
    setDipoleMomentMu(3.0);
    setFieldB(0.6);
    setAngleDeg(45);
  };

  // Generate energy curve data points from 0 to 360 deg
  const curvePoints: { deg: number; normU: number }[] = [];
  for (let d = 0; d <= 360; d += 10) {
    const r = (d * Math.PI) / 180;
    // -cos(r): goes from -1 (at 0) to +1 (at 180) to -1 (at 360)
    curvePoints.push({ deg: d, normU: -Math.cos(r) });
  }

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <Compass className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 09</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Magnetic Dipole Potential Energy & Stability Simulator
          </h3>
          <p className="text-xs text-slate-300">
            Orient a magnetic dipole needle in uniform field lines. Map the sinusoidal energy well and examine stable vs unstable equilibrium barriers.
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
          {/* Dipole Moment Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Dipole Moment (<InlineMath math="\mu" />):</span>
              <span className="font-mono text-amber-300 font-bold">{dipoleMomentMu.toFixed(1)} A·m²</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="10.0"
              step="0.5"
              value={dipoleMomentMu}
              onChange={(e) => setDipoleMomentMu(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Magnetic Field Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Magnetic Field (<InlineMath math="B" />):</span>
              <span className="font-mono text-amber-300 font-bold">{fieldB.toFixed(1)} T</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={fieldB}
              onChange={(e) => setFieldB(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Orientation Angle Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Orientation Angle (<InlineMath math="\theta" />):</span>
              <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 font-mono">
              <span>0° (Stable Well)</span>
              <span>180° (Unstable Peak)</span>
              <span>360°</span>
            </div>
          </div>

          {/* Quick Snap Buttons */}
          <div className="pt-2">
            <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
              Quick Orientation Presets:
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setAngleDeg(0)}
                className="py-1.5 px-2 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold cursor-pointer"
              >
                0° Stable
              </button>
              <button
                onClick={() => setAngleDeg(90)}
                className="py-1.5 px-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold cursor-pointer"
              >
                90° Max τ
              </button>
              <button
                onClick={() => setAngleDeg(180)}
                className="py-1.5 px-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[11px] font-bold cursor-pointer"
              >
                180° Unstable
              </button>
            </div>
          </div>
        </div>

        {/* Visualizer & Potential Well Curve (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Potential Energy Well U(θ) = −μB cos(θ)</span>
              <span className="text-amber-400 font-bold font-mono">
                {angleDeg === 0 ? 'Minimum Energy Well' : angleDeg === 180 ? 'Barrier Energy Peak' : 'Intermediate State'}
              </span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 340 210" className="w-full max-w-[360px] h-52">
              {/* Energy Curve Axis */}
              <line x1="30" y1="110" x2="310" y2="110" stroke="#334155" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="30" y1="20" x2="30" y2="200" stroke="#475569" strokeWidth="1.5" />
              <text x="312" y="114" fill="#94a3b8" fontSize="8" fontFamily="monospace">θ</text>
              <text x="12" y="25" fill="#94a3b8" fontSize="8" fontFamily="monospace">U(θ)</text>

              {/* Energy Curve Polyline */}
              {(() => {
                const points = curvePoints
                  .map((pt) => {
                    // x maps 0..360 deg to 30..310 px
                    const sx = 30 + (pt.deg / 360) * 280;
                    // normU is in [-1, +1]. -1 is bottom (y=170), +1 is top (y=40)
                    const sy = 110 - pt.normU * 65;
                    return `${sx.toFixed(1)},${sy.toFixed(1)}`;
                  })
                  .join(' ');

                return (
                  <polyline
                    fill="none"
                    stroke="#a78bfa"
                    strokeWidth="2.5"
                    points={points}
                  />
                );
              })()}

              {/* Stable Wells Indicators */}
              <circle cx="30" cy="175" r="4" fill="#34d399" />
              <text x="35" y="195" fill="#34d399" fontSize="8" fontFamily="monospace">0° (Stable)</text>

              <circle cx="310" cy="175" r="4" fill="#34d399" />
              <text x="270" y="195" fill="#34d399" fontSize="8" fontFamily="monospace">360° (Stable)</text>

              {/* Unstable Peak Indicator */}
              <circle cx="170" cy="45" r="4" fill="#f43f5e" />
              <text x="145" y="38" fill="#f43f5e" fontSize="8" fontFamily="monospace">180° (Unstable)</text>

              {/* Current Tracking Position on Curve */}
              {(() => {
                const curX = 30 + (angleDeg / 360) * 280;
                const curY = 110 - (-cosTheta) * 65;

                return (
                  <g>
                    {/* Vertical drop marker */}
                    <line x1={curX} y1={curY} x2={curX} y2="110" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="2 2" />
                    <circle cx={curX} cy={curY} r="6" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
                    <text x={curX - 10} y={curY - 10} fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {potentialEnergy.toFixed(2)} J
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Barrier Note */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Flipping Energy Barrier (0° → 180°): <strong className="text-amber-400 font-mono">ΔU = 2μB = {energyBarrier.toFixed(2)} J</strong>
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                τ = {torque.toFixed(2)} N·m
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Potential Energy (U)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {potentialEnergy.toFixed(2)} J
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Restoring Torque</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {torque.toFixed(2)} N·m
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Well Depth (−μB)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                {(-dipoleMomentMu * fieldB).toFixed(2)} J
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Peak Height (+μB)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-rose-400">
                {(dipoleMomentMu * fieldB).toFixed(2)} J
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
