import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function PVAAnalyzerLab() {
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [omega, setOmega] = useState<number>(3.0); // rad/s
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const pvaCanvasRef = useRef<HTMLCanvasElement>(null);
  const phaseCanvasRef = useRef<HTMLCanvasElement>(null);

  const vMax = amplitude * omega; // mm/s
  const aMax = amplitude * Math.pow(omega, 2); // mm/s^2

  const currentX = amplitude * Math.cos(omega * time);
  const currentV = -vMax * Math.sin(omega * time);
  const currentA = -aMax * Math.cos(omega * time);

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05);
      lastStamp = stamp;

      if (isRunning) {
        setTime((prev) => prev + dt);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning]);

  // Render 3 Synchronized Waveforms: x(t), v(t), a(t)
  useEffect(() => {
    const canvas = pvaCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const rowH = h / 3;

    // Draw row 1: x(t)
    drawWave(ctx, 0, rowH, '#f59e0b', 'x(t) [Displacement]', (t) => amplitude * Math.cos(omega * t), amplitude);
    // Draw row 2: v(t)
    drawWave(ctx, rowH, rowH, '#38bdf8', 'v(t) [Velocity (Leads by π/2)]', (t) => -vMax * Math.sin(omega * t), vMax);
    // Draw row 3: a(t)
    drawWave(ctx, 2 * rowH, rowH, '#f43f5e', 'a(t) [Acceleration (Leads by π)]', (t) => -aMax * Math.cos(omega * t), aMax);

    // Draw Synchronized Vertical Time Cursor
    const period = (2 * Math.PI) / omega;
    const normT = (time % (2 * period)) / (2 * period);
    const cursorX = normT * w;

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cursorX, 0);
    ctx.lineTo(cursorX, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dots on each wave at cursor
    drawPoint(ctx, cursorX, rowH / 2 - (currentX / amplitude) * (rowH * 0.38), '#f59e0b');
    drawPoint(ctx, cursorX, rowH + rowH / 2 - (currentV / vMax) * (rowH * 0.38), '#38bdf8');
    drawPoint(ctx, cursorX, 2 * rowH + rowH / 2 - (currentA / aMax) * (rowH * 0.38), '#f43f5e');
  }, [time, amplitude, omega, currentX, currentV, currentA, vMax, aMax]);

  // Helper to draw an individual waveform strip
  const drawWave = (
    ctx: CanvasRenderingContext2D,
    topY: number,
    height: number,
    color: string,
    label: string,
    calcVal: (t: number) => number,
    maxVal: number
  ) => {
    const w = ctx.canvas.width;
    const cy = topY + height / 2;

    // Baseline
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();

    // Label
    ctx.fillStyle = color;
    ctx.font = '9.5px monospace';
    ctx.fillText(label, 8, topY + 12);

    // Wave curve over 2 periods
    const period = (2 * Math.PI) / omega;
    const totalSimTime = 2 * period;
    const maxDrawAmp = height * 0.38;

    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let px = 0; px <= w; px += 2) {
      const t = (px / w) * totalSimTime;
      const val = calcVal(t);
      const py = cy - (val / maxVal) * maxDrawAmp;
      if (px === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  };

  const drawPoint = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.stroke();
  };

  // Render Phase-Space Ellipse: v vs x
  useEffect(() => {
    const canvas = phaseCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    const rX = 65; // scale for x
    const rY = 55; // scale for v

    // Draw Axes
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(15, cy);
    ctx.lineTo(w - 15, cy);
    ctx.moveTo(cx, 15);
    ctx.lineTo(cx, h - 15);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.fillText('+x', w - 24, cy - 4);
    ctx.fillText('+v', cx + 4, 22);

    // Phase-space Ellipse: (x/A)^2 + (v/Aω)^2 = 1
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rX, rY, 0, 0, 2 * Math.PI);
    ctx.stroke();

    // Current State Point (x(t), v(t))
    const pX = cx + (currentX / amplitude) * rX;
    const pY = cy - (currentV / vMax) * rY; // negative since upward is +v

    // Radius line in phase space
    ctx.strokeStyle = '#a855f7';
    ctx.setLineDash([2, 2]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(pX, pY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Point
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(pX, pY, 5.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.font = '9px monospace';
    ctx.fillText('(x, v)', pX + 8, pY - 4);
  }, [currentX, currentV, amplitude, vMax]);

  const handleReset = () => {
    setTime(0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              Position–Velocity–Acceleration Dynamic Analyzer
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Compare <span className="text-amber-400">x(t)</span>, <span className="text-sky-400">v(t)</span>, and <span className="text-rose-400">a(t)</span> phase relationships alongside the phase-space ellipse.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Reset Time"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Synchronized 3-Row Graph + Phase Space View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left 2 Cols: 3 Synchronized Waveforms */}
        <div className="lg:col-span-2 flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Synchronized Kinematic Traces</span>
            <span className="text-amber-400">Vertical cursor = Current Time</span>
          </div>
          <canvas
            ref={pvaCanvasRef}
            width={480}
            height={210}
            className="w-full h-52 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Right Col: Phase Space Ellipse */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Phase Space (v vs x)</span>
            <span className="text-purple-400 font-mono">Ellipse</span>
          </div>
          <canvas
            ref={phaseCanvasRef}
            width={240}
            height={210}
            className="w-full h-52 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Live Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Displacement x(t)</span>
          <span className="text-amber-400 font-bold text-sm">
            {currentX > 0 ? `+${currentX.toFixed(1)}` : currentX.toFixed(1)} mm
          </span>
          <span className="text-[9.5px] text-white/40 block mt-0.5">Max: {amplitude} mm</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Velocity v(t)</span>
          <span className="text-sky-400 font-bold text-sm">
            {currentV > 0 ? `+${currentV.toFixed(1)}` : currentV.toFixed(1)} mm/s
          </span>
          <span className="text-[9.5px] text-white/40 block mt-0.5">v_max: {vMax.toFixed(1)} mm/s</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Acceleration a(t)</span>
          <span className="text-rose-400 font-bold text-sm">
            {(currentA / 1000).toFixed(2)} m/s²
          </span>
          <span className="text-[9.5px] text-white/40 block mt-0.5">a_max: {(aMax / 1000).toFixed(2)} m/s²</span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Phase Leads</span>
          <span className="text-purple-400 font-bold text-xs block">v leads x by 90°</span>
          <span className="text-rose-400 font-bold text-xs block">a leads x by 180°</span>
        </div>
      </div>

      {/* Sliders */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Amplitude (A):</span>
              <span className="text-amber-400 font-bold">{amplitude} mm</span>
            </div>
            <input
              type="range"
              min="10"
              max="80"
              step="5"
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Angular Frequency (ω):</span>
              <span className="text-sky-400 font-bold">{omega.toFixed(1)} rad/s</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="6.0"
              step="0.5"
              value={omega}
              onChange={(e) => setOmega(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-white/5">
          <button
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs text-white/40 hover:text-amber-400 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quadrature Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Key Phase Quadrature Insights:</strong>
            <br />
            1. When displacement is maximum (<InlineMath math="x = \pm A" />), velocity is zero (<InlineMath math="v = 0" />) and acceleration is maximum (<InlineMath math="|a| = \omega^2 A" />).
            <br />
            2. When displacement is zero (<InlineMath math="x = 0" />, mean position), speed is maximum (<InlineMath math="|v| = A\omega" />) and acceleration is zero (<InlineMath math="a = 0" />).
            <br />
            3. In phase space, the trajectory <InlineMath math="(x(t), v(t))" /> traces a clockwise ellipse with horizontal semi-axis <InlineMath math="A" /> and vertical semi-axis <InlineMath math="A\omega" />.
          </div>
        )}
      </div>
    </div>
  );
}
