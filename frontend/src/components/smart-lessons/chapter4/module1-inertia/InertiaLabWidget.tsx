import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

export function InertiaLabWidget() {
  const [rightAngle, setRightAngle] = useState(30); // 0 to 60 deg, 0 means flat infinite plane
  const [isFrictionless, setIsFrictionless] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ballX, setBallX] = useState(60); // px along track
  const [ballY, setBallY] = useState(90);

  // Animation cycle
  useEffect(() => {
    let animId: number;
    if (isPlaying) {
      const interval = setInterval(() => {
        setBallX((prev) => {
          if (rightAngle === 0) {
            // Flat infinite roll
            const next = prev + 3;
            if (next > 460) return 60;
            return next;
          } else {
            // Oscillation or climbing right slope
            const next = prev + 3;
            if (next > 430) return 60;
            return next;
          }
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isPlaying, rightAngle, isFrictionless]);

  // Compute ball vertical position based on track geometry
  const leftBottomX = 180;
  const rightStartX = 280;
  const groundY = 220;
  const startY = 90;

  useEffect(() => {
    if (ballX <= leftBottomX) {
      // On left incline
      const frac = (ballX - 60) / (leftBottomX - 60);
      setBallY(startY + frac * (groundY - startY));
    } else if (ballX < rightStartX) {
      // On flat middle section
      setBallY(groundY);
    } else {
      // On right section
      if (rightAngle === 0) {
        setBallY(groundY);
      } else {
        const dist = ballX - rightStartX;
        const slope = Math.tan((rightAngle * Math.PI) / 180);
        const frictionLoss = isFrictionless ? 1.0 : 0.75;
        const climb = dist * slope * 0.7 * frictionLoss;
        setBallY(Math.max(startY, groundY - climb));
      }
    }
  }, [ballX, rightAngle, isFrictionless]);

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
            Interactive Physics Simulator
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Galileo's Double-Incline Thought Experiment
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Release Ball'}</span>
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setBallX(60);
            }}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Reset Ball"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-64 sm:h-72 rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
        <svg viewBox="0 0 500 270" className="w-full h-full select-none">
          {/* Grid lines */}
          <line x1="20" y1="90" x2="480" y2="90" stroke="rgba(245, 158, 11, 0.25)" strokeDasharray="4 4" />
          <text x="25" y="85" fill="#f59e0b" fontSize="10" fontFamily="monospace">Initial Release Level (h0)</text>

          {/* Left Incline */}
          <path
            d={`M 60 90 L ${leftBottomX} ${groundY} L ${rightStartX} ${groundY} ${
              rightAngle === 0
                ? 'L 480 220'
                : `L 460 ${Math.max(80, groundY - (460 - rightStartX) * Math.tan((rightAngle * Math.PI) / 180) * 0.7)}`
            }`}
            fill="none"
            stroke="#6366f1"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Track Foundation Shading */}
          <path
            d={`M 60 90 L ${leftBottomX} ${groundY} L ${rightStartX} ${groundY} ${
              rightAngle === 0
                ? 'L 480 220 L 480 260 L 60 260 Z'
                : `L 460 ${Math.max(80, groundY - (460 - rightStartX) * Math.tan((rightAngle * Math.PI) / 180) * 0.7)} L 460 260 L 60 260 Z`
            }`}
            fill="rgba(99, 102, 241, 0.05)"
          />

          {/* Right Incline Angle Arc Label */}
          {rightAngle > 0 && (
            <text x={rightStartX + 40} y={groundY - 10} fill="#a78bfa" fontSize="11" fontFamily="monospace">
              θ = {rightAngle}°
            </text>
          )}
          {rightAngle === 0 && (
            <text x={rightStartX + 40} y={groundY - 12} fill="#34d399" fontSize="11" fontFamily="monospace">
              Horizontal Endless Plane (θ = 0°)
            </text>
          )}

          {/* Rolling Ball */}
          <circle cx={ballX} cy={ballY - 10} r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <circle cx={ballX - 3} cy={ballY - 13} r="3" fill="#ffffff" opacity="0.6" />

          {/* Velocity Vector Arrow on Ball */}
          {isPlaying && (
            <g>
              <line
                x1={ballX}
                y1={ballY - 10}
                x2={ballX + 22}
                y2={ballY - 10}
                stroke="#10b981"
                strokeWidth="2.5"
                markerEnd="url(#arrow-green)"
              />
              <text x={ballX + 25} y={ballY - 12} fill="#34d399" fontSize="10" fontFamily="monospace" fontWeight="bold">
                v
              </text>
            </g>
          )}

          <defs>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
            </marker>
          </defs>
        </svg>

        {/* Status Callout Pill */}
        <div className="absolute bottom-3 left-3 bg-[#080C1F]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[11px] font-mono text-white/80">
          State: <span className="text-amber-300 font-bold">{ballX < rightStartX ? 'Rolling Down / Flat' : rightAngle === 0 ? 'Indefinite Straight Uniform Motion' : 'Ascending Slope'}</span>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-heading">
            <span className="text-white/70">Right Incline Angle (θ):</span>
            <span className="font-mono font-bold text-amber-300">{rightAngle}° {rightAngle === 0 ? '(Horizontal)' : ''}</span>
          </div>
          <input
            type="range"
            min="0"
            max="60"
            step="5"
            value={rightAngle}
            onChange={(e) => setRightAngle(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>0° (Flat Plane)</span>
            <span>30°</span>
            <span>60° (Steep)</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-heading text-white/70 block">Surface Regime:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFrictionless(true)}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer ${
                isFrictionless
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
              }`}
            >
              Frictionless (Galileo's Ideal)
            </button>
            <button
              onClick={() => setIsFrictionless(false)}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer ${
                !isFrictionless
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
              }`}
            >
              Real Surface (Friction Present)
            </button>
          </div>
        </div>
      </div>

      {/* Galileo's Deduction Box */}
      <div className="p-3.5 rounded-xl bg-[#060916] border border-white/5 text-xs text-white/80 space-y-1">
        <div className="flex items-center gap-1.5 text-amber-400 font-bold font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Galilean Conclusion:</span>
        </div>
        <p className="leading-relaxed font-heading text-white/70 text-[11.5px]">
          As the right inclination is reduced toward <span className="font-mono text-emerald-300">θ = 0°</span>, the marble must travel an infinite distance to attain its initial height <span className="font-mono text-amber-300">h0</span>. In Galileo's frictionless idealization, straight-line motion continues <strong className="text-white">indefinitely at constant velocity</strong>. Real macroscopic rolling experiments encounter rolling resistance, which Galileo recognized as an external resistive force rather than an intrinsic tendency of motion to die out.
        </p>
      </div>
    </div>
  );
}
