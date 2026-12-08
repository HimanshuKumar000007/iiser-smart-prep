import { useState, useEffect } from 'react';
import { Target, Sparkles, Play, Pause, RotateCcw, Sliders, Layers } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function ProjectileSimulatorWidget() {
  const [speed, setSpeed] = useState<number>(25.0); // u in m/s
  const [angleDeg, setAngleDeg] = useState<number>(45); // theta in deg
  const [initialHeight, setInitialHeight] = useState<number>(0); // h0 in m
  const [gVal, setGVal] = useState<number>(9.8);
  const [showComplementary, setShowComplementary] = useState<boolean>(false);

  const [simTime, setSimTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const rad = (angleDeg * Math.PI) / 180;
  const ux = speed * Math.cos(rad);
  const uy = speed * Math.sin(rad);

  // Time of flight: y(T) = h0 + uy*T - 0.5*g*T^2 = 0
  // 0.5*g*T^2 - uy*T - h0 = 0
  const discriminant = uy * uy + 2 * gVal * initialHeight;
  const totalFlightTime = (uy + Math.sqrt(Math.max(0, discriminant))) / gVal;

  // Maximum height above ground
  const maxH = initialHeight + (uy * uy) / (2 * gVal);
  const timeToApex = uy / gVal;

  // Horizontal range
  const range = ux * totalFlightTime;

  // Current particle position at simTime
  const curT = Math.min(simTime, totalFlightTime);
  const curX = ux * curT;
  const curY = Math.max(0, initialHeight + uy * curT - 0.5 * gVal * curT * curT);
  const curVx = ux;
  const curVy = uy - gVal * curT;
  const curSpeed = Math.sqrt(curVx * curVx + curVy * curVy);

  // Animation ticker
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSimTime((prev) => {
        if (prev >= totalFlightTime) {
          setIsPlaying(false);
          return totalFlightTime;
        }
        return prev + 0.04;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying, totalFlightTime]);

  // Complementary angle (90 - theta)
  const compAngleDeg = 90 - angleDeg;
  const compRad = (compAngleDeg * Math.PI) / 180;
  const compUx = speed * Math.cos(compRad);
  const compUy = speed * Math.sin(compRad);
  const compFlightTime = (compUy + Math.sqrt(Math.max(0, compUy * compUy + 2 * gVal * initialHeight))) / gVal;

  // SVG scaling: canvas 340x230
  // Max expected range ~75m, max expected H ~35m
  const ox = 30;
  const oy = 195;
  const scaleX = 3.6;
  const scaleY = 3.8;

  // Generate primary trajectory path points
  const trajPoints: string[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = (totalFlightTime * i) / steps;
    const px = ox + (ux * t) * scaleX;
    const py = oy - (initialHeight + uy * t - 0.5 * gVal * t * t) * scaleY;
    trajPoints.push(`${px},${py}`);
  }
  const primaryPathD = `M ${trajPoints.join(' L ')}`;

  // Generate complementary trajectory path points
  const compPoints: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (compFlightTime * i) / steps;
    const px = ox + (compUx * t) * scaleX;
    const py = oy - (initialHeight + compUy * t - 0.5 * gVal * t * t) * scaleY;
    compPoints.push(`${px},${py}`);
  }
  const compPathD = `M ${compPoints.join(' L ')}`;

  const currentSvgX = ox + curX * scaleX;
  const currentSvgY = oy - curY * scaleY;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-[#272B4B] shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Target className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Projectile Motion Simulator & Ballistic Engine
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Ballistics Lab
        </span>
      </div>

      {/* SVG Canvas & Real-time Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[250px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 340 230">
            <defs>
              <marker id="arr-vx" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
              </marker>
              <marker id="arr-vy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24" />
              </marker>
            </defs>

            {/* Ground & Platform */}
            <line x1="15" y1={oy} x2="330" y2={oy} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
            <text x="315" y={oy + 14} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">x</text>

            {/* Elevated Cliff if initialHeight > 0 */}
            {initialHeight > 0 && (
              <rect
                x={ox - 15}
                y={oy - initialHeight * scaleY}
                width="15"
                height={initialHeight * scaleY}
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.2)"
              />
            )}

            {/* Complementary Trajectory (dashed purple) */}
            {showComplementary && initialHeight === 0 && (
              <path d={compPathD} fill="none" stroke="#a78bfa" strokeWidth="1.8" strokeDasharray="3 3" opacity="0.6" />
            )}

            {/* Primary Trajectory (solid cyan) */}
            <path d={primaryPathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

            {/* Apex Marker */}
            {timeToApex > 0 && timeToApex < totalFlightTime && (
              <>
                <circle cx={ox + (ux * timeToApex) * scaleX} cy={oy - maxH * scaleY} r="3" fill="#fbbf24" />
                <text
                  x={ox + (ux * timeToApex) * scaleX - 18}
                  y={oy - maxH * scaleY - 6}
                  fill="#fbbf24"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  H_max: {maxH.toFixed(1)}m
                </text>
              </>
            )}

            {/* Landing Range Marker */}
            <circle cx={ox + range * scaleX} cy={oy} r="3" fill="#34d399" />
            <text
              x={ox + range * scaleX - 12}
              y={oy + 14}
              fill="#34d399"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
            >
              R: {range.toFixed(1)}m
            </text>

            {/* Animated Projectile Particle */}
            <circle cx={currentSvgX} cy={currentSvgY} r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />

            {/* Velocity component arrows on particle */}
            {/* vx (green horizontal) */}
            <line
              x1={currentSvgX}
              y1={currentSvgY}
              x2={currentSvgX + curVx * 1.2}
              y2={currentSvgY}
              stroke="#34d399"
              strokeWidth="2"
              markerEnd="url(#arr-vx)"
            />
            {/* vy (amber vertical) */}
            {Math.abs(curVy) > 0.5 && (
              <line
                x1={currentSvgX}
                y1={currentSvgY}
                x2={currentSvgX}
                y2={currentSvgY - curVy * 1.2}
                stroke="#fbbf24"
                strokeWidth="2"
                markerEnd="url(#arr-vy)"
              />
            )}
          </svg>
        </div>

        {/* Sliders & Real-Time Data */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          {/* Controls Bar */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs font-heading cursor-pointer transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Fire'}</span>
              </button>
              <button
                onClick={() => { setSimTime(0); setIsPlaying(false); }}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={() => setShowComplementary(!showComplementary)}
              className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition-all border cursor-pointer ${
                showComplementary
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  : 'bg-white/5 text-white/50 border-white/10'
              }`}
            >
              Comp. Angle ({compAngleDeg}°)
            </button>
          </div>

          {/* Speed & Angle Sliders */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Speed (u):</span>
                <span className="font-mono text-cyan-300 font-bold">{speed} m/s</span>
              </div>
              <input
                type="range"
                min="10"
                max="40"
                step="1"
                value={speed}
                onChange={(e) => { setSpeed(parseFloat(e.target.value)); setSimTime(0); }}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Angle (θ):</span>
                <span className="font-mono text-purple-300 font-bold">{angleDeg}°</span>
              </div>
              <input
                type="range"
                min="15"
                max="75"
                step="5"
                value={angleDeg}
                onChange={(e) => { setAngleDeg(parseInt(e.target.value, 10)); setSimTime(0); }}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          {/* Elevated Cliff Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Platform Height (h₀):</span>
              <span className="font-mono text-amber-300 font-bold">{initialHeight} m</span>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              step="5"
              value={initialHeight}
              onChange={(e) => { setInitialHeight(parseInt(e.target.value, 10)); setSimTime(0); }}
              className="w-full accent-amber-400"
            />
          </div>

          {/* Key Ballistic Metric Cards */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Flight Time (T)</span>
              <span className="text-cyan-300 font-bold text-sm">{totalFlightTime.toFixed(2)} s</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Max Height (H)</span>
              <span className="text-amber-300 font-bold text-sm">{maxH.toFixed(1)} m</span>
            </div>
            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
              <span className="text-[10px] text-white/40 block">Range (R)</span>
              <span className="text-emerald-400 font-bold text-sm">{range.toFixed(1)} m</span>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-[#040611] text-[11px] text-white/70 space-y-0.5 font-mono">
            <div className="flex justify-between">
              <span>vx = u cos θ: <strong className="text-emerald-400">{curVx.toFixed(1)} m/s</strong> (Constant)</span>
              <span>vy(t): <strong className="text-amber-400">{curVy.toFixed(1)} m/s</strong></span>
            </div>
            <div className="flex justify-between text-white/50 text-[10px]">
              <span>Instant speed: |v| = {curSpeed.toFixed(1)} m/s</span>
              <span>At apex: vy = 0 m/s</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
