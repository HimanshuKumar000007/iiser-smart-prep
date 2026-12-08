import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function SHMPhaseLab() {
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [omega, setOmega] = useState<number>(3.0); // rad/s
  const [phaseDeg, setPhaseDeg] = useState<number>(0); // degrees
  const [useSine, setUseSine] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const oscillatorCanvasRef = useRef<HTMLCanvasElement>(null);
  const waveformCanvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<{ t: number; x: number }[]>([]);

  const phiRad = (phaseDeg * Math.PI) / 180;
  const instPhaseRad = omega * time + phiRad;
  const currentDisplacement = useSine
    ? amplitude * Math.sin(instPhaseRad)
    : amplitude * Math.cos(instPhaseRad);
  const currentAcceleration = -Math.pow(omega, 2) * (currentDisplacement / 1000); // m/s^2

  const period = (2 * Math.PI) / omega;
  const freq = omega / (2 * Math.PI);

  // Animation Loop
  useEffect(() => {
    let animId: number;
    let lastStamp = performance.now();

    const loop = (stamp: number) => {
      const dt = Math.min((stamp - lastStamp) / 1000, 0.05);
      lastStamp = stamp;

      if (isRunning) {
        setTime((prev) => {
          const nextTime = prev + dt;
          const instPhase = omega * nextTime + phiRad;
          const instX = useSine
            ? amplitude * Math.sin(instPhase)
            : amplitude * Math.cos(instPhase);
          historyRef.current.push({ t: nextTime, x: instX });
          if (historyRef.current.length > 280) {
            historyRef.current.shift();
          }
          return nextTime;
        });
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isRunning, omega, amplitude, phiRad, useSine]);

  // Render Physical Oscillator Canvas
  useEffect(() => {
    const canvas = oscillatorCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const centerY = h / 2;
    const centerX = w / 2;
    const scale = 1.35; // mm to px

    // Draw baseline track
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(25, centerY + 28);
    ctx.lineTo(w - 25, centerY + 28);
    ctx.stroke();

    // Mean position marker
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - 45);
    ctx.lineTo(centerX, centerY + 45);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '10px monospace';
    ctx.fillText('x = 0', centerX - 12, centerY - 48);

    // Extreme limit markers (+A, -A)
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(centerX + amplitude * scale, centerY - 35);
    ctx.lineTo(centerX + amplitude * scale, centerY + 35);
    ctx.moveTo(centerX - amplitude * scale, centerY - 35);
    ctx.lineTo(centerX - amplitude * scale, centerY + 35);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#fb7185';
    ctx.font = '9px monospace';
    ctx.fillText('+A', centerX + amplitude * scale - 6, centerY + 46);
    ctx.fillText('-A', centerX - amplitude * scale - 6, centerY + 46);

    // Left support anchor
    ctx.fillStyle = '#475569';
    ctx.fillRect(25, centerY - 35, 12, 63);

    // Current block position
    const blockX = centerX + currentDisplacement * scale;
    const blockW = 40;
    const blockH = 40;
    const blockY = centerY + 28 - blockH;

    // Coiled Spring from wall (x=37) to block left edge
    const springStart = 37;
    const springEnd = blockX - blockW / 2;
    const coils = 12;
    const coilStep = (springEnd - springStart) / coils;

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(springStart, centerY + 8);
    for (let i = 0; i <= coils; i++) {
      const px = springStart + i * coilStep;
      const py = i % 2 === 0 ? centerY + 8 - 12 : centerY + 8 + 12;
      if (i === 0 || i === coils) {
        ctx.lineTo(px, centerY + 8);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Block
    const grad = ctx.createLinearGradient(blockX - blockW / 2, blockY, blockX + blockW / 2, blockY + blockH);
    grad.addColorStop(0, '#f59e0b');
    grad.addColorStop(1, '#d97706');
    ctx.fillStyle = grad;
    ctx.fillRect(blockX - blockW / 2, blockY, blockW, blockH);
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(blockX - blockW / 2, blockY, blockW, blockH);

    // Acceleration Vector Arrow
    const accArrowLength = Math.max(-50, Math.min(50, -currentDisplacement * 0.7));
    if (Math.abs(accArrowLength) > 4) {
      ctx.strokeStyle = '#ef4444';
      ctx.fillStyle = '#ef4444';
      ctx.lineWidth = 2;
      const arrowY = blockY - 10;
      ctx.beginPath();
      ctx.moveTo(blockX, arrowY);
      ctx.lineTo(blockX + accArrowLength, arrowY);
      ctx.stroke();

      // Arrow head pointing towards mean position
      const headDir = accArrowLength > 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(blockX + accArrowLength, arrowY);
      ctx.lineTo(blockX + accArrowLength - headDir * 6, arrowY - 4);
      ctx.lineTo(blockX + accArrowLength - headDir * 6, arrowY + 4);
      ctx.fill();

      ctx.font = '9px monospace';
      ctx.fillText('a ∝ -x', blockX - 12, arrowY - 5);
    }
  }, [amplitude, currentDisplacement]);

  // Render Waveform Canvas
  useEffect(() => {
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const centerY = h / 2;
    const maxGraphAmp = 38;

    // Grid lines
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(w, centerY);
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

    // History curve
    const history = historyRef.current;
    if (history.length > 1) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const step = w / 280;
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
      ctx.arc(lastX, lastY, 4.5, 0, 2 * Math.PI);
      ctx.fill();
    }
  }, [time]);

  const handleReset = () => {
    setTime(0);
    historyRef.current = [];
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Top Header & Formula Form Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              SHM Displacement &amp; Phase Simulator
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Real-time visualization of <span className="font-mono text-amber-400">a = -ω²x</span> and phase constant <span className="font-mono text-sky-400">φ</span>.
          </p>
        </div>

        {/* Cosine vs Sine Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => {
              setUseSine(false);
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              !useSine ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            x = A cos(ωt + φ)
          </button>
          <button
            onClick={() => {
              setUseSine(true);
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              useSine ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            x = A sin(ωt + φ)
          </button>
        </div>
      </div>

      {/* Dual Canvases: Physical Motion + Traced Waveform */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Harmonic Oscillator with Restoring Vector</span>
            <span className="text-rose-400 font-mono">a(x) = -ω²x</span>
          </div>
          <canvas
            ref={oscillatorCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Waveform View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Live Sinusoidal Graph x(t)</span>
            <span className="text-amber-400 font-mono">
              Phase = {((instPhaseRad % (2 * Math.PI)) * (180 / Math.PI)).toFixed(0)}°
            </span>
          </div>
          <canvas
            ref={waveformCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Numerical Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Displacement x</span>
          <span className="text-amber-400 font-bold text-sm">
            {currentDisplacement > 0 ? `+${currentDisplacement.toFixed(1)}` : currentDisplacement.toFixed(1)} mm
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Acceleration a</span>
          <span className="text-rose-400 font-bold text-sm">
            {currentAcceleration > 0 ? `+${currentAcceleration.toFixed(2)}` : currentAcceleration.toFixed(2)} m/s²
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Period T = 2π/ω</span>
          <span className="text-sky-400 font-bold text-sm">
            {period.toFixed(2)} s
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Initial Phase φ</span>
          <span className="text-emerald-400 font-bold text-sm">
            {phaseDeg}° ({(phiRad / Math.PI).toFixed(2)}π)
          </span>
        </div>
      </div>

      {/* Sliders and Controls */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Amplitude Slider */}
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

          {/* Angular Frequency Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Angular Freq (ω):</span>
              <span className="text-sky-400 font-bold">{omega.toFixed(1)} rad/s</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="8.0"
              step="0.5"
              value={omega}
              onChange={(e) => setOmega(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Initial Phase Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Phase Const (φ):</span>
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
            <span>Phase Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Phase Physical Meaning:</strong> The initial phase <InlineMath math="\phi" /> acts as the starting timestamp offset. If <InlineMath math="\phi = 0" /> in the cosine form, the oscillator starts at <InlineMath math="x(0) = +A" /> (positive extreme) with <InlineMath math="v(0) = 0" />. If <InlineMath math="\phi = -\pi/2" /> (or if using the sine form with <InlineMath math="\phi = 0" />), the oscillator starts at <InlineMath math="x(0) = 0" /> (mean position) moving toward positive <InlineMath math="x" />. Notice that the acceleration vector arrow (red) always points backwards toward <InlineMath math="x = 0" />.
          </div>
        )}
      </div>
    </div>
  );
}
