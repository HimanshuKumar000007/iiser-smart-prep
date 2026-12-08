import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

export function FirstLawLabWidget() {
  const [fLeft, setFLeft] = useState(50);
  const [fRight, setFRight] = useState(50);
  const [v0, setV0] = useState(0); // initial velocity m/s

  const mass = 5.0; // kg
  const weight = mass * 9.8; // 49.0 N
  const netFx = fRight - fLeft;
  const ax = netFx / mass;
  const isNetZero = Math.abs(netFx) < 0.01;

  const handleReset = () => {
    setFLeft(50);
    setFRight(50);
    setV0(0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive FBD Simulator
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Newton's First Law: Net Force & State of Motion
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-heading font-medium transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Balance</span>
        </button>
      </div>

      {/* Interactive FBD Visualization Area */}
      <div className="relative w-full h-72 sm:h-80 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 300" className="w-full h-full select-none">
          {/* Surface */}
          <line x1="50" y1="210" x2="450" y2="210" stroke="#334155" strokeWidth="3" />
          {/* Surface Hash marks */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={i}
              x1={60 + i * 20}
              y1="210"
              x2={50 + i * 20}
              y2="225"
              stroke="#1e293b"
              strokeWidth="2"
            />
          ))}

          {/* Isolated Body (Crate) */}
          <rect
            x="200"
            y="130"
            width="100"
            height="80"
            rx="8"
            fill="#1e1b4b"
            stroke="#6366f1"
            strokeWidth="2.5"
          />
          <text x="250" y="175" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            m = 5.0 kg
          </text>

          {/* Center of Mass Dot */}
          <circle cx="250" cy="170" r="4" fill="#fbbf24" />

          {/* Normal Force Arrow (Upward) */}
          <line x1="250" y1="170" x2="250" y2="70" stroke="#10b981" strokeWidth="3" markerEnd="url(#arrow-emerald)" />
          <text x="255" y="65" fill="#34d399" fontSize="12" fontWeight="bold" fontFamily="monospace">
            N = 49.0 N
          </text>

          {/* Gravity Weight Arrow (Downward) */}
          <line x1="250" y1="170" x2="250" y2="270" stroke="#ef4444" strokeWidth="3" markerEnd="url(#arrow-red)" />
          <text x="255" y="285" fill="#f87171" fontSize="12" fontWeight="bold" fontFamily="monospace">
            W = mg = 49.0 N
          </text>

          {/* Left Applied Force */}
          {fLeft > 0 && (
            <g>
              <line
                x1="200"
                y1="170"
                x2={200 - Math.min(130, fLeft * 1.3)}
                y2="170"
                stroke="#f59e0b"
                strokeWidth="3"
                markerEnd="url(#arrow-amber)"
              />
              <text
                x={190 - Math.min(130, fLeft * 1.3)}
                y="160"
                fill="#fbbf24"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="end"
              >
                F_left = {fLeft} N
              </text>
            </g>
          )}

          {/* Right Applied Force */}
          {fRight > 0 && (
            <g>
              <line
                x1="300"
                y1="170"
                x2={300 + Math.min(130, fRight * 1.3)}
                y2="170"
                stroke="#38bdf8"
                strokeWidth="3"
                markerEnd="url(#arrow-cyan)"
              />
              <text
                x={310 + Math.min(130, fRight * 1.3)}
                y="160"
                fill="#38bdf8"
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                F_right = {fRight} N
              </text>
            </g>
          )}

          {/* Velocity Vector Callout (Top Right) */}
          <g transform="translate(360, 25)">
            <rect width="125" height="40" rx="6" fill="#080C1F" stroke="#334155" strokeWidth="1" />
            <text x="10" y="18" fill="#94a3b8" fontSize="10" fontFamily="sans-serif">Current Velocity:</text>
            <text x="10" y="32" fill="#a78bfa" fontSize="12" fontWeight="bold" fontFamily="monospace">
              v = {v0 > 0 ? `+${v0.toFixed(1)}` : v0.toFixed(1)} m/s
            </text>
          </g>

          {/* Arrowhead Markers */}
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
            <marker id="arrow-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#38bdf8" />
            </marker>
          </defs>
        </svg>

        {/* Dynamic State Overlay Badge */}
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#080C1F]/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 space-y-1">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isNetZero ? 'bg-emerald-400' : 'bg-amber-400 animate-ping'}`} />
            <span className="text-xs font-mono font-bold text-white">
              ΣF_x = {netFx > 0 ? `+${netFx}` : netFx} N &nbsp;|&nbsp; a_x = {ax > 0 ? `+${ax.toFixed(2)}` : ax.toFixed(2)} m/s²
            </span>
          </div>
          <div className="text-[11px] font-heading">
            {isNetZero && v0 === 0 && (
              <span className="text-emerald-300 font-bold">
                ✓ Static Equilibrium (At Rest): ΣF = 0 and v = 0.
              </span>
            )}
            {isNetZero && v0 !== 0 && (
              <span className="text-cyan-300 font-bold">
                ✓ Dynamic Equilibrium (Uniform Motion): ΣF = 0 and v = {v0} m/s (Constant velocity, a = 0)!
              </span>
            )}
            {!isNetZero && (
              <span className="text-amber-300 font-semibold">
                ⚠️ Nonzero Net Force: a_x ≠ 0. Velocity is accelerating by Newton's Second Law!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-amber-300">Left Pull Force (F_left):</span>
            <span className="font-mono font-bold text-white">{fLeft} N</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={fLeft}
            onChange={(e) => setFLeft(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-cyan-300">Right Pull Force (F_right):</span>
            <span className="font-mono font-bold text-white">{fRight} N</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={fRight}
            onChange={(e) => setFRight(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-purple-300">Current Velocity (v):</span>
            <span className="font-mono font-bold text-white">{v0} m/s</span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={v0}
            onChange={(e) => setV0(parseInt(e.target.value, 10))}
            className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>-10 (Left)</span>
            <span>0 (Rest)</span>
            <span>+10 (Right)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
