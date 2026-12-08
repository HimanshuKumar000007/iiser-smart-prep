import { useState } from 'react';
import { Sliders, Sparkles, RefreshCw, Zap, Compass } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function ConstantAcceleration2DWidget() {
  const [v0x, setV0x] = useState<number>(4.0);
  const [v0y, setV0y] = useState<number>(0.0);
  const [ax, setAx] = useState<number>(1.5);
  const [ay, setAy] = useState<number>(2.0);
  const [tVal, setTVal] = useState<number>(3.0);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  // Kinematic calculations at tVal
  const x = v0x * tVal + 0.5 * ax * tVal * tVal;
  const y = v0y * tVal + 0.5 * ay * tVal * tVal;
  const vx = v0x + ax * tVal;
  const vy = v0y + ay * tVal;
  const speed = Math.sqrt(vx * vx + vy * vy);

  // SVG parameters (origin at 40, 190)
  const ox = 40;
  const oy = 190;
  const scale = 5.5;

  const currentPx = Math.min(290, ox + x * scale);
  const currentPy = Math.max(20, oy - y * scale);

  // Generate 2D trajectory points up to 5s
  const trajectoryPoints: string[] = [];
  for (let s = 0; s <= 5.0; s += 0.2) {
    const px = Math.min(300, ox + (v0x * s + 0.5 * ax * s * s) * scale);
    const py = Math.max(15, oy - (v0y * s + 0.5 * ay * s * s) * scale);
    trajectoryPoints.push(`${px},${py}`);
  }
  const pathD = `M ${trajectoryPoints.join(' L ')}`;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-[#272B4B] shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Sliders className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive 2D Constant Acceleration & Decoupling Lab
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Decoupling Simulator
        </span>
      </div>

      {/* SVG Canvas & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 320 220">
            <defs>
              <marker id="arr-2d-v" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-2d-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
              </marker>
            </defs>

            {/* Axes */}
            <line x1="20" y1={oy} x2="305" y2={oy} stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <line x1={ox} y1="15" x2={ox} y2="210" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <text x="300" y={oy + 14} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">+x</text>
            <text x={ox - 14} y="22" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">+y</text>

            {/* Trajectory */}
            <path d={pathD} fill="none" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="2" strokeDasharray="3 3" />

            {/* Component projections (x-track and y-track) */}
            <line x1={currentPx} y1={oy} x2={currentPx} y2={currentPy} stroke="rgba(56, 189, 248, 0.3)" strokeDasharray="2 2" />
            <line x1={ox} y1={currentPy} x2={currentPx} y2={currentPy} stroke="rgba(251, 191, 36, 0.3)" strokeDasharray="2 2" />

            {/* Particle on x axis (shadow) */}
            <circle cx={currentPx} cy={oy} r="3" fill="#38bdf8" opacity="0.6" />
            {/* Particle on y axis (shadow) */}
            <circle cx={ox} cy={currentPy} r="3" fill="#fbbf24" opacity="0.6" />

            {/* Moving Particle in 2D */}
            <circle cx={currentPx} cy={currentPy} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Velocity vector */}
            <line
              x1={currentPx}
              y1={currentPy}
              x2={currentPx + vx * 2.5}
              y2={currentPy - vy * 2.5}
              stroke="#38bdf8"
              strokeWidth="2.5"
              markerEnd="url(#arr-2d-v)"
            />
          </svg>
        </div>

        {/* Sliders & Math Breakdown */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Time Scrub (t):</span>
              <span className="font-mono text-amber-400 font-bold">{tVal.toFixed(1)} s</span>
            </div>
            <input
              type="range"
              min="0"
              max="5.0"
              step="0.2"
              value={tVal}
              onChange={(e) => setTVal(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>ax:</span>
                <span className="font-mono text-cyan-300 font-bold">{ax.toFixed(1)} m/s²</span>
              </div>
              <input
                type="range"
                min="0"
                max="3.0"
                step="0.5"
                value={ax}
                onChange={(e) => setAx(parseFloat(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>ay:</span>
                <span className="font-mono text-amber-300 font-bold">{ay.toFixed(1)} m/s²</span>
              </div>
              <input
                type="range"
                min="-2.0"
                max="3.0"
                step="0.5"
                value={ay}
                onChange={(e) => setAy(parseFloat(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          {/* Decoupled Readout */}
          <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/20 space-y-1.5 text-xs font-mono">
            <div className="flex justify-between text-cyan-300">
              <span>x-motion (ax = {ax}):</span>
              <span>x = {x.toFixed(1)} m | vx = {vx.toFixed(1)} m/s</span>
            </div>
            <div className="flex justify-between text-amber-300">
              <span>y-motion (ay = {ay}):</span>
              <span>y = {y.toFixed(1)} m | vy = {vy.toFixed(1)} m/s</span>
            </div>
            <div className="flex justify-between text-white/90 pt-1 border-t border-white/10 font-bold">
              <span>2D Net Speed:</span>
              <span className="text-emerald-400">|v| = {speed.toFixed(2)} m/s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
