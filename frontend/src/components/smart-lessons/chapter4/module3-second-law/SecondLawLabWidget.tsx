import { useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';

export function SecondLawLabWidget() {
  const [mass, setMass] = useState(2.0); // kg
  const [force, setForce] = useState(20); // N
  const [durationMs, setDurationMs] = useState(50); // ms

  const durationSec = durationMs / 1000;
  const acceleration = force / mass;
  // Triangular force pulse: Area = 0.5 * peakForce * duration
  const impulse = 0.5 * force * durationSec;
  const deltaV = impulse / mass;

  const handleReset = () => {
    setMass(2.0);
    setForce(20);
    setDurationMs(50);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Dynamic Lab
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Force-Time Pulse, Impulse & Acceleration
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

      {/* SVG Force-Time Pulse Graph */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 260" className="w-full h-full select-none">
          {/* Coordinate axes */}
          <line x1="60" y1="210" x2="460" y2="210" stroke="#475569" strokeWidth="2" />
          <line x1="60" y1="30" x2="60" y2="210" stroke="#475569" strokeWidth="2" />

          {/* Axis Labels */}
          <text x="465" y="214" fill="#94a3b8" fontSize="11" fontFamily="monospace">t (s)</text>
          <text x="55" y="24" fill="#94a3b8" fontSize="11" fontFamily="monospace">F (N)</text>

          {/* Grid lines */}
          <line x1="60" y1="120" x2="450" y2="120" stroke="#1e293b" strokeDasharray="3 3" />
          <line x1="250" y1="30" x2="250" y2="210" stroke="#1e293b" strokeDasharray="3 3" />

          {/* Triangular Force Pulse */}
          {/* Base goes from x=150 to x=150 + durationMs * 2.5 */}
          {(() => {
            const startX = 140;
            const widthPx = Math.min(260, durationMs * 2.2);
            const peakX = startX + widthPx / 2;
            const peakY = 210 - Math.min(160, force * 3.0);

            return (
              <g>
                {/* Shaded Area under Curve (Impulse J) */}
                <polygon
                  points={`${startX},210 ${peakX},${peakY} ${startX + widthPx},210`}
                  fill="rgba(245, 158, 11, 0.2)"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />

                {/* Impulse Area Text */}
                <text
                  x={peakX}
                  y={Math.min(195, peakY + 40)}
                  fill="#fbbf24"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  Impulse J = {impulse.toFixed(3)} N·s
                </text>

                {/* Peak Force Marker */}
                <circle cx={peakX} cy={peakY} r="4" fill="#ef4444" />
                <text x={peakX} y={peakY - 8} fill="#f87171" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  F_peak = {force} N
                </text>

                {/* Pulse Duration Bracket */}
                <line x1={startX} y1="225" x2={startX + widthPx} y2="225" stroke="#38bdf8" strokeWidth="2" />
                <text x={peakX} y="242" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Δt = {durationMs} ms ({durationSec.toFixed(3)} s)
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Dynamic Readout Badges */}
        <div className="absolute top-3 right-3 bg-[#080C1F]/90 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 space-y-1 text-right">
          <div className="text-[10px] text-white/50 uppercase font-mono">Instantaneous Readout</div>
          <div className="text-xs font-mono font-bold text-amber-300">
            a = {acceleration.toFixed(2)} m/s²
          </div>
          <div className="text-xs font-mono font-bold text-emerald-400">
            Δv = {deltaV.toFixed(3)} m/s
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Mass (m):</span>
            <span className="font-mono font-bold text-amber-300">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="10.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Peak Force (F_peak):</span>
            <span className="font-mono font-bold text-rose-400">{force} N</span>
          </div>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={force}
            onChange={(e) => setForce(parseInt(e.target.value, 10))}
            className="w-full accent-rose-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Contact Duration (Δt):</span>
            <span className="font-mono font-bold text-cyan-400">{durationMs} ms</span>
          </div>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={durationMs}
            onChange={(e) => setDurationMs(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Insight Box */}
      <div className="p-3.5 rounded-xl bg-[#060916] border border-white/5 text-xs text-white/80 space-y-1 font-heading">
        <div className="flex items-center gap-1.5 text-amber-400 font-bold font-mono">
          <Zap className="w-3.5 h-3.5" />
          <span>Impulse-Momentum Takeaway:</span>
        </div>
        <p className="text-[11.5px] text-white/70 leading-relaxed">
          The shaded area under the force-time graph represents the total impulse <span className="font-mono text-amber-300">J = ∫ F dt</span>. For a given change in momentum <span className="font-mono text-cyan-300">Δp = m Δv</span>, extending the contact time <span className="font-mono text-emerald-300">Δt</span> drastically reduces the peak destructive force <span className="font-mono text-rose-400">F_peak</span>—the fundamental principle behind automobile crumple zones, airbags, and catching a cricket ball with pulling hands!
        </p>
      </div>
    </div>
  );
}
