import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HelpCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../MathView';

export function SpringMassLab() {
  const [mass, setMass] = useState<number>(0.8); // kg
  const [kSpring, setKSpring] = useState<number>(40); // N/m
  const [amplitude, setAmplitude] = useState<number>(50); // mm
  const [isVertical, setIsVertical] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [time, setTime] = useState<number>(0);
  const [showGuide, setShowGuide] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fVsXCanvasRef = useRef<HTMLCanvasElement>(null);

  const g = 9.8; // m/s^2
  const staticEquilExtension = (mass * g) / kSpring; // m (in vertical mode)
  const omega = Math.sqrt(kSpring / mass);
  const period = (2 * Math.PI) / omega;
  const currentDisplacement = amplitude * Math.cos(omega * time); // mm
  const currentForce = -kSpring * (currentDisplacement / 1000); // N
  const currentAcc = currentForce / mass; // m/s^2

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

  // Render Spring-Mass Physical System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const scale = 1.25; // mm to px

    if (!isVertical) {
      // Horizontal Mass-Spring
      const cy = h / 2;
      const cx = w / 2;

      // Frictionless Surface Track
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(30, cy + 28);
      ctx.lineTo(w - 30, cy + 28);
      ctx.stroke();

      // Left support wall
      ctx.fillStyle = '#475569';
      ctx.fillRect(30, cy - 35, 12, 63);

      // Mean position line
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - 45);
      ctx.lineTo(cx, cy + 45);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '10px monospace';
      ctx.fillText('x = 0', cx - 12, cy - 48);

      const blockX = cx + currentDisplacement * scale;
      const blockW = 40;
      const blockH = 40;
      const blockY = cy + 28 - blockH;

      // Spring coils
      const springStart = 42;
      const springEnd = blockX - blockW / 2;
      const coils = 12;
      const coilStep = (springEnd - springStart) / coils;

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(springStart, cy + 8);
      for (let i = 0; i <= coils; i++) {
        const px = springStart + i * coilStep;
        const py = i % 2 === 0 ? cy + 8 - 12 : cy + 8 + 12;
        if (i === 0 || i === coils) ctx.lineTo(px, cy + 8);
        else ctx.lineTo(px, py);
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

      // Restoring Force Arrow
      const fArrow = Math.max(-50, Math.min(50, (currentForce / 3) * 15));
      if (Math.abs(fArrow) > 3) {
        ctx.strokeStyle = '#ef4444';
        ctx.fillStyle = '#ef4444';
        ctx.lineWidth = 2;
        const arrowY = blockY - 12;
        ctx.beginPath();
        ctx.moveTo(blockX, arrowY);
        ctx.lineTo(blockX + fArrow, arrowY);
        ctx.stroke();

        const headDir = fArrow > 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(blockX + fArrow, arrowY);
        ctx.lineTo(blockX + fArrow - headDir * 6, arrowY - 4);
        ctx.lineTo(blockX + fArrow - headDir * 6, arrowY + 4);
        ctx.fill();

        ctx.font = '9px monospace';
        ctx.fillText('F = -kx', blockX - 18, arrowY - 5);
      }
    } else {
      // Vertical Suspended Spring
      const cx = w / 2;
      const ceilingY = 20;

      // Ceiling
      ctx.fillStyle = '#475569';
      ctx.fillRect(cx - 50, ceilingY - 8, 100, 8);

      // Equilibrium position Y
      const equilY = ceilingY + 65;
      const blockW = 38;
      const blockH = 34;
      const blockY = equilY + currentDisplacement * scale;

      // Equilibrium guide line
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx - 70, equilY + blockH / 2);
      ctx.lineTo(cx + 70, equilY + blockH / 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '9px monospace';
      ctx.fillText('Equilibrium (Shifted by mg/k)', cx + 25, equilY + blockH / 2 - 4);

      // Vertical Spring Coils
      const springTop = ceilingY;
      const springBottom = blockY;
      const coils = 12;
      const coilStep = (springBottom - springTop) / coils;

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, springTop);
      for (let i = 0; i <= coils; i++) {
        const py = springTop + i * coilStep;
        const px = i % 2 === 0 ? cx - 12 : cx + 12;
        if (i === 0 || i === coils) ctx.lineTo(cx, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Block
      const grad = ctx.createLinearGradient(cx - blockW / 2, blockY, cx + blockW / 2, blockY + blockH);
      grad.addColorStop(0, '#f59e0b');
      grad.addColorStop(1, '#d97706');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - blockW / 2, blockY, blockW, blockH);
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - blockW / 2, blockY, blockW, blockH);

      ctx.fillStyle = '#000000';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`${mass}kg`, cx - 12, blockY + 21);
    }
  }, [amplitude, currentDisplacement, isVertical, mass, kSpring, currentForce]);

  // Render Force vs Displacement Graph: F = -kx
  useEffect(() => {
    const canvas = fVsXCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    // Axes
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
    ctx.fillText('-x', 18, cy - 4);
    ctx.fillText('+F', cx + 4, 22);
    ctx.fillText('-F', cx + 4, h - 18);

    // Theoretical Line: F = -kx (straight line through origin with negative slope)
    const maxPlotX = 55;
    const maxPlotF = (kSpring / 100) * 45;

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - maxPlotX, cy + maxPlotF);
    ctx.lineTo(cx + maxPlotX, cy - maxPlotF);
    ctx.stroke();

    // Slope annotation
    ctx.fillStyle = '#fb7185';
    ctx.font = '9px monospace';
    ctx.fillText(`Slope = -k = -${kSpring} N/m`, cx + 15, cy - 35);

    // Current operating point on the line
    const curPlotX = (currentDisplacement / 80) * maxPlotX;
    const curPlotF = -(currentForce / 3.5) * (maxPlotF * 0.8);

    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(cx + curPlotX, cy + curPlotF, 5, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [currentDisplacement, currentForce, kSpring]);

  const handleReset = () => {
    setTime(0);
  };

  return (
    <div className="w-full rounded-2xl bg-[#080C1F] border border-amber-500/20 p-4 sm:p-6 space-y-4 font-sans text-white">
      {/* Header & Orientation Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-sm sm:text-base font-bold text-white font-heading">
              Spring–Mass Restoring Force Simulator
            </h3>
          </div>
          <p className="text-xs text-white/60">
            Verify Hooke&apos;s restoring force law <span className="font-mono text-amber-400">F = -kx</span> and time period <span className="font-mono text-sky-400">T = 2π√(m/k)</span>.
          </p>
        </div>

        {/* Orientation Toggle */}
        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          <button
            onClick={() => {
              setIsVertical(false);
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              !isVertical ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Horizontal Spring
          </button>
          <button
            onClick={() => {
              setIsVertical(true);
              handleReset();
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-all cursor-pointer ${
              isVertical ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            Vertical Spring (Gravity)
          </button>
        </div>
      </div>

      {/* Dual Visualizers: Physical Spring-Mass + Force-Displacement Characteristic */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Physical View */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>{isVertical ? 'Vertical Suspended Spring' : 'Horizontal Frictionless Plane'}</span>
            <span className="text-amber-400 font-mono">F_restoring ∝ -x</span>
          </div>
          <canvas
            ref={canvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>

        {/* Force vs Displacement Graph */}
        <div className="flex flex-col rounded-xl bg-black/50 border border-white/5 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
            <span>Force vs Displacement Characteristic (F = -kx)</span>
            <span className="text-rose-400 font-mono">Slope = -k</span>
          </div>
          <canvas
            ref={fVsXCanvasRef}
            width={340}
            height={160}
            className="w-full h-40 bg-black/30 rounded-lg border border-white/5"
          />
        </div>
      </div>

      {/* Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Restoring Force F</span>
          <span className="text-amber-400 font-bold text-sm">
            {currentForce > 0 ? `+${currentForce.toFixed(2)}` : currentForce.toFixed(2)} N
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Acceleration a = F/m</span>
          <span className="text-rose-400 font-bold text-sm">
            {currentAcc > 0 ? `+${currentAcc.toFixed(2)}` : currentAcc.toFixed(2)} m/s²
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Period T = 2π√(m/k)</span>
          <span className="text-sky-400 font-bold text-sm">
            {period.toFixed(2)} s
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-[#040611] border border-white/5">
          <span className="text-[10px] text-white/40 block">Angular Freq ω</span>
          <span className="text-emerald-400 font-bold text-sm">
            {omega.toFixed(2)} rad/s
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Mass Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Attached Mass (m):</span>
              <span className="text-amber-400 font-bold">{mass.toFixed(1)} kg</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.5"
              step="0.1"
              value={mass}
              onChange={(e) => setMass(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Spring Constant Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Spring Constant (k):</span>
              <span className="text-sky-400 font-bold">{kSpring} N/m</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={kSpring}
              onChange={(e) => setKSpring(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          {/* Amplitude Slider */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Amplitude (A):</span>
              <span className="text-emerald-400 font-bold">{amplitude} mm</span>
            </div>
            <input
              type="range"
              min="20"
              max="75"
              step="5"
              value={amplitude}
              onChange={(e) => setAmplitude(Number(e.target.value))}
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
            <span>Vertical Spring Guide</span>
          </button>
        </div>

        {showGuide && (
          <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed font-sans animate-in fade-in">
            <strong>Crucial IISER Concept:</strong> In a vertical spring, gravity produces a static equilibrium downward displacement <InlineMath math="x_0 = \frac{mg}{k}" />. When the mass is further displaced by <InlineMath math="y" />, the net restoring force is:
            <BlockMath math="F_{\text{net}} = mg - k(x_0 + y) = mg - mg - ky = -ky" />
            Therefore, <strong>gravity has zero effect on the angular frequency <InlineMath math="\omega = \sqrt{k/m}" /> or time period <InlineMath math="T = 2\pi\sqrt{m/k}" /></strong>! It merely relocates the center of oscillation downward by <InlineMath math="mg/k" />.
          </div>
        )}
      </div>
    </div>
  );
}
