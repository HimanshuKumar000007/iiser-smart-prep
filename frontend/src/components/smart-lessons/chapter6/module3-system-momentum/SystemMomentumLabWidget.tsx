import { useState } from 'react';
import { Sliders, RotateCcw, Anchor } from 'lucide-react';

export function SystemMomentumLabWidget() {
  const [manMass, setManMass] = useState(60); // kg
  const [boatMass, setBoatMass] = useState(140); // kg
  const [boatLength, setBoatLength] = useState(10); // meters
  const [manPosRel, setManPosRel] = useState(0); // relative pos on boat from 0 to boatLength

  const totalMass = manMass + boatMass;
  // If man moves from 0 to manPosRel:
  // Center of mass must not move horizontally since F_ext_x = 0 on water.
  // Delta x_cm = (m_man * (x_boat + manPosRel) + m_boat * (x_boat + boatLength/2)) / totalMass
  // Initial (man at 0, boat at 0):
  // x_cm_0 = (m_man * 0 + m_boat * (boatLength / 2)) / totalMass = (boatMass * boatLength / 2) / totalMass
  // With boat shifted by delta_x:
  // x_boat = delta_x
  // x_cm = (m_man * (delta_x + manPosRel) + m_boat * (delta_x + boatLength / 2)) / totalMass = x_cm_0
  // delta_x * totalMass + m_man * manPosRel = 0
  // delta_x = - (m_man * manPosRel) / totalMass
  const boatShift = -(manMass * manPosRel) / totalMass;
  const manAbsPos = manPosRel + boatShift;
  const boatCenterAbs = boatLength / 2 + boatShift;
  const comAbsPos = (manMass * manAbsPos + boatMass * boatCenterAbs) / totalMass;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Anchor className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base sm:text-lg font-bold text-white font-heading">
            Interactive Lab: Man on a Boat (F_ext = 0 Momentum Recoil)
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 self-start sm:self-auto">
          Δx_boat = - (m / M_total) · Δx_man
        </span>
      </div>

      <p className="text-xs sm:text-sm text-white/70 font-heading">
        When a person walks along a boat floating on frictionless water, no horizontal external force acts on the (man + boat) system. Drag the man's relative position slider to see the boat recoil backward while the system centre of mass remains <strong className="text-amber-300">strictly stationary</strong>!
      </p>

      {/* SVG Water & Boat Visualization */}
      <div className="relative w-full h-48 sm:h-56 bg-gradient-to-b from-[#0a1128] to-[#040817] rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid meet">
          {/* Water level waves */}
          <rect x="0" y="140" width="600" height="80" fill="#0f172a" opacity="0.8" />
          <path
            d="M 0 140 Q 75 136 150 140 T 300 140 T 450 140 T 600 140"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2"
            opacity="0.6"
          />

          {/* Reference shore marker at x = 100 */}
          <line x1="80" y1="50" x2="80" y2="180" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
          <text x="80" y="45" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Fixed Shoreline (x=0)
          </text>

          {/* Scale mapping: let 0 on boat map to 150 + boatShift * 18 */}
          {(() => {
            const svgBoatLeft = 150 + boatShift * 18;
            const svgBoatWidth = boatLength * 28;
            const svgBoatRight = svgBoatLeft + svgBoatWidth;
            const svgManX = svgBoatLeft + (manPosRel / boatLength) * svgBoatWidth;
            const svgBoatCenter = (svgBoatLeft + svgBoatRight) / 2;
            const svgComX = (manMass * svgManX + boatMass * svgBoatCenter) / totalMass;

            return (
              <g>
                {/* Boat Hull */}
                <path
                  d={`M ${svgBoatLeft - 15} 140 L ${svgBoatLeft} 165 L ${svgBoatRight} 165 L ${svgBoatRight + 15} 140 Z`}
                  fill="#0369a1"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <rect x={svgBoatLeft} y="136" width={svgBoatWidth} height="4" fill="#f8fafc" />
                <text x={svgBoatCenter} y="156" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="bold">
                  Boat ({boatMass} kg, {boatLength} m)
                </text>

                {/* Man Figure */}
                <circle cx={svgManX} cy="108" r="8" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
                {/* Body line */}
                <line x1={svgManX} y1="116" x2={svgManX} y2="136" stroke="#fbbf24" strokeWidth="3" />
                {/* Arms */}
                <line x1={svgManX - 6} y1="124" x2={svgManX + 6} y2="124" stroke="#fbbf24" strokeWidth="2" />
                <text x={svgManX} y="95" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  Man ({manMass} kg)
                </text>

                {/* Fixed COM marker */}
                <line x1={svgComX} y1="30" x2={svgComX} y2="140" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx={svgComX} cy="140" r="6" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                <rect x={svgComX - 55} y="15" width="110" height="22" rx="4" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
                <text x={svgComX} y="30" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  COM (Stationary)
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Numerical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-white/50">Man's Walk on Boat</div>
          <div className="text-base sm:text-lg font-bold font-mono text-amber-300">
            +{manPosRel.toFixed(1)} m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-cyan-300/80">Boat Displacement</div>
          <div className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {boatShift.toFixed(2)} m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-emerald-300/80">Man Ground Displ.</div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-300">
            {manAbsPos.toFixed(2)} m
          </div>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="text-[10px] font-mono uppercase text-purple-300/80">Δx_COM (Shore)</div>
          <div className="text-base sm:text-lg font-bold font-mono text-purple-300">
            0.00 m (Invariant)
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Man Mass:</span>
            <span className="text-amber-300 font-bold">{manMass} kg</span>
          </div>
          <input
            type="range"
            min="30"
            max="120"
            step="5"
            value={manMass}
            onChange={(e) => setManMass(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Boat Mass:</span>
            <span className="text-cyan-300 font-bold">{boatMass} kg</span>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={boatMass}
            onChange={(e) => setBoatMass(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Walk Along Boat:</span>
            <span className="text-emerald-300 font-bold">{manPosRel} / {boatLength} m</span>
          </div>
          <input
            type="range"
            min="0"
            max={boatLength}
            step="0.5"
            value={manPosRel}
            onChange={(e) => setManPosRel(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
