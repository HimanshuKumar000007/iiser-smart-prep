import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function MomentumConservationLabWidget() {
  const [m1, setM1] = useState(2.0); // kg
  const [m2, setM2] = useState(3.0); // kg
  const [u1, setU1] = useState(6.0); // m/s
  const [u2, setU2] = useState(-2.0); // m/s
  const [restitution, setRestitution] = useState(1.0); // e = 1 for elastic, 0 for plastic

  // Physics calculation
  const pInitial = m1 * u1 + m2 * u2;
  const kInitial = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;

  // Collision velocities using coefficient of restitution e:
  // v1 = [m1*u1 + m2*u2 - m2*e*(u1 - u2)] / (m1 + m2)
  // v2 = [m1*u1 + m2*u2 + m1*e*(u1 - u2)] / (m1 + m2)
  const totalM = m1 + m2;
  const relU = u1 - u2;
  const v1 = (pInitial - m2 * restitution * relU) / totalM;
  const v2 = (pInitial + m1 * restitution * relU) / totalM;

  const pFinal = m1 * v1 + m2 * v2;
  const kFinal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  const kLost = kInitial - kFinal;

  const handleReset = () => {
    setM1(2.0);
    setM2(3.0);
    setU1(6.0);
    setU2(-2.0);
    setRestitution(1.0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Collision Simulator
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            1D Collision & Momentum Conservation Lab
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

      {/* SVG Collision Visualizer */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 260" className="w-full h-full select-none">
          {/* Track */}
          <line x1="30" y1="180" x2="470" y2="180" stroke="#334155" strokeWidth="2.5" />

          {/* Mass 1 (Left Crate) */}
          <rect x="100" y="110" width="70" height="70" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="135" y="145" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            m1
          </text>
          <text x="135" y="162" fill="#a78bfa" fontSize="11" fontFamily="monospace" textAnchor="middle">
            {m1.toFixed(1)} kg
          </text>

          {/* Velocity Vector u1 (Initial) */}
          <line x1="135" y1="85" x2={135 + u1 * 10} y2="85" stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#arrow-cyan)" />
          <text x={135 + u1 * 10} y="75" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            u1 = {u1 > 0 ? `+${u1.toFixed(1)}` : u1.toFixed(1)} m/s
          </text>

          {/* Mass 2 (Right Crate) */}
          <rect x="330" y="90" width="90" height="90" rx="8" fill="#142823" stroke="#34d399" strokeWidth="2" />
          <text x="375" y="130" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            m2
          </text>
          <text x="375" y="148" fill="#6ee7b7" fontSize="11" fontFamily="monospace" textAnchor="middle">
            {m2.toFixed(1)} kg
          </text>

          {/* Velocity Vector u2 (Initial) */}
          <line x1="375" y1="65" x2={375 + u2 * 10} y2="65" stroke="#f59e0b" strokeWidth="2.5" markerEnd="url(#arrow-amber)" />
          <text x={375 + u2 * 10} y="55" fill="#f59e0b" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            u2 = {u2 > 0 ? `+${u2.toFixed(1)}` : u2.toFixed(1)} m/s
          </text>

          {/* Post-Collision Velocity Readouts (Bottom) */}
          <g transform="translate(60, 205)">
            <rect width="160" height="42" rx="8" fill="#080C1F" stroke="#818cf8" strokeWidth="1" />
            <text x="10" y="18" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Final Velocity v1:</text>
            <text x="10" y="34" fill="#a78bfa" fontSize="12" fontWeight="bold" fontFamily="monospace">
              v1 = {v1 > 0 ? `+${v1.toFixed(2)}` : v1.toFixed(2)} m/s
            </text>
          </g>

          <g transform="translate(280, 205)">
            <rect width="160" height="42" rx="8" fill="#080C1F" stroke="#34d399" strokeWidth="1" />
            <text x="10" y="18" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Final Velocity v2:</text>
            <text x="10" y="34" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="monospace">
              v2 = {v2 > 0 ? `+${v2.toFixed(2)}` : v2.toFixed(2)} m/s
            </text>
          </g>

          <defs>
            <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#38bdf8" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>
        </svg>

        {/* Conservation Balance Card (Top Center) */}
        <div className="absolute top-3 left-3 right-3 sm:left-auto sm:right-3 bg-[#080C1F]/95 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 text-xs font-mono space-y-1">
          <div className="flex items-center justify-between gap-4">
            <span className="text-white/60">P_initial:</span>
            <span className="text-amber-300 font-bold">{pInitial.toFixed(2)} kg·m/s</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-white/60">P_final:</span>
            <span className="text-emerald-400 font-bold">{pFinal.toFixed(2)} kg·m/s (100% Conserved!)</span>
          </div>
          <div className="flex items-center justify-between gap-4 pt-0.5 border-t border-white/10 text-[11px]">
            <span className="text-white/60">Kinetic Energy:</span>
            <span className={restitution === 1 ? 'text-cyan-300 font-bold' : 'text-rose-400 font-bold'}>
              {restitution === 1 ? `Conserved (${kInitial.toFixed(1)} J)` : `Lost ${kLost.toFixed(1)} J`}
            </span>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Mass 1 (m1):</span>
            <span className="font-mono font-bold text-white">{m1.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={m1}
            onChange={(e) => setM1(parseFloat(e.target.value))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-emerald-300">Mass 2 (m2):</span>
            <span className="font-mono font-bold text-white">{m2.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="1.0"
            max="8.0"
            step="0.5"
            value={m2}
            onChange={(e) => setM2(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Restitution (e):</span>
            <span className="font-mono font-bold text-white">
              {restitution === 1 ? '1.0 (Elastic)' : restitution === 0 ? '0.0 (Plastic)' : restitution.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0.0"
            max="1.0"
            step="0.1"
            value={restitution}
            onChange={(e) => setRestitution(parseFloat(e.target.value))}
            className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
