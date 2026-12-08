import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function WaveMotionLab() {
  const [waveType, setWaveType] = useState<'transverse' | 'longitudinal'>('transverse');
  const [amplitude, setAmplitude] = useState<number>(35); // pixels
  const [frequency, setFrequency] = useState<number>(1.2); // Hz
  const [wavelength, setWavelength] = useState<number>(200); // pixels
  const [highlightTracer, setHighlightTracer] = useState<boolean>(true);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [timeSpeed, setTimeSpeed] = useState<number>(1.0);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animation frame loop
  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (isRunning) {
        setTime((prev) => prev + dt * timeSpeed);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawWave(ctx, canvas.width, canvas.height);
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning, waveType, amplitude, frequency, wavelength, highlightTracer, timeSpeed, time]);

  const drawWave = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Dark grid background
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const k = (2 * Math.PI) / wavelength;
    const omega = 2 * Math.PI * frequency;
    const waveSpeed = frequency * wavelength;

    if (waveType === 'transverse') {
      const centerY = height * 0.48;

      // Equilibrium dashed line
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.setLineDash([4, 4]);
      ctx.moveTo(30, centerY);
      ctx.lineTo(width - 30, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw continuous wave profile
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      for (let x = 30; x <= width - 30; x += 2) {
        const y = centerY - amplitude * Math.sin(k * (x - 30) - omega * time);
        if (x === 30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw discrete medium particles
      const numParticles = 36;
      const stepX = (width - 60) / (numParticles - 1);
      const tracerIndex = 14;

      for (let i = 0; i < numParticles; i++) {
        const x0 = 30 + i * stepX;
        const y = centerY - amplitude * Math.sin(k * (x0 - 30) - omega * time);

        const isTracer = highlightTracer && i === tracerIndex;

        if (isTracer) {
          // Tracer vertical trajectory line
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
          ctx.setLineDash([2, 2]);
          ctx.moveTo(x0, centerY - amplitude);
          ctx.lineTo(x0, centerY + amplitude);
          ctx.stroke();
          ctx.setLineDash([]);

          // Particle velocity vector arrow
          const vy = -amplitude * omega * Math.cos(k * (x0 - 30) - omega * time);
          ctx.beginPath();
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2;
          ctx.moveTo(x0, y);
          ctx.lineTo(x0, y - vy * 0.18);
          ctx.stroke();

          // Highlighted tracer dot
          ctx.beginPath();
          ctx.arc(x0, y, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = '#f43f5e';
          ctx.shadowColor = '#f43f5e';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x0, y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = '#38bdf8';
          ctx.fill();
        }
      }

      // Wavelength & Amplitude indicators
      const startX = 30;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.moveTo(startX, centerY + amplitude + 24);
      ctx.lineTo(startX + wavelength, centerY + amplitude + 24);
      ctx.moveTo(startX, centerY + amplitude + 18);
      ctx.lineTo(startX, centerY + amplitude + 30);
      ctx.moveTo(startX + wavelength, centerY + amplitude + 18);
      ctx.lineTo(startX + wavelength, centerY + amplitude + 30);
      ctx.stroke();

      ctx.fillStyle = '#c084fc';
      ctx.font = '11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Wavelength λ = ${wavelength} px`, startX + wavelength / 2, centerY + amplitude + 38);

      // Propagation arrow
      ctx.fillStyle = '#f59e0b';
      ctx.font = '11px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`Wave Propagation → v = ${(waveSpeed).toFixed(0)} px/s`, width - 35, 25);
    } else {
      // Longitudinal wave: particle column simulation
      const topY = 40;
      const bottomY = 130;
      const centerY = (topY + bottomY) / 2;

      const numRows = 7;
      const numCols = 44;
      const colSpacing = (width - 60) / (numCols - 1);
      const tracerCol = 18;

      for (let col = 0; col < numCols; col++) {
        const x0 = 30 + col * colSpacing;
        // Longitudinal displacement s(x, t) parallel to propagation
        const s = amplitude * 0.7 * Math.sin(k * (x0 - 30) - omega * time);
        const curX = x0 + s;

        const isTracer = highlightTracer && col === tracerCol;

        for (let row = 0; row < numRows; row++) {
          const y = topY + (row / (numRows - 1)) * (bottomY - topY);

          ctx.beginPath();
          if (isTracer && row === Math.floor(numRows / 2)) {
            // Highlighted particle
            ctx.arc(curX, y, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = '#f43f5e';
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          } else {
            ctx.arc(curX, y, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = isTracer ? '#f43f5e' : '#38bdf8';
            ctx.fill();
          }
        }
      }

      // Pressure disturbance graph below
      const graphBaseY = height - 45;
      const graphAmp = 30;

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.setLineDash([4, 4]);
      ctx.moveTo(30, graphBaseY);
      ctx.lineTo(width - 30, graphBaseY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Overpressure curve: ΔP = -B ∂s/∂x = -B k A cos(kx - ωt)
      ctx.beginPath();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      for (let x = 30; x <= width - 30; x += 2) {
        // Pressure leads displacement by π/2
        const pVal = -graphAmp * Math.cos(k * (x - 30) - omega * time);
        const y = graphBaseY + pVal;
        if (x === 30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Compression / Rarefaction Labels
      ctx.fillStyle = '#10b981';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Acoustic Overpressure ΔP(x,t) (Compression > 0 | Rarefaction < 0)', 35, graphBaseY - 34);

      ctx.fillStyle = '#f59e0b';
      ctx.font = '11px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`Wave Propagation → v = ${(waveSpeed).toFixed(0)} px/s`, width - 35, 25);
    }
  };

  const handleReset = () => {
    setAmplitude(35);
    setFrequency(1.2);
    setWavelength(200);
    setTimeSpeed(1.0);
    setTime(0);
    setIsRunning(true);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 my-6 shadow-xl">
      {/* Header & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Wave Motion Dynamics Laboratory
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Compare transverse shear propagation with longitudinal compression-rarefaction waves.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Mode Switcher */}
          <div className="flex p-0.5 rounded-xl bg-[#040611] border border-white/10 text-xs font-heading">
            <button
              onClick={() => setWaveType('transverse')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                waveType === 'transverse'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Transverse
            </button>
            <button
              onClick={() => setWaveType('longitudinal')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                waveType === 'longitudinal'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Longitudinal
            </button>
          </div>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 cursor-pointer transition-colors"
            title={isRunning ? 'Pause' : 'Play'}
          >
            {isRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 border border-white/10 cursor-pointer transition-colors"
            title="Lab Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1 font-sans">
          <p>
            <strong>Lab Insight:</strong> Observe the red tracer particle! In a <em>transverse wave</em>, the particle oscillates strictly up and down perpendicular to the wave direction. In a <em>longitudinal wave</em>, the particle oscillates strictly back and forth parallel to propagation. Matter does not travel across the screen—only the disturbance, energy, and momentum propagate!
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={260}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-sans">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Amplitude (A)</span>
            <span className="font-mono text-amber-300 font-bold">{amplitude} px</span>
          </div>
          <input
            type="range"
            min={15}
            max={50}
            step={1}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Frequency (f)</span>
            <span className="font-mono text-cyan-300 font-bold">{frequency.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={0.4}
            max={2.5}
            step={0.1}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Wavelength (λ)</span>
            <span className="font-mono text-purple-300 font-bold">{wavelength} px</span>
          </div>
          <input
            type="range"
            min={120}
            max={320}
            step={10}
            value={wavelength}
            onChange={(e) => setWavelength(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Live Readout & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5 text-xs text-white/70">
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={highlightTracer}
              onChange={(e) => setHighlightTracer(e.target.checked)}
              className="accent-amber-500 cursor-pointer"
            />
            <span className="text-white/80">Highlight Tracer Particle (Red)</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/50">Speed:</span>
          {[0.5, 1.0, 1.5].map((spd) => (
            <button
              key={spd}
              onClick={() => setTimeSpeed(spd)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                timeSpeed === spd
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-white/5 text-white/40 hover:text-white'
              }`}
            >
              {spd}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
