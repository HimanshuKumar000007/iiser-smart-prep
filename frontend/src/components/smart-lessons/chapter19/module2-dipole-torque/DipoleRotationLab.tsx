import React, { useState, useMemo } from 'react';
import { Gauge, RotateCw, Activity, ArrowUpRight, Zap, CheckCircle2 } from 'lucide-react';

export const DipoleRotationLab: React.FC = () => {
  // Dipole moment m in A*m^2
  const [moment, setMoment] = useState<number>(2.0);
  // External magnetic field B in Tesla
  const [fieldB, setFieldB] = useState<number>(0.5);
  // Angle theta in degrees (0 to 360)
  const [thetaDeg, setThetaDeg] = useState<number>(45);

  const rad = (thetaDeg * Math.PI) / 180;

  // Calculations
  const { torque, potentialEnergy, stateLabel, stateBadgeColor } = useMemo(() => {
    // Torque tau = m * B * sin(theta)
    const tau = moment * fieldB * Math.sin(rad);
    // Potential Energy U = - m * B * cos(theta)
    const U = -moment * fieldB * Math.cos(rad);

    let label = 'General Orientation';
    let badge = 'bg-blue-500/10 text-blue-400 border-blue-500/30';

    const normalizedDeg = ((thetaDeg % 360) + 360) % 360;

    if (Math.abs(normalizedDeg) < 2 || Math.abs(normalizedDeg - 360) < 2) {
      label = 'Stable Equilibrium (Minimum Energy)';
      badge = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    } else if (Math.abs(normalizedDeg - 180) < 2) {
      label = 'Unstable Equilibrium (Maximum Energy)';
      badge = 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    } else if (Math.abs(normalizedDeg - 90) < 2 || Math.abs(normalizedDeg - 270) < 2) {
      label = 'Maximum Restoring Torque';
      badge = 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    }

    return {
      torque: tau,
      potentialEnergy: U,
      stateLabel: label,
      stateBadgeColor: badge
    };
  }, [moment, fieldB, rad, thetaDeg]);

  // Rotational coordinates for needle in SVG
  const needleLength = 70;
  const mx = Math.cos(rad) * needleLength;
  const my = -Math.sin(rad) * needleLength; // Invert SVG y

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Dipole Torque & Potential Energy Laboratory
            </h3>
            <p className="text-xs text-slate-400">
              Rotate the magnetic dipole in a uniform external field <span className="font-mono">\vec&#123;B&#125;</span> to investigate equilibrium states and mechanical work.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {[0, 90, 180, 270].map((quickAngle) => (
            <button
              key={quickAngle}
              onClick={() => setThetaDeg(quickAngle)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border transition cursor-pointer ${
                thetaDeg === quickAngle
                  ? 'bg-amber-500 text-black border-amber-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {quickAngle}&deg;
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* SVG Canvas */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-4 relative overflow-hidden flex flex-col items-center justify-center select-none">
          <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
            Uniform External Field \vec&#123;B&#125; directed along +x axis
          </span>

          <svg viewBox="-120 -100 240 200" className="w-full h-64 sm:h-72">
            <defs>
              <marker
                id="bFieldArrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="4"
                markerHeight="4"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker
                id="momentArrow"
                viewBox="0 0 10 10"
                refX="7"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
            </defs>

            {/* Background uniform field lines (horizontal cyan lines) */}
            {[-70, -35, 0, 35, 70].map((y) => (
              <g key={`bline-${y}`} opacity={0.4}>
                <line
                  x1={-110}
                  y1={y}
                  x2={100}
                  y2={y}
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                  markerEnd="url(#bFieldArrow)"
                />
              </g>
            ))}

            {/* Angle arc */}
            <circle
              r={30}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="1"
              strokeDasharray="2 2"
              opacity={0.4}
            />

            {/* Center Pivot Point */}
            <circle cx={0} cy={0} r={5} fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Dipole Body */}
            <g>
              {/* Dipole rod */}
              <line
                x1={-mx}
                y1={-my}
                x2={mx}
                y2={my}
                stroke="#64748b"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* South Pole End */}
              <circle cx={-mx} cy={-my} r={8} fill="#3b82f6" stroke="#93c5fd" strokeWidth="1.2" />
              <text
                x={-mx}
                y={-my + 3}
                fill="#ffffff"
                fontSize="9"
                fontWeight="bold"
                textAnchor="middle"
              >
                S
              </text>

              {/* North Pole End */}
              <circle cx={mx} cy={my} r={8} fill="#ef4444" stroke="#fca5a5" strokeWidth="1.2" />
              <text
                x={mx}
                y={my + 3}
                fill="#ffffff"
                fontSize="9"
                fontWeight="bold"
                textAnchor="middle"
              >
                N
              </text>

              {/* Dipole Moment Vector Arrow from S to N */}
              <line
                x1={-mx * 0.4}
                y1={-my * 0.4}
                x2={mx * 1.35}
                y2={my * 1.35}
                stroke="#fbbf24"
                strokeWidth="2.5"
                markerEnd="url(#momentArrow)"
              />
              <text
                x={mx * 1.45}
                y={my * 1.45}
                fill="#fbbf24"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                \vec&#123;m&#125;
              </text>
            </g>

            {/* Restoring Torque Indicator Curved Arrow */}
            {Math.abs(torque) > 0.05 && (
              <path
                d={
                  torque > 0
                    ? 'M 25,-40 A 45 45 0 0 1 45, -5'
                    : 'M 45,5 A 45 45 0 0 1 25, 40'
                }
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            )}
          </svg>
        </div>

        {/* Telemetry & Sliders */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Dynamical Telemetry
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${stateBadgeColor}`}>
                {stateLabel}
              </span>
            </div>

            {/* Readouts */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>Angle with Field (&theta;):</span>
                <span className="font-mono font-bold text-cyan-400">{thetaDeg}&deg; ({(rad).toFixed(2)} rad)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Torque magnitude (&tau;):</span>
                <span className="font-mono font-bold text-amber-400">
                  {Math.abs(torque).toFixed(3)} N&middot;m
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Potential Energy (U):</span>
                <span className={`font-mono font-bold ${potentialEnergy < 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {potentialEnergy.toFixed(3)} J
                </span>
              </div>
            </div>

            {/* Slider 1: Angle */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Rotation Angle (&theta;):</span>
                <span className="font-mono text-amber-400 font-bold">{thetaDeg}&deg;</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                step="1"
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Slider 2: External Field B */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>External Field (B):</span>
                <span className="font-mono text-cyan-400 font-bold">{fieldB.toFixed(2)} T</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="2.0"
                step="0.05"
                value={fieldB}
                onChange={(e) => setFieldB(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Slider 3: Dipole Moment m */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Dipole Moment (m):</span>
                <span className="font-mono text-amber-300 font-bold">{moment.toFixed(1)} A&middot;m&sup2;</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={moment}
                onChange={(e) => setMoment(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 leading-relaxed space-y-1">
            <span className="font-bold text-white block">Equilibrium Analysis:</span>
            <p>
              &bull; At <span className="text-emerald-400 font-mono">&theta; = 0&deg;</span>: <span className="font-mono">U = -mB</span> (Global minimum). Stable against small angular perturbations.
            </p>
            <p>
              &bull; At <span className="text-rose-400 font-mono">&theta; = 180&deg;</span>: <span className="font-mono">U = +mB</span> (Global maximum). Unstable equilibrium.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
