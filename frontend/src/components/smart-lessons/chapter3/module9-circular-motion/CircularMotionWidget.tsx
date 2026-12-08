import { useState, useEffect } from 'react';
import { RotateCw, Sparkles, Play, Pause, RefreshCw, Zap, Compass } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function CircularMotionWidget() {
  const [radius, setRadius] = useState<number>(3.0); // r in m
  const [omega, setOmega] = useState<number>(1.5); // rad/s
  const [showNonUniform, setShowNonUniform] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [angleRad, setAngleRad] = useState<number>(0);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  // Kinetic formulas
  const vLinear = omega * radius;
  const ac = omega * omega * radius;
  const periodT = (2 * Math.PI) / omega;
  const freqHz = 1 / periodT;
  const at = showNonUniform ? 2.5 : 0.0;
  const aTotal = Math.sqrt(ac * ac + at * at);

  // Animation loop
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAngleRad((prev) => (prev + omega * 0.04) % (2 * Math.PI));
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying, omega]);

  // SVG parameters (center at 140, 130)
  const cx = 140;
  const cy = 130;
  const scale = 24;
  const rPx = radius * scale;

  const px = cx + rPx * Math.cos(angleRad);
  const py = cy - rPx * Math.sin(angleRad);

  // Tangent velocity vector (perpendicular to radius: (-sin, cos))
  const vScale = 8;
  const vxTip = px - Math.sin(angleRad) * vLinear * vScale;
  const vyTip = py - Math.cos(angleRad) * vLinear * vScale;

  // Inward centripetal acceleration vector (pointing toward center: (-cos, sin))
  const aScale = 2.5;
  const acTipX = px - Math.cos(angleRad) * ac * aScale;
  const acTipY = py + Math.sin(angleRad) * ac * aScale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-[#272B4B] shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            <RotateCw className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Uniform Circular Motion (UCM) & Orbit Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Centripetal Engine
        </span>
      </div>

      {/* SVG Canvas & Real-time Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[260px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 280 260">
            <defs>
              <marker id="arr-v-circ" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-ac-circ" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Orbit Circle */}
            <circle cx={cx} cy={cy} r={rPx} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeDasharray="3 3" />

            {/* Orbit Center */}
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
            <text x={cx - 14} y={cy + 14} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">O</text>

            {/* Radius line from center to particle */}
            <line x1={cx} y1={cy} x2={px} y2={py} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="2 2" />

            {/* Centripetal Acceleration Vector (pointing inward to center) */}
            <line
              x1={px}
              y1={py}
              x2={acTipX}
              y2={acTipY}
              stroke="#f43f5e"
              strokeWidth="2.5"
              markerEnd="url(#arr-ac-circ)"
            />
            <text x={(px + acTipX) / 2 - 10} y={(py + acTipY) / 2} fill="#f43f5e" fontSize="9" fontWeight="bold">
              a_c (inward)
            </text>

            {/* Tangent Velocity Vector (perpendicular to radius) */}
            <line
              x1={px}
              y1={py}
              x2={vxTip}
              y2={vyTip}
              stroke="#38bdf8"
              strokeWidth="3"
              markerEnd="url(#arr-v-circ)"
            />
            <text x={vxTip + 4} y={vyTip - 4} fill="#38bdf8" fontSize="10" fontWeight="bold">
              v (tangent)
            </text>

            {/* Orbiting Particle Node */}
            <circle cx={px} cy={py} r="5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Sliders & Kinematic Metrics */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          {/* Controls Bar */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/5">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs font-heading cursor-pointer transition-all"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Rotate'}</span>
            </button>

            <button
              onClick={() => setShowNonUniform(!showNonUniform)}
              className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition-all border cursor-pointer ${
                showNonUniform
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-white/5 text-white/50 border-white/10'
              }`}
            >
              {showNonUniform ? 'Non-Uniform (at ≠ 0)' : 'Uniform (at = 0)'}
            </button>
          </div>

          {/* Radius & Angular Speed Sliders */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Radius (r):</span>
                <span className="font-mono text-cyan-300 font-bold">{radius.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="4.0"
                step="0.5"
                value={radius}
                onChange={(e) => setRadius(parseFloat(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Angular Speed (ω):</span>
                <span className="font-mono text-emerald-300 font-bold">{omega.toFixed(1)} rad/s</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3.0"
                step="0.2"
                value={omega}
                onChange={(e) => setOmega(parseFloat(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          </div>

          {/* Real-time Circular Dynamics Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Linear Speed (v = ωr)</span>
              <span className="text-cyan-300 font-bold text-sm">{vLinear.toFixed(2)} m/s</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Centripetal Accel (ac)</span>
              <span className="text-rose-400 font-bold text-sm">{ac.toFixed(2)} m/s²</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Time Period (T = 2π/ω)</span>
              <span className="text-purple-300 font-bold text-sm">{periodT.toFixed(2)} s</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Frequency (ν = 1/T)</span>
              <span className="text-amber-300 font-bold text-sm">{freqHz.toFixed(2)} Hz</span>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-[#040611] text-[10.5px] text-white/70 font-mono space-y-0.5">
            <div>• Tangential velocity <span className="text-cyan-300 font-bold">v ⊥ r</span> continuously rotates.</div>
            <div>• Centripetal acceleration <span className="text-rose-400 font-bold">a_c = -ω²r</span> points strictly inward to center.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
