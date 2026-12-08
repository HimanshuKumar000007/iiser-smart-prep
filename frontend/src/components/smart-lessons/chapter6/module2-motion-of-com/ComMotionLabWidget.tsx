import { useState } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';

export function ComMotionLabWidget() {
  const [m1, setM1] = useState(2); // kg
  const [m2, setM2] = useState(3); // kg
  const [v1, setV1] = useState(4); // m/s
  const [v2, setV2] = useState(-2); // m/s
  const [fExt, setFExt] = useState(10); // N external force on system
  const [showInternalForces, setShowInternalForces] = useState(true);

  const totalMass = m1 + m2;
  const p1 = m1 * v1;
  const p2 = m2 * v2;
  const totalMomentum = p1 + p2;
  const v_cm = totalMomentum / totalMass;
  const a_cm = fExt / totalMass;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Centre of Mass Kinematics & Force Response
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 self-start sm:self-auto">
          F_ext = M · a_cm
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        Observe how individual particle velocities determine system centre-of-mass velocity <code className="text-amber-300">v_cm</code>, and how external force alone governs the acceleration <code className="text-cyan-300">a_cm</code> while internal forces sum to zero.
      </p>

      {/* SVG Canvas Visualizer */}
      <div className="relative w-full h-44 sm:h-52 bg-black/50 rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="xMidYMid meet">
          {/* Reference ground track */}
          <line x1="40" y1="130" x2="560" y2="130" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

          {/* Mass 1 */}
          <circle cx="160" cy="130" r={16 + m1 * 2} fill="#3b82f6" opacity="0.85" />
          <text x="160" y="135" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">m₁</text>
          <text x="160" y="90" textAnchor="middle" fill="#60a5fa" fontSize="11" fontFamily="monospace">
            {m1}kg • v₁ = {v1}m/s
          </text>
          {/* Velocity arrow 1 */}
          <line
            x1="160"
            y1="130"
            x2={160 + v1 * 12}
            y2="130"
            stroke="#60a5fa"
            strokeWidth="3"
            markerEnd="url(#arrow-blue)"
          />

          {/* Internal spring / interaction force between m1 and m2 */}
          {showInternalForces && (
            <g>
              <path
                d="M 190 130 Q 240 115 290 130 T 390 130"
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              {/* Internal force pairs (Action-Reaction) */}
              <line x1="200" y1="110" x2="240" y2="110" stroke="#f43f5e" strokeWidth="2" />
              <text x="220" y="105" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="monospace">F₁₂</text>
              <line x1="380" y1="110" x2="340" y2="110" stroke="#f43f5e" strokeWidth="2" />
              <text x="360" y="105" textAnchor="middle" fill="#f43f5e" fontSize="10" fontFamily="monospace">F₂₁ = -F₁₂</text>
              <text x="290" y="80" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                Σ F_int = 0
              </text>
            </g>
          )}

          {/* Mass 2 */}
          <circle cx="420" cy="130" r={16 + m2 * 2} fill="#10b981" opacity="0.85" />
          <text x="420" y="135" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">m₂</text>
          <text x="420" y="90" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">
            {m2}kg • v₂ = {v2}m/s
          </text>
          {/* Velocity arrow 2 */}
          <line
            x1="420"
            y1="130"
            x2={420 + v2 * 12}
            y2="130"
            stroke="#34d399"
            strokeWidth="3"
          />

          {/* External force arrow on system */}
          {fExt !== 0 && (
            <g>
              <line
                x1="450"
                y1="130"
                x2={450 + (fExt > 0 ? 50 : -50)}
                y2="130"
                stroke="#f59e0b"
                strokeWidth="4"
              />
              <text
                x={450 + (fExt > 0 ? 25 : -25)}
                y="155"
                textAnchor="middle"
                fill="#f59e0b"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
              >
                F_ext = {fExt} N
              </text>
            </g>
          )}

          {/* Centre of mass indicator */}
          {/* Calculate dynamic COM x pos in svg (between 160 and 420) */}
          {(() => {
            const x_cm_svg = (m1 * 160 + m2 * 420) / totalMass;
            return (
              <g>
                <circle cx={x_cm_svg} cy="130" r="7" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                <line x1={x_cm_svg} y1="30" x2={x_cm_svg} y2="130" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
                <rect x={x_cm_svg - 45} y="15" width="90" height="20" rx="4" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
                <text x={x_cm_svg} y="29" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  COM (v={v_cm.toFixed(2)})
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Real-Time Telemetry Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Total Mass (M)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-white">{totalMass.toFixed(1)} kg</div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Total Momentum (P)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {totalMomentum.toFixed(1)} kg·m/s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-amber-300/80">COM Velocity (v_cm)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            {v_cm.toFixed(2)} m/s
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">COM Accel (a_cm)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {a_cm.toFixed(2)} m/s²
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
        {/* Mass 1 & Velocity 1 */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-blue-300 font-bold">m₁ = {m1} kg</span>
            <span className="text-blue-200">v₁ = {v1} m/s</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={m1}
            onChange={(e) => setM1(Number(e.target.value))}
            className="w-full accent-blue-500 cursor-pointer"
          />
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={v1}
            onChange={(e) => setV1(Number(e.target.value))}
            className="w-full accent-blue-400 cursor-pointer"
          />
        </div>

        {/* Mass 2 & Velocity 2 */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-emerald-300 font-bold">m₂ = {m2} kg</span>
            <span className="text-emerald-200">v₂ = {v2} m/s</span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={m2}
            onChange={(e) => setM2(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={v2}
            onChange={(e) => setV2(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>

        {/* External Force & Toggle */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2 sm:col-span-2 lg:col-span-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-amber-300 font-bold">F_ext = {fExt} N</span>
            <button
              onClick={() => setShowInternalForces(!showInternalForces)}
              className="text-[11px] underline text-white/70 hover:text-white cursor-pointer"
            >
              {showInternalForces ? 'Hide F_int' : 'Show F_int'}
            </button>
          </div>
          <input
            type="range"
            min="-30"
            max="30"
            step="5"
            value={fExt}
            onChange={(e) => setFExt(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
          <div className="text-[11px] text-white/50 font-mono">
            F_ext = 0 implies a_cm = 0 (v_cm = const)
          </div>
        </div>
      </div>
    </div>
  );
}
