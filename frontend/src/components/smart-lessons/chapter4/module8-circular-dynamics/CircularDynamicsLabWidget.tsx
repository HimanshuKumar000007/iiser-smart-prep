import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function CircularDynamicsLabWidget() {
  const [radius, setRadius] = useState(150); // m
  const [angle, setAngle] = useState(18); // deg
  const [speedKmh, setSpeedKmh] = useState(90); // km/h
  const [muS, setMuS] = useState(0.20); // static friction

  const g = 9.80;
  const speedMs = (speedKmh * 1000) / 3600; // m/s
  const rad = (angle * Math.PI) / 180;
  const tan = Math.tan(rad);

  // Rated design speed (frictionless banking):
  const vOptMs = Math.sqrt(radius * g * tan);
  const vOptKmh = (vOptMs * 3600) / 1000;

  // Max safe speed with friction:
  const denomMax = 1 - muS * tan;
  const hasFiniteVMax = denomMax > 0.001;
  const vMaxMs = hasFiniteVMax ? Math.sqrt((radius * g * (muS + tan)) / denomMax) : Infinity;
  const vMaxKmh = hasFiniteVMax ? (vMaxMs * 3600) / 1000 : Infinity;

  // Min safe speed with friction (when mu_s >= tan theta, v_min = 0):
  const numMin = tan - muS;
  const vMinMs = numMin > 0 ? Math.sqrt((radius * g * numMin) / (1 + muS * tan)) : 0;
  const vMinKmh = (vMinMs * 3600) / 1000;

  const isSkiddingOutward = hasFiniteVMax ? speedMs > vMaxMs : false;
  const isSlippingInward = speedMs < vMinMs;
  const isOptimal = Math.abs(speedMs - vOptMs) < 1.0;

  const handleReset = () => {
    setRadius(150);
    setAngle(18);
    setSpeedKmh(90);
    setMuS(0.20);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Road Engineering Lab
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Banked Road Dynamics & Safe Turning Speeds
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

      {/* SVG Cross-Section View */}
      <div className="relative w-full h-72 sm:h-80 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 300" className="w-full h-full select-none">
          {/* Horizontal Reference Line */}
          <line x1="50" y1="230" x2="450" y2="230" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />

          {/* Banked Road Ramp */}
          {(() => {
            const startX = 80;
            const groundY = 230;
            const roadWidth = 280;
            const rampEndX = startX + roadWidth * Math.cos(rad);
            const rampEndY = groundY - roadWidth * Math.sin(rad);

            // Car position at midpoint of banked ramp
            const carX = startX + (roadWidth * 0.5) * Math.cos(rad);
            const carY = groundY - (roadWidth * 0.5) * Math.sin(rad);

            return (
              <g>
                {/* Banked Road Slab */}
                <polygon
                  points={`${startX},${groundY} ${rampEndX},${rampEndY} ${rampEndX + 10 * Math.sin(rad)},${rampEndY + 10 * Math.cos(rad)} ${startX},${groundY + 10}`}
                  fill="#1e293b"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                />

                {/* Banking Angle Arc */}
                <text x={startX + 50} y={groundY - 8} fill="#a78bfa" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  θ = {angle}°
                </text>

                {/* Car Group on Banked Surface */}
                <g transform={`translate(${carX}, ${carY}) rotate(${-angle})`}>
                  {/* Car Chassis (Cross-Section) */}
                  <rect x="-35" y="-35" width="70" height="35" rx="6" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="2" />
                  <text x="0" y="-17" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    Vehicle
                  </text>

                  {/* Tires */}
                  <rect x="-32" y="0" width="16" height="8" rx="2" fill="#020617" stroke="#64748b" />
                  <rect x="16" y="0" width="16" height="8" rx="2" fill="#020617" stroke="#64748b" />

                  {/* Normal Force Vector (Perpendicular Upward from Ramp) */}
                  <line x1="0" y1="-17" x2="0" y2="-95" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" />
                  <text x="6" y="-90" fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace">
                    N
                  </text>

                  {/* Gravity Weight Vector (True Downward) - note unrotation needed */}
                </g>

                {/* Weight Arrow from Car Center (Straight Downward in Global Space) */}
                <line x1={carX} y1={carY - 17} x2={carX} y2={carY + 65} stroke="#ef4444" strokeWidth="2.5" markerEnd="url(#arrow-red)" />
                <text x={carX + 8} y={carY + 65} fill="#f87171" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  W = mg
                </text>

                {/* Inward Centripetal Acceleration Direction (Horizontal to Center of Turn) */}
                <line x1={carX} y1={carY - 17} x2={carX - 70} y2={carY - 17} stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="4 2" markerEnd="url(#arrow-amber)" />
                <text x={carX - 75} y={carY - 24} fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="end">
                  ΣF_radial = mv²/r (Inward)
                </text>
              </g>
            );
          })()}

          <defs>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#ef4444" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>
        </svg>

        {/* Dynamic Status Readout */}
        <div className="absolute top-3 right-3 bg-[#080C1F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-xs font-mono space-y-1 text-right">
          <div className="text-[10px] text-white/50 uppercase">Speed Limits for r = {radius} m:</div>
          <div className="text-cyan-300 font-bold">
            v_opt = {vOptKmh.toFixed(1)} km/h ({vOptMs.toFixed(1)} m/s)
          </div>
          <div className="text-emerald-400 font-bold">
            Safe Window: [{vMinKmh.toFixed(1)}, {hasFiniteVMax ? `${vMaxKmh.toFixed(1)} km/h` : 'No Upper Limit (∞)'}]
          </div>
          <div className="text-[11px] pt-1">
            {isOptimal && <span className="text-cyan-300 font-bold">✓ Optimum Speed: Zero Lateral Friction!</span>}
            {!isOptimal && !isSkiddingOutward && !isSlippingInward && (
              <span className="text-emerald-300 font-bold">✓ Safe Stable Turn within Friction Limits</span>
            )}
            {isSkiddingOutward && (
              <span className="text-rose-400 font-bold animate-pulse">⚠️ OUTWARD SKID! Speed exceeds friction threshold!</span>
            )}
            {isSlippingInward && (
              <span className="text-amber-400 font-bold animate-pulse">⚠️ INWARD SLIP! Vehicle slides down steep incline!</span>
            )}
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Radius (r):</span>
            <span className="font-mono font-bold text-amber-300">{radius} m</span>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={radius}
            onChange={(e) => setRadius(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Banking (θ):</span>
            <span className="font-mono font-bold text-purple-300">{angle}°</span>
          </div>
          <input
            type="range"
            min="5"
            max="40"
            step="1"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value, 10))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Friction (μ_s):</span>
            <span className="font-mono font-bold text-cyan-300">{muS.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.60"
            step="0.05"
            value={muS}
            onChange={(e) => setMuS(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Speed (v):</span>
            <span className="font-mono font-bold text-emerald-300">{speedKmh} km/h</span>
          </div>
          <input
            type="range"
            min="20"
            max="160"
            step="5"
            value={speedKmh}
            onChange={(e) => setSpeedKmh(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
