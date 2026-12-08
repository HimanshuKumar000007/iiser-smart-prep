import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function CommonForcesLabWidget() {
  const [theta, setTheta] = useState(25); // ramp angle deg
  const [mass, setMass] = useState(4.0); // kg
  const [muS, setMuS] = useState(0.40); // static friction coeff
  const [muK, setMuK] = useState(0.30); // kinetic friction coeff

  const g = 9.80;
  const rad = (theta * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);

  const w = mass * g;
  const wParallel = w * sin; // downhill driving force
  const wPerp = w * cos; // perpendicular force
  const n = wPerp; // normal force

  const maxStaticFriction = muS * n;
  const kineticFriction = muK * n;
  const angleOfRepose = (Math.atan(muS) * 180) / Math.PI;

  const isSliding = wParallel > maxStaticFriction;
  const actualFriction = isSliding ? kineticFriction : wParallel;
  const netDownhillForce = isSliding ? wParallel - kineticFriction : 0;
  const accel = netDownhillForce / mass;

  const handleReset = () => {
    setTheta(25);
    setMass(4.0);
    setMuS(0.40);
    setMuK(0.30);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Incline Mechanics Lab
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Normal Reaction, Static vs Kinetic Friction & Repose
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-heading font-medium transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Lab</span>
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-72 sm:h-80 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 300" className="w-full h-full select-none">
          {/* Ground Base */}
          <line x1="40" y1="240" x2="460" y2="240" stroke="#334155" strokeWidth="2.5" />

          {/* Incline Wedge */}
          {(() => {
            const startX = 60;
            const endX = 400;
            const groundY = 240;
            const rampLength = endX - startX;
            const topY = groundY - rampLength * Math.tan(rad);

            // Block position on ramp
            const blockFrac = 0.55;
            const blockX = startX + rampLength * blockFrac;
            const blockY = groundY - rampLength * (1 - blockFrac) * Math.tan(rad);

            return (
              <g>
                {/* Wedge Outline */}
                <polygon
                  points={`${startX},${groundY} ${endX},${groundY} ${startX},${Math.max(40, topY)}`}
                  fill="rgba(99, 102, 241, 0.08)"
                  stroke="#6366f1"
                  strokeWidth="2"
                />

                {/* Incline Angle Arc */}
                <text x={endX - 60} y={groundY - 10} fill="#a78bfa" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  θ = {theta}°
                </text>

                {/* Rotated Block & FBD Group */}
                <g transform={`translate(${blockX}, ${blockY}) rotate(${theta})`}>
                  {/* Block */}
                  <rect
                    x="-35"
                    y="-45"
                    width="70"
                    height="45"
                    rx="6"
                    fill="#1e1b4b"
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />
                  <text x="0" y="-22" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    {mass.toFixed(1)} kg
                  </text>

                  {/* Normal Force Arrow (Perpendicular Upward) */}
                  <line x1="0" y1="-22" x2="0" y2="-95" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" />
                  <text x="5" y="-95" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    N = {n.toFixed(1)} N
                  </text>

                  {/* Friction Force Arrow (Uphill along surface) */}
                  <line x1="0" y1="-22" x2="-65" y2="-22" stroke="#f43f5e" strokeWidth="2.5" markerEnd="url(#arrow-rose)" />
                  <text x="-70" y="-28" fill="#f43f5e" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="end">
                    f = {actualFriction.toFixed(1)} N
                  </text>

                  {/* Downhill Gravity Component */}
                  <line x1="0" y1="-22" x2="65" y2="-22" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow-amber)" />
                  <text x="70" y="-28" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    W_∥ = {wParallel.toFixed(1)} N
                  </text>
                </g>
              </g>
            );
          })()}

          <defs>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
            </marker>
            <marker id="arrow-rose" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f43f5e" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>
        </svg>

        {/* Dynamic Status Overlay */}
        <div className="absolute top-3 left-3 bg-[#080C1F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                isSliding
                  ? 'bg-rose-400 animate-ping'
                  : Math.abs(theta - angleOfRepose) <= 0.6
                  ? 'bg-amber-400'
                  : 'bg-emerald-400'
              }`}
            />
            <span className="font-bold text-white">
              {isSliding
                ? 'SLIDING DOWNWARD (Kinetic Friction)'
                : Math.abs(theta - angleOfRepose) <= 0.6
                ? 'IMPENDING SLIP (Limiting Static Friction)'
                : 'STATIC EQUILIBRIUM (At Rest)'}
            </span>
          </div>
          <div className="text-[11px] text-white/70">
            Angle of Repose: <span className="text-amber-300 font-bold">{angleOfRepose.toFixed(1)}°</span> (θ = {theta}°)
          </div>
          <div className="text-[11px] text-cyan-300">
            N = {n.toFixed(1)} N | W_∥ = {wParallel.toFixed(1)} N | f_(s,max) = {maxStaticFriction.toFixed(1)} N
          </div>
          <div className="text-[11px] text-purple-300">
            μ_s = {muS.toFixed(2)} | μ_k = {muK.toFixed(2)} | Actual Friction f = {actualFriction.toFixed(1)} N
          </div>
          {isSliding && (
            <div className="text-[11px] text-rose-300 font-bold pt-0.5">
              a = g(sin θ - μ_k cos θ) = {accel.toFixed(2)} m/s² (Downhill)
            </div>
          )}
        </div>
      </div>

      {/* Control Sliders (4 Parameters) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Incline Angle (θ):</span>
            <span className="font-mono font-bold text-white">{theta}°</span>
          </div>
          <input
            type="range"
            min="5"
            max="60"
            step="1"
            value={theta}
            onChange={(e) => setTheta(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-cyan-300">Static Friction (μ_s):</span>
            <span className="font-mono font-bold text-white">{muS.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.10"
            max="0.80"
            step="0.05"
            value={muS}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setMuS(val);
              if (muK > val) setMuK(val);
            }}
            className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-emerald-300">Kinetic Friction (μ_k):</span>
            <span className="font-mono font-bold text-white">{muK.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max={muS}
            step="0.05"
            value={muK}
            onChange={(e) => setMuK(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <span className="text-[10px] text-white/40 font-mono block">Enforcing μ_k ≤ μ_s</span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Mass (m):</span>
            <span className="font-mono font-bold text-white">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="15.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
