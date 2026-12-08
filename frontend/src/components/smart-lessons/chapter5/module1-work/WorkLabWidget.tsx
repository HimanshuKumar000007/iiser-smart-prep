import { useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';

export function WorkLabWidget() {
  const [force, setForce] = useState(50); // N
  const [disp, setDisp] = useState(8); // m
  const [angle, setAngle] = useState(30); // deg

  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const work = force * disp * cos; // J

  const isPositive = angle < 90;
  const isZero = angle === 90;
  const isNegative = angle > 90;

  const handleReset = () => {
    setForce(50);
    setDisp(8);
    setAngle(30);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Scalar Product Work Visualizer (W = F · s = Fs cos θ)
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

      {/* SVG Vector Canvas */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 240" className="w-full h-full select-none">
          {/* Floor baseline */}
          <line x1="40" y1="180" x2="460" y2="180" stroke="#334155" strokeWidth="2.5" />

          {/* Block */}
          {(() => {
            const blockX = 140;
            const blockY = 130;
            const blockW = 70;
            const blockH = 50;
            const centerX = blockX + blockW / 2;
            const centerY = blockY + blockH / 2;

            // Force vector scaled
            const fLength = 30 + (force / 100) * 80;
            const fEndX = centerX + fLength * cos;
            const fEndY = centerY - fLength * sin; // SVG y goes down

            // Displacement vector scaled
            const sLength = (disp / 20) * 160;
            const sEndX = centerX + sLength;

            return (
              <g>
                {/* Block Body */}
                <rect x={blockX} y={blockY} width={blockW} height={blockH} rx="6" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
                <text x={centerX} y={centerY + 5} fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  Mass m
                </text>

                {/* Displacement Vector s */}
                <line x1={centerX} y1={centerY + 32} x2={sEndX} y2={centerY + 32} stroke="#34d399" strokeWidth="3" markerEnd="url(#arrow-green)" />
                <text x={centerX + sLength / 2} y={centerY + 48} fill="#34d399" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  s = {disp} m
                </text>

                {/* Force Vector F */}
                <line x1={centerX} y1={centerY} x2={fEndX} y2={fEndY} stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow-amber)" />
                <text x={fEndX + (cos >= 0 ? 8 : -8)} y={fEndY - 8} fill="#fbbf24" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor={cos >= 0 ? 'start' : 'end'}>
                  F = {force} N
                </text>

                {/* Parallel Force Component */}
                <line x1={centerX} y1={centerY} x2={centerX + fLength * cos} y2={centerY} stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 3" />

                {/* Angle Arc */}
                <text x={centerX + 26} y={centerY - 10} fill="#a78bfa" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  θ = {angle}°
                </text>
              </g>
            );
          })()}

          <defs>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#34d399" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b" />
            </marker>
          </defs>
        </svg>

        {/* Dynamic Status Readout Overlay */}
        <div className="absolute top-3 right-3 bg-[#080C1F]/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 text-xs font-mono space-y-1 text-right">
          <div className="text-[10px] text-white/50 uppercase">Calculated Mechanical Work:</div>
          <div className={`text-base font-bold ${isPositive ? 'text-emerald-400' : isZero ? 'text-white' : 'text-rose-400'}`}>
            W = {work.toFixed(1)} J
          </div>
          <div className="text-[11px]">
            {isPositive && <span className="text-emerald-300 font-bold">✓ Positive Work (Aids Displacement)</span>}
            {isZero && <span className="text-white font-bold">⚡ Zero Work (F ⊥ s)</span>}
            {isNegative && <span className="text-rose-400 font-bold">⚠️ Negative Work (Opposes Displacement)</span>}
          </div>
          <div className="text-[10px] text-white/60">
            F_∥ = (F cos θ) = {(force * cos).toFixed(1)} N
          </div>
        </div>
      </div>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Force Magnitude (F):</span>
            <span className="font-mono font-bold text-white">{force} N</span>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            step="5"
            value={force}
            onChange={(e) => setForce(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-emerald-300">Displacement (s):</span>
            <span className="font-mono font-bold text-white">{disp} m</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            step="1"
            value={disp}
            onChange={(e) => setDisp(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Angle (θ):</span>
            <span className="font-mono font-bold text-white">{angle}°</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value, 10))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0° (Max +)</span>
            <span>90° (Zero)</span>
            <span>180° (Max -)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
