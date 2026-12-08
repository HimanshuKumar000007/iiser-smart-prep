import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, FastForward, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function CircularProjectionLab() {
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [omega, setOmega] = useState<number>(2.5); // rad/s
  const [phaseDeg, setPhaseDeg] = useState<number>(0);
  const [axisMode, setAxisMode] = useState<'x' | 'y' | 'both'>('x');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const circleCanvasRef = useRef<HTMLCanvasElement>(null);
  const graphCanvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<{ t: number; x: number; y: number }[]>([]);

  const phiRad = (phaseDeg * Math.PI) / 180;
  const currentAngle = omega * time + phiRad;
  const currentX = amplitude * Math.cos(currentAngle);
  const currentY = amplitude * Math.sin(currentAngle);
  const currentVx = -amplitude * omega * Math.sin(currentAngle);
  const currentAx = -Math.pow(omega, 2) * currentX;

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
          const theta = omega * nextTime + phiRad;
          const instX = amplitude * Math.cos(theta);
          const instY = amplitude * Math.sin(theta);
          historyRef.current.push({ t: nextTime, x: instX, y: instY });
          if (historyRef.current.length > 260) {
            historyRef.current.shift();
          }
          return nextTime;
        });
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, omega, amplitude, phiRad]);

  // Render Reference Circle Canvas
  useEffect(() => {
    const canvas = circleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const scale = 1.3;
    const r = amplitude * scale;

    // Background circle
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.stroke();

    // Coordinate Axes
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(15, cy);
    ctx.lineTo(w - 15, cy);
    ctx.moveTo(cx, 15);
    ctx.lineTo(cx, h - 15);
    ctx.stroke();

    // Particle on Reference Circle
    const px = cx + r * Math.cos(currentAngle);
    const py = cy - r * Math.sin(currentAngle); // negative for counterclockwise standard

    // Radius Vector
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Projection onto X-axis (Horizontal Diameter)
    if (axisMode === 'x' || axisMode === 'both') {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Projected Point on X-axis
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, cy, 7, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Velocity tangent vector on circle
      const vLen = 22;
      const vxEnd = px - vLen * Math.sin(currentAngle);
      const vyEnd = py - vLen * Math.cos(currentAngle);
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(vxEnd, vyEnd);
      ctx.stroke();
    }

    // Projection onto Y-axis (Vertical Diameter)
    if (axisMode === 'y' || axisMode === 'both') {
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(cx, py);
      ctx.stroke();
      ctx.setLineDash([]);

      // Projected Point on Y-axis
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(cx, py, 7, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Rotating Particle Body on Circle
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, py, 6.5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText('P(t)', px + 9, py - 4);
    ctx.fillText('O', cx - 12, cy + 12);
  }, [amplitude, currentAngle, axisMode]);

  // Render Synchronous Waveform Canvas
  useEffect(() => {
    const canvas = graphCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cy = h / 2;
    const maxGraphAmp = 38;

    // Grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.moveTo(0, cy - maxGraphAmp);
    ctx.lineTo(w, cy - maxGraphAmp);
    ctx.moveTo(0, cy + maxGraphAmp);
    ctx.lineTo(w, cy + maxGraphAmp);
    ctx.stroke();

    ctx.fillStyle = '#64748b';
    ctx.font = '9px monospace';
    ctx.fillText('+A', 5, cy - maxGraphAmp + 10);
    ctx.fillText(' 0', 5, cy + 3);
    ctx.fillText('-A', 5, cy + maxGraphAmp - 3);

    // Plot Synchronous Waveform
    const history = historyRef.current;
    if (history.length > 1) {
      const step = w / 260;

      // X-projection curve (Cosine in amber)
      if (axisMode === 'x' || axisMode === 'both') {
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i < history.length; i++) {
          const px = i * step;
          const py = cy - (history[i].x / 70) * maxGraphAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Y-projection curve (Sine in emerald)
      if (axisMode === 'y' || axisMode === 'both') {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < history.length; i++) {
          const px = i * step;
          const py = cy - (history[i].y / 70) * maxGraphAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Marker on curve head
      const lastX = (history.length - 1) * step;
      const lastY = cy - (history[history.length - 1].x / 70) * maxGraphAmp;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(lastX, lastY, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
  }, [time, axisMode]);

  const handleReset = () => {
    setTime(0);
    historyRef.current = [];
  };

  const handleStep = () => {
    setIsRunning(false);
    setTime((prev) => prev + 0.05);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header & Axis Projection Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              Uniform Circular Motion to SHM Projection Lab
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Geometric proof: The orthogonal projection of UCM on any diameter executes exact SHM.
          </p>
        </div>

        {/* Projection Axis Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => setAxisMode('x')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              axisMode === 'x' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            X-Diameter (cos)
          </button>
          <button
            onClick={() => setAxisMode('y')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              axisMode === 'y' ? 'bg-emerald-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Y-Diameter (sin)
          </button>
          <button
            onClick={() => setAxisMode('both')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              axisMode === 'both' ? 'bg-purple-500 text-white font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Both Axes
          </button>
        </div>
      </div>

      {/* Split-Screen Canvases: Reference Circle (Left) vs Synchronous Waveform (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Reference Circle */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Reference Circle (Radius A)</span>
            <span className="text-sky-400 font-mono">
              θ(t) = {((currentAngle % (2 * Math.PI)) * (180 / Math.PI)).toFixed(0)}°
            </span>
          </div>
          <canvas
            ref={circleCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Right: Synchronous Waveform */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Synchronous Projected Waveform</span>
            <span className="text-amber-400 font-mono">x(t) = A cos(ωt + φ)</span>
          </div>
          <canvas
            ref={graphCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Projected x(t)</span>
          <span className="text-amber-400 font-bold text-sm">
            {currentX > 0 ? `+${currentX.toFixed(1)}` : currentX.toFixed(1)} mm
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Velocity v_x(t)</span>
          <span className="text-purple-400 font-bold text-sm">
            {currentVx > 0 ? `+${currentVx.toFixed(1)}` : currentVx.toFixed(1)} mm/s
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Acceleration a_x(t)</span>
          <span className="text-rose-400 font-bold text-sm">
            {(currentAx / 1000).toFixed(2)} m/s²
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Revolution Period T</span>
          <span className="text-sky-400 font-bold text-sm">
            {((2 * Math.PI) / omega).toFixed(2)} s
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Amplitude / Radius Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Radius / Amp (A):</span>
              <span className="text-amber-400 font-bold">{amplitude} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="70"
              step="5"
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Angular Speed Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Angular Speed (ω):</span>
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

          {/* Starting Phase Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Starting Phase (φ₀):</span>
              <span className="text-emerald-400 font-bold">{phaseDeg}°</span>
            </div>
            <input
              type="range"
              min="-180"
              max="180"
              step="15"
              value={phaseDeg}
              onChange={(e) => {
                setPhaseDeg(Number(e.target.value));
                handleReset();
              }}
              className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>
        </div>

        {/* Buttons */}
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
              onClick={handleStep}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs flex items-center gap-1 transition-colors cursor-pointer"
              title="Step +0.05s"
            >
              <FastForward className="w-3 h-3" />
              <span>Step</span>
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
            <span>Geometric Proof Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>The Reference Circle Proof:</strong> A particle <InlineMath math="P" /> moves counterclockwise around a circle of radius <InlineMath math="A" /> with constant angular speed <InlineMath math="\omega" />. Its centripetal acceleration vector has constant magnitude <InlineMath math="a_c = A\omega^2" /> pointing toward the center <InlineMath math="O" />. The horizontal component of this acceleration is <InlineMath math="a_x = -A\omega^2 \cos\theta = -\omega^2 x" />! Because this matches the exact defining equation of SHM, the projected shadow of any uniform circular motion on a diameter is pure Simple Harmonic Motion.
          </div>
        )}
      </div>
    </div>
  );
}
