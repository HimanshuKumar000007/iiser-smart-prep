import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function ProgressiveWaveLab() {
  const [direction, setDirection] = useState<'+x' | '-x'>('+x');
  const [amplitude, setAmplitude] = useState<number>(40); // px
  const [wavelength, setWavelength] = useState<number>(220); // px
  const [frequency, setFrequency] = useState<number>(1.0); // Hz
  const [phaseDeg, setPhaseDeg] = useState<number>(0); // deg
  const [showVelocityVectors, setShowVelocityVectors] = useState<boolean>(true);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isRunning) {
        setTime((prev) => prev + dt);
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
  }, [isRunning, direction, amplitude, wavelength, frequency, phaseDeg, showVelocityVectors, time]);

  const k = (2 * Math.PI) / wavelength;
  const omega = 2 * Math.PI * frequency;
  const phi = (phaseDeg * Math.PI) / 180;
  const waveSpeed = frequency * wavelength;

  const drawWave = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.clearRect(0, 0, width, height);

    // Background grid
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

    const centerY = height * 0.48;

    // Equilibrium line
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.setLineDash([4, 4]);
    ctx.moveTo(30, centerY);
    ctx.lineTo(width - 30, centerY);
    ctx.stroke();
    ctx.setLineDash([]);

    const dirSign = direction === '+x' ? -1 : 1;

    // Continuous wave profile
    ctx.beginPath();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;

    for (let x = 30; x <= width - 30; x += 2) {
      const arg = k * (x - 30) + dirSign * omega * time + phi;
      const y = centerY - amplitude * Math.sin(arg);
      if (x === 30) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Selected sample points with particle velocities
    const numPoints = 16;
    const stepX = (width - 60) / (numPoints - 1);

    for (let i = 0; i < numPoints; i++) {
      const x0 = 30 + i * stepX;
      const arg = k * (x0 - 30) + dirSign * omega * time + phi;
      const y = centerY - amplitude * Math.sin(arg);

      // Particle velocity: vy = ∂y/∂t = dirSign * omega * A * cos(arg)
      // Screen y-axis is inverted: +vy moves upward on screen, so screen delta is -vy
      const vy = dirSign * omega * amplitude * Math.cos(arg);

      // Draw particle dot
      ctx.beginPath();
      ctx.arc(x0, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      if (showVelocityVectors && Math.abs(vy) > 0.05) {
        const arrowLen = -vy * 0.22;
        ctx.beginPath();
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        ctx.moveTo(x0, y);
        ctx.lineTo(x0, y + arrowLen);
        ctx.stroke();

        // Arrow head
        const headDir = arrowLen > 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(x0, y + arrowLen);
        ctx.lineTo(x0 - 3, y + arrowLen - headDir * 5);
        ctx.lineTo(x0 + 3, y + arrowLen - headDir * 5);
        ctx.fillStyle = '#f43f5e';
        ctx.fill();
      }
    }

    // Wavelength measurement bracket
    const bracketX = 50;
    const bracketY = height - 30;
    ctx.beginPath();
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 1.5;
    ctx.moveTo(bracketX, bracketY);
    ctx.lineTo(bracketX + wavelength, bracketY);
    ctx.moveTo(bracketX, bracketY - 6);
    ctx.lineTo(bracketX, bracketY + 6);
    ctx.moveTo(bracketX + wavelength, bracketY - 6);
    ctx.lineTo(bracketX + wavelength, bracketY + 6);
    ctx.stroke();

    ctx.fillStyle = '#c084fc';
    ctx.font = '11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`λ = ${wavelength} px`, bracketX + wavelength / 2, bracketY - 8);

    // Direction Banner
    ctx.fillStyle = direction === '+x' ? '#10b981' : '#f59e0b';
    ctx.font = '12px monospace';
    ctx.textAlign = 'right';
    const arrow = direction === '+x' ? '→ (+x)' : '← (-x)';
    ctx.fillText(`Propagation: ${arrow} | v = ${(waveSpeed).toFixed(0)} px/s`, width - 35, 25);
  };

  const handleReset = () => {
    setAmplitude(40);
    setWavelength(220);
    setFrequency(1.0);
    setPhaseDeg(0);
    setDirection('+x');
    setTime(0);
    setIsRunning(true);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 space-y-4 my-6 shadow-xl font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Progressive Wave Function Simulator
            </h3>
            <p className="text-xs text-white/60 font-sans">
              Interact with <InlineMath math="y(x,t) = A\sin(kx \mp \omega t + \phi)" /> and track instantaneous particle velocity vectors.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Direction toggle */}
          <div className="flex p-0.5 rounded-xl bg-[#040611] border border-white/10 text-xs">
            <button
              onClick={() => setDirection('+x')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                direction === '+x'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Forward (+x)
            </button>
            <button
              onClick={() => setDirection('-x')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                direction === '-x'
                  ? 'bg-amber-500 text-black font-bold shadow'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Backward (-x)
            </button>
          </div>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 cursor-pointer"
            title={isRunning ? 'Pause' : 'Play'}
          >
            {isRunning ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowGuide(!showGuide)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-amber-400 border border-white/10 cursor-pointer"
            title="Lab Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showGuide && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1 font-sans">
          <p>
            <strong>Sign Convention Rule:</strong> Notice that for a wave propagating toward <InlineMath math="+x" />, the argument is <InlineMath math="(kx - \omega t)" />. The red arrows represent the instantaneous transverse particle velocity <InlineMath math="v_y = \partial y / \partial t = -v(\partial y / \partial x)" />. Particles ahead of a crest move upward, while particles behind a crest move downward!
          </p>
        </div>
      )}

      {/* Canvas */}
      <div className="w-full bg-[#040611] rounded-xl border border-white/5 overflow-hidden flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={760}
          height={240}
          className="w-full max-w-full h-auto block select-none"
        />
      </div>

      {/* Dynamic Equation Pill */}
      <div className="p-3 rounded-xl bg-[#040611] border border-amber-500/20 text-center font-mono text-xs sm:text-sm text-amber-300">
        <span className="text-white/50 text-xs font-sans mr-2">Governing Wave Function:</span>
        <InlineMath
          math={`y(x,t) = ${amplitude}\\sin\\left(${k.toFixed(3)}x ${direction === '+x' ? '-' : '+'} ${omega.toFixed(2)}t ${phaseDeg !== 0 ? `+ ${(phi).toFixed(2)}` : ''}\\right)`}
        />
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 text-xs font-sans">
        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Amplitude (A)</span>
            <span className="font-mono text-amber-300 font-bold">{amplitude} px</span>
          </div>
          <input
            type="range"
            min={15}
            max={60}
            step={1}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Wavelength (λ)</span>
            <span className="font-mono text-purple-300 font-bold">{wavelength} px</span>
          </div>
          <input
            type="range"
            min={140}
            max={360}
            step={10}
            value={wavelength}
            onChange={(e) => setWavelength(Number(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Frequency (f)</span>
            <span className="font-mono text-cyan-300 font-bold">{frequency.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={0.3}
            max={2.5}
            step={0.1}
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#040611] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-white/70">
            <span>Initial Phase (φ)</span>
            <span className="font-mono text-emerald-300 font-bold">{phaseDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={15}
            value={phaseDeg}
            onChange={(e) => setPhaseDeg(Number(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Velocity Vector Toggle */}
      <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs text-white/70 font-sans">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showVelocityVectors}
            onChange={(e) => setShowVelocityVectors(e.target.checked)}
            className="accent-amber-500 cursor-pointer"
          />
          <span className="text-white/80">Show Particle Velocity Vectors (Red Arrows)</span>
        </label>
        <span className="font-mono text-white/40">
          Max Particle Speed: v_max = {(amplitude * omega).toFixed(1)} px/s
        </span>
      </div>
    </div>
  );
}
