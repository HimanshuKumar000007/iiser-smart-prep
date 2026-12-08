import { useState, useEffect } from 'react';
import { Activity, Sparkles, Play, Pause, RotateCcw, Compass } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function PlaneTrajectoryWidget() {
  const [time, setTime] = useState<number>(2.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [motionType, setMotionType] = useState<'curve' | 'cycloid'>('curve');

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev >= 5.0) return 0;
        return parseFloat((prev + 0.05).toFixed(2));
      });
    }, 50);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Curve Parametric Equations:
  // x(t) = 2.0 * t
  // y(t) = 3.0 * t - 0.6 * t^2
  // vx(t) = 2.0, vy(t) = 3.0 - 1.2 * t
  // ax(t) = 0.0, ay(t) = -1.2
  const t = time;
  const x = 2.0 * t;
  const y = 3.0 * t - 0.6 * t * t;
  const vx = 2.0;
  const vy = 3.0 - 1.2 * t;
  const speed = Math.sqrt(vx * vx + vy * vy);
  const ax = 0.0;
  const ay = -1.2;

  // SVG coordinates: origin at bottom-left (40, 180)
  const ox = 40;
  const oy = 180;
  const scale = 22;

  const currentPx = ox + x * scale;
  const currentPy = oy - y * scale;

  // Velocity vector tip for SVG
  const vScale = 14;
  const vTipX = currentPx + vx * vScale;
  const vTipY = currentPy - vy * vScale;

  // Acceleration vector tip for SVG
  const aScale = 25;
  const aTipX = currentPx + ax * aScale;
  const aTipY = currentPy - ay * aScale;

  // Generate path points
  const points: string[] = [];
  for (let s = 0; s <= 5.0; s += 0.1) {
    const px = ox + (2.0 * s) * scale;
    const py = oy - (3.0 * s - 0.6 * s * s) * scale;
    points.push(`${px},${py}`);
  }
  const pathData = `M ${points.join(' L ')}`;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-[#272B4B] shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Activity className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive 2D Parametric Trajectory & Tangent Velocity Simulator
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Kinematics Lab
        </span>
      </div>

      {/* SVG Canvas & Playback */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[250px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 320 220">
            <defs>
              <marker id="arr-v-tangent" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-a-inward" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
              <marker id="arr-r-pos" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1={oy} x2="300" y2={oy} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <line x1={ox} y1="20" x2={ox} y2="200" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <text x="295" y={oy + 14} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x (m)</text>
            <text x={ox - 16} y="25" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">y (m)</text>
            <circle cx={ox} cy={oy} r="3" fill="#ffffff" />

            {/* The Continuous Curved Trajectory Path */}
            <path d={pathData} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="4 4" />

            {/* Position Vector r(t) from Origin to Particle */}
            <line
              x1={ox}
              y1={oy}
              x2={currentPx}
              y2={currentPy}
              stroke="#a78bfa"
              strokeWidth="1.8"
              strokeDasharray="2 2"
              markerEnd="url(#arr-r-pos)"
            />

            {/* Acceleration Vector a(t) - pointing downward */}
            <line
              x1={currentPx}
              y1={currentPy}
              x2={aTipX}
              y2={aTipY}
              stroke="#f43f5e"
              strokeWidth="2.5"
              markerEnd="url(#arr-a-inward)"
            />
            <text x={aTipX + 4} y={aTipY + 4} fill="#f43f5e" fontSize="10" fontWeight="bold">
              a = -1.2 ĵ
            </text>

            {/* Instantaneous Velocity Vector v(t) - STRICTLY TANGENT TO CURVE */}
            <line
              x1={currentPx}
              y1={currentPy}
              x2={vTipX}
              y2={vTipY}
              stroke="#38bdf8"
              strokeWidth="3"
              markerEnd="url(#arr-v-tangent)"
            />
            <text x={vTipX + 6} y={vTipY - 4} fill="#38bdf8" fontSize="11" fontWeight="bold">
              v (tangent)
            </text>

            {/* Moving Particle Node */}
            <circle cx={currentPx} cy={currentPy} r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Sliders & Numerical Status */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          {/* Playback Controls */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-heading cursor-pointer transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play Motion'}</span>
              </button>
              <button
                onClick={() => { setTime(0); setIsPlaying(false); }}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
                title="Reset Time"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="font-mono text-cyan-300 font-bold text-sm">t = {time.toFixed(2)} s</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Time Scrub (t):</span>
              <span className="font-mono text-white/50">{time.toFixed(2)} / 5.00 s</span>
            </div>
            <input
              type="range"
              min="0"
              max="5.0"
              step="0.05"
              value={time}
              onChange={(e) => { setTime(parseFloat(e.target.value)); setIsPlaying(false); }}
              className="w-full accent-cyan-400"
            />
          </div>

          {/* Dynamic Kinematic Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-0.5">
              <span className="text-[10px] text-purple-300 block">Position r(t):</span>
              <span className="text-white font-bold">({x.toFixed(2)} î + {y.toFixed(2)} ĵ) m</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-0.5">
              <span className="text-[10px] text-cyan-300 block">Velocity v = dr/dt:</span>
              <span className="text-cyan-300 font-bold">({vx.toFixed(2)} î + {vy.toFixed(2)} ĵ) m/s</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-0.5">
              <span className="text-[10px] text-amber-300 block">Instantaneous Speed:</span>
              <span className="text-amber-300 font-bold">|v| = {speed.toFixed(2)} m/s</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-0.5">
              <span className="text-[10px] text-rose-300 block">Acceleration a = dv/dt:</span>
              <span className="text-rose-400 font-bold">-1.20 ĵ m/s²</span>
            </div>
          </div>

          <p className="text-[11px] text-white/60 leading-tight">
            💡 Notice that velocity <span className="font-mono text-cyan-300">v</span> is strictly <strong>tangential</strong> to the dotted trajectory at every single instant, whereas acceleration <span className="font-mono text-rose-400">a</span> points downward toward the inside of the trajectory curvature.
          </p>
        </div>
      </div>
    </div>
  );
}
