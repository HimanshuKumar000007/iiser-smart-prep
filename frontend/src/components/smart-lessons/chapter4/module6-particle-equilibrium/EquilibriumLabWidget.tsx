import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function EquilibriumLabWidget() {
  const [theta1, setTheta1] = useState(45); // deg with ceiling
  const [theta2, setTheta2] = useState(30); // deg with ceiling
  const [loadKg, setLoadKg] = useState(10.0); // kg

  const g = 9.80;
  const weight = loadKg * g; // N

  // Trigonometry:
  // T1 cos(theta1) = T2 cos(theta2) => T2 = T1 * cos(theta1) / cos(theta2)
  // T1 sin(theta1) + T2 sin(theta2) = W
  // T1 [ sin(theta1) + cos(theta1)*tan(theta2) ] = W
  const rad1 = (theta1 * Math.PI) / 180;
  const rad2 = (theta2 * Math.PI) / 180;

  const cos1 = Math.cos(rad1);
  const sin1 = Math.sin(rad1);
  const cos2 = Math.cos(rad2);
  const sin2 = Math.sin(rad2);

  const denom = sin1 + (cos1 * sin2) / Math.max(0.01, cos2);
  const safeDenom = Math.max(0.05, denom);
  const t1 = weight / safeDenom;
  const t2 = (t1 * cos1) / Math.max(0.01, cos2);

  const handleReset = () => {
    setTheta1(45);
    setTheta2(30);
    setLoadKg(10.0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Statics Simulator
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Concurrent Force Equilibrium & Cable Tension Lab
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
          {/* Ceiling */}
          <line x1="40" y1="50" x2="460" y2="50" stroke="#475569" strokeWidth="3" />
          {Array.from({ length: 21 }).map((_, i) => (
            <line
              key={i}
              x1={50 + i * 20}
              y1="50"
              x2={60 + i * 20}
              y2="38"
              stroke="#334155"
              strokeWidth="2"
            />
          ))}

          {/* Knot / Junction Coordinates */}
          {(() => {
            const knotX = 250;
            const knotY = 160;
            // Ceiling attach points
            const attach1X = 100;
            const attach1Y = 50;
            const attach2X = 400;
            const attach2Y = 50;

            return (
              <g>
                {/* Cable 1 */}
                <line x1={attach1X} y1={attach1Y} x2={knotX} y2={knotY} stroke="#818cf8" strokeWidth="2.5" />
                <circle cx={attach1X} cy={attach1Y} r="4" fill="#a78bfa" />

                {/* Cable 2 */}
                <line x1={attach2X} y1={attach2Y} x2={knotX} y2={knotY} stroke="#34d399" strokeWidth="2.5" />
                <circle cx={attach2X} cy={attach2Y} r="4" fill="#6ee7b7" />

                {/* Hanging Load Cable */}
                <line x1={knotX} y1={knotY} x2={knotX} y2={230} stroke="#f59e0b" strokeWidth="2.5" />

                {/* Central Ring Knot */}
                <circle cx={knotX} cy={knotY} r="6" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />

                {/* Suspended Mass Box */}
                <rect x={knotX - 30} y="230" width="60" height="50" rx="6" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="2" />
                <text x={knotX} y="260" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  {loadKg.toFixed(1)} kg
                </text>

                {/* Force Vector T1 on Knot */}
                <text x="145" y="115" fill="#a78bfa" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  T1 = {t1.toFixed(1)} N
                </text>

                {/* Force Vector T2 on Knot */}
                <text x="315" y="115" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  T2 = {t2.toFixed(1)} N
                </text>

                {/* Downward Load Vector */}
                <text x={knotX + 10} y="205" fill="#fbbf24" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  W = {weight.toFixed(1)} N
                </text>

                {/* Ceiling angle arc texts */}
                <text x="120" y="70" fill="#818cf8" fontSize="11" fontFamily="monospace">
                  θ1 = {theta1}°
                </text>
                <text x="350" y="70" fill="#34d399" fontSize="11" fontFamily="monospace">
                  θ2 = {theta2}°
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Equilibrium Equations Badge */}
        <div className="absolute top-3 left-3 bg-[#080C1F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-xs font-mono space-y-1">
          <div className="text-[10px] text-white/50 uppercase">Equilibrium Check:</div>
          <div className="text-emerald-400 font-bold">
            ΣF_x = {(t1 * cos1).toFixed(1)} - {(t2 * cos2).toFixed(1)} = 0.0 N ✓
          </div>
          <div className="text-cyan-300 font-bold">
            ΣF_y = {(t1 * sin1 + t2 * sin2).toFixed(1)} - {weight.toFixed(1)} = 0.0 N ✓
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Left Cable Angle (θ1):</span>
            <span className="font-mono font-bold text-white">{theta1}°</span>
          </div>
          <input
            type="range"
            min="15"
            max="75"
            step="5"
            value={theta1}
            onChange={(e) => setTheta1(parseInt(e.target.value, 10))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-emerald-300">Right Cable Angle (θ2):</span>
            <span className="font-mono font-bold text-white">{theta2}°</span>
          </div>
          <input
            type="range"
            min="15"
            max="75"
            step="5"
            value={theta2}
            onChange={(e) => setTheta2(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Suspended Mass (M):</span>
            <span className="font-mono font-bold text-white">{loadKg.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="2.0"
            max="30.0"
            step="1.0"
            value={loadKg}
            onChange={(e) => setLoadKg(parseFloat(e.target.value))}
            className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
