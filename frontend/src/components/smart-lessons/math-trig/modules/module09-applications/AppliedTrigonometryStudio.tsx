import { useState } from 'react';
import { RefreshCw, Mountain } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function AppliedTrigonometryStudio() {
  const [distance, setDistance] = useState<number>(50); // meters
  const [elevationDeg, setElevationDeg] = useState<number>(30); // degrees
  const [observerHeight, setObserverHeight] = useState<number>(1.5); // meters

  const elevRad = (elevationDeg * Math.PI) / 180;
  const triangleHeight = distance * Math.tan(elevRad);
  const totalHeight = triangleHeight + observerHeight;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 09 • Applied Mathematics
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Heights &amp; Distances Elevation Simulator
          </h4>
        </div>
        <button
          onClick={() => {
            setDistance(50);
            setElevationDeg(30);
            setObserverHeight(1.5);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* SVG Diagram */}
        <div className="lg:col-span-6 p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col items-center">
          <svg viewBox="0 0 280 180" className="w-full max-w-[280px]">
            {/* Ground */}
            <line x1={20} y1={150} x2={260} y2={150} stroke="#64748b" strokeWidth="2" />
            
            {/* Observer */}
            <line x1={40} y1={150} x2={40} y2={130} stroke="#38bdf8" strokeWidth="3" />
            <circle cx={40} cy={125} r={4} fill="#38bdf8" />
            <text x={25} y={142} fill="#38bdf8" fontSize="8" fontFamily="monospace">h_obs</text>

            {/* Tower / Building */}
            <rect x={220} y={150 - totalHeight * 1.5} width={25} height={totalHeight * 1.5} fill="#475569" stroke="#94a3b8" />
            <circle cx={220} cy={150 - totalHeight * 1.5} r={3} fill="#f59e0b" />

            {/* Line of Sight */}
            <line x1={40} y1={130} x2={220} y2={150 - totalHeight * 1.5} stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="3 3" />
            {/* Horizontal Eye Level */}
            <line x1={40} y1={130} x2={220} y2={130} stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />

            {/* Labels */}
            <text x={120} y={163} fill="#cbd5e1" fontSize="9" fontFamily="monospace" textAnchor="middle">d = {distance} m</text>
            <text x={250} y={150 - (totalHeight * 1.5) / 2} fill="#34d399" fontSize="9" fontFamily="monospace" fontWeight="bold">H = {totalHeight.toFixed(1)} m</text>
            <text x={65} y={125} fill="#fde68a" fontSize="8" fontFamily="monospace">θ = {elevationDeg}°</text>
          </svg>
          <span className="text-[10px] font-mono text-white/40 pt-1">Right-Triangle Model: H = d·tan(θ) + h_obs</span>
        </div>

        {/* Sliders & Math */}
        <div className="lg:col-span-6 space-y-3 font-mono text-xs">
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-white/70">Horizontal Distance (d):</span>
              <span className="text-cyan-300 font-bold">{distance} meters</span>
            </div>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={distance}
              onChange={(e) => setDistance(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-white/70">Angle of Elevation (θ):</span>
              <span className="text-amber-300 font-bold">{elevationDeg}°</span>
            </div>
            <input
              type="range"
              min="5"
              max="75"
              step="1"
              value={elevationDeg}
              onChange={(e) => setElevationDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <div className="flex justify-between">
              <span className="text-white/50">Triangle Rise (d·tan θ):</span>
              <span className="text-white font-bold">{triangleHeight.toFixed(2)} m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">Observer Eye Level:</span>
              <span className="text-white font-bold">{observerHeight} m</span>
            </div>
            <div className="pt-2 border-t border-white/5 flex justify-between text-emerald-400 font-bold text-sm">
              <span>Total Object Height:</span>
              <span>{totalHeight.toFixed(2)} meters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
