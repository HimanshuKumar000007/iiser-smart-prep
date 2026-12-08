import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Activity, HelpCircle } from 'lucide-react';

type MotionType = 'ucm' | 'spring' | 'pendulum';

export function PeriodicMotionLab() {
  const [motionType, setMotionType] = useState<MotionType>('spring');
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [period, setPeriod] = useState<number>(2.0); // s
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graphCanvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<{ t: number; x: number }[]>([]);

  const omega = (2 * Math.PI) / period;
  const currentDisplacement = amplitude * Math.cos(omega * time);
  const currentVelocity = -amplitude * omega * Math.sin(omega * time);

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05);
      lastStamp = stamp;

      if (isRunning) {
        setTime((prev) => {
          const nextTime = prev + dt;
          // record history for graph
          const instX = amplitude * Math.cos(omega * nextTime);
          historyRef.current.push({ t: nextTime, x: instX });
          if (historyRef.current.length > 300) {
            historyRef.current.shift();
          }
          return nextTime;
        });
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, omega, amplitude]);

  // Draw main physical motion
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const centerX = w / 2;
    const centerY = h / 2;
    const scale = 1.3; // scale mm to pixels

    if (motionType === 'spring') {
      // Draw background track
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(30, centerY + 30);
      ctx.lineTo(w - 30, centerY + 30);
      ctx.stroke();

      // Left support wall
      ctx.fillStyle = '#334155';
      ctx.fillRect(30, centerY - 40, 12, 70);
      for (let y = centerY - 35; y <= centerY + 25; y += 10) {
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(30, y);
        ctx.lineTo(20, y + 10);
        ctx.stroke();
      }

      // Mean position reference line
      ctx.strokeStyle = '#3b82f6';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY - 45);
      ctx.lineTo(centerX, centerY + 45);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#60a5fa';
      ctx.font = '10px monospace';
      ctx.fillText('x = 0 (Mean)', centerX - 30, centerY - 50);

      // Block position
      const blockX = centerX + currentDisplacement * scale;
      const blockWidth = 44;
      const blockHeight = 44;
      const blockY = centerY + 30 - blockHeight;

      // Draw coiled spring from left wall (x=42) to block left edge
      const springStart = 42;
      const springEnd = blockX - blockWidth / 2;
      const coils = 14;
      const coilLength = (springEnd - springStart) / coils;

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(springStart, centerY);
      for (let i = 0; i <= coils; i++) {
        const cx = springStart + i * coilLength;
        const cy = i % 2 === 0 ? centerY - 14 : centerY + 14;
        if (i === 0 || i === coils) {
          ctx.lineTo(cx, centerY);
        } else {
          ctx.lineTo(cx, cy);
        }
      }
      ctx.stroke();

      // Draw Block
      const grad = ctx.createLinearGradient(blockX - blockWidth / 2, blockY, blockX + blockWidth / 2, blockY + blockHeight);
      grad.addColorStop(0, '#f59e0b');
      grad.addColorStop(1, '#d97706');
      ctx.fillStyle = grad;
      ctx.fillRect(blockX - blockWidth / 2, blockY, blockWidth, blockHeight);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(blockX - blockWidth / 2, blockY, blockWidth, blockHeight);

      // Block label
      ctx.fillStyle = '#000000';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('m', blockX, blockY + 26);
      ctx.textAlign = 'left';

      // Extreme limits marks
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 3]);
      // +A
      ctx.beginPath();
      ctx.moveTo(centerX + amplitude * scale, centerY - 35);
      ctx.lineTo(centerX + amplitude * scale, centerY + 35);
      ctx.stroke();
      // -A
      ctx.beginPath();
      ctx.moveTo(centerX - amplitude * scale, centerY - 35);
      ctx.lineTo(centerX - amplitude * scale, centerY + 35);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (motionType === 'ucm') {
      // Uniform Circular Motion representation
      const r = amplitude * scale;

      // Circle track
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, 2 * Math.PI);
      ctx.stroke();

      // Axes
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(centerX - r - 20, centerY);
      ctx.lineTo(centerX + r + 20, centerY);
      ctx.moveTo(centerX, centerY - r - 20);
      ctx.lineTo(centerX, centerY + r + 20);
      ctx.stroke();

      // Particle on circle
      const angle = omega * time;
      const px = centerX + r * Math.cos(angle);
      const py = centerY - r * Math.sin(angle); // negative for standard counter-clockwise

      // Radius vector
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(px, py);
      ctx.stroke();

      // Projected particle on X axis
      const projX = centerX + r * Math.cos(angle);
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(projX, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Particle on circle body
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, 2 * Math.PI);
      ctx.fill();

      // Projected point on diameter
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(projX, centerY, 8, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.font = '10px monospace';
      ctx.fillText('Projected SHM', projX - 35, centerY + 22);
    } else {
      // Simple Pendulum
      const pivotX = centerX;
      const pivotY = 25;
      const rodLength = 110;
      const maxTheta = 0.45; // rad
      const theta = (amplitude / 80) * maxTheta * Math.cos(omega * time);

      const bobX = pivotX + rodLength * Math.sin(theta);
      const bobY = pivotY + rodLength * Math.cos(theta);

      // Pivot
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, 5, 0, 2 * Math.PI);
      ctx.fill();

      // Mean vertical dashed line
      ctx.strokeStyle = '#334155';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(pivotX, pivotY + rodLength + 20);
      ctx.stroke();
      ctx.setLineDash([]);

      // String
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Bob
      const bGrad = ctx.createRadialGradient(bobX - 4, bobY - 4, 2, bobX, bobY, 14);
      bGrad.addColorStop(0, '#fde047');
      bGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bobX, bobY, 13, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }, [motionType, currentDisplacement, amplitude, omega, time]);

  // Draw displacement-time waveform graph
  useEffect(() => {
    const canvas = graphCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const centerY = h / 2;

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    // Center horizontal axis (x = 0)
    ctx.moveTo(0, centerY);
    ctx.lineTo(w, centerY);
    // +A and -A limits
    const maxGraphAmp = 38;
    ctx.moveTo(0, centerY - maxGraphAmp);
    ctx.lineTo(w, centerY - maxGraphAmp);
    ctx.moveTo(0, centerY + maxGraphAmp);
    ctx.lineTo(w, centerY + maxGraphAmp);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.fillText('+A', 5, centerY - maxGraphAmp + 10);
    ctx.fillText(' 0', 5, centerY + 3);
    ctx.fillText('-A', 5, centerY + maxGraphAmp - 3);

    // Plot history curve
    const history = historyRef.current;
    if (history.length > 1) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const step = w / 300;
      for (let i = 0; i < history.length; i++) {
        const px = i * step;
        const normalizedX = (history[i].x / 80) * maxGraphAmp;
        const py = centerY - normalizedX;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current head marker
      const lastX = (history.length - 1) * step;
      const lastY = centerY - (history[history.length - 1].x / 80) * maxGraphAmp;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(lastX, lastY, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
  }, [time]);

  const handleReset = () => {
    setTime(0);
    historyRef.current = [];
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              Periodic Motion & Oscillation Explorer
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Compare Uniform Circular Motion, Spring-Mass SHM, and Pendular Oscillation in real time.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => {
              setMotionType('spring');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              motionType === 'spring' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Spring-Mass
          </button>
          <button
            onClick={() => {
              setMotionType('ucm');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              motionType === 'ucm' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Circular (UCM)
          </button>
          <button
            onClick={() => {
              setMotionType('pendulum');
              handleReset();
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              motionType === 'pendulum' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Pendulum
          </button>
        </div>
      </div>

      {/* Canvases Viewport: Physical Motion + Dynamic Waveform */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Physical Simulation View</span>
            <span className="text-amber-400">
              {motionType === 'spring' ? 'Linear SHM' : motionType === 'ucm' ? 'Rotational UCM' : 'Angular Oscillation'}
            </span>
          </div>
          <canvas
            ref={canvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Displacement-Time Waveform */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Live Displacement-Time Waveform x(t)</span>
            <span className="text-sky-400 font-mono">T = {period.toFixed(1)} s</span>
          </div>
          <canvas
            ref={graphCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Live Physical Telemetry */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Displacement x(t)</span>
          <span className="text-amber-400 font-bold text-sm">
            {currentDisplacement > 0 ? `+${currentDisplacement.toFixed(1)}` : currentDisplacement.toFixed(1)} mm
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Velocity v(t)</span>
          <span className="text-sky-400 font-bold text-sm">
            {currentVelocity > 0 ? `+${currentVelocity.toFixed(1)}` : currentVelocity.toFixed(1)} mm/s
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Frequency f = 1/T</span>
          <span className="text-emerald-400 font-bold text-sm">
            {(1 / period).toFixed(2)} Hz
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Path in 1 Cycle (4A)</span>
          <span className="text-purple-400 font-bold text-sm">
            {(4 * amplitude).toFixed(0)} mm
          </span>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Amplitude Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Amplitude (A):</span>
              <span className="text-amber-400 font-bold">{amplitude} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="80"
              step="5"
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Time Period Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Time Period (T):</span>
              <span className="text-sky-400 font-bold">{period.toFixed(1)} s</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="4.0"
              step="0.2"
              value={period}
              onChange={(e) => setPeriod(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>
        </div>

        {/* Playback Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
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

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs text-white/40 hover:text-amber-400 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Lab Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Key Insight:</strong> Uniform circular motion is <em>periodic</em> (it repeats every period $T$), but it is <em>not oscillatory</em> because it does not move to-and-fro across a mean equilibrium position. However, the horizontal orthogonal projection of circular motion executes exact Simple Harmonic Motion! Notice how 1 full oscillation traces a distance of exactly $4A$ ($+A \to 0 \to -A \to 0 \to +A$), while its net displacement is zero.
          </div>
        )}
      </div>
    </div>
  );
}
