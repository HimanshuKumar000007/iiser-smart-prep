import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Play, Pause, Compass, Activity, Zap, ShieldCheck } from 'lucide-react';
import { InlineMath } from '../MathView';

export function MeanFreePathLab() {
  const [pressureAtm, setPressureAtm] = useState<number>(1.0); // atm
  const [temperatureK, setTemperatureK] = useState<number>(300); // Kelvin
  const [diameterNm, setDiameterNm] = useState<number>(0.30); // nm
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const kB = 1.38065e-23;
  const P_Pa = pressureAtm * 101325;
  const d_m = diameterNm * 1e-9;
  const M_N2 = 0.028; // kg/mol
  const R = 8.31446;

  // Number density: n = P / (kB * T)
  const numberDensity = P_Pa / (kB * temperatureK);

  // Mean Free Path (Theoretical): λ = kB * T / (√2 * π * d² * P)
  const lambdaMeters = (kB * temperatureK) / (Math.SQRT2 * Math.PI * d_m * d_m * P_Pa);
  const lambdaNm = lambdaMeters * 1e9; // in nanometers

  // Mean molecular speed: ⟨c⟩ = √(8RT/πM)
  const cMean = Math.sqrt((8 * R * temperatureK) / (Math.PI * M_N2));

  // Collision Frequency: ν = ⟨c⟩ / λ
  const collisionFreqHz = cMean / lambdaMeters;
  const meanCollisionTimeSec = 1 / collisionFreqHz;

  // Simulated path segments for the tracer
  const [simLambdaPixels, setSimLambdaPixels] = useState<number>(0);
  const pathHistoryRef = useRef<Array<{ x1: number; y1: number; x2: number; y2: number }>>([]);
  const freeLengthsRef = useRef<number[]>([]);
  const lastCollisionPosRef = useRef<{ x: number; y: number }>({ x: 190, y: 135 });

  // Background particles and tracer particle refs
  const tracerRef = useRef<{ x: number; y: number; vx: number; vy: number; radius: number }>({
    x: 190,
    y: 135,
    vx: 2.2,
    vy: 1.6,
    radius: 5
  });

  const backgroundParticlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; radius: number }>>([]);

  // Initialize particles based on pressure (particle count scales with pressure)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    // Density visual scale: 20 particles at 0.2 atm up to 100 at 5 atm
    const count = Math.min(90, Math.max(20, Math.round(20 + pressureAtm * 14)));
    const bg = [];
    const speed = Math.sqrt(temperatureK / 300) * 1.8;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * 2 * Math.PI;
      bg.push({
        x: 20 + Math.random() * (w - 40),
        y: 20 + Math.random() * (h - 40),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3.5 * (diameterNm / 0.30)
      });
    }
    backgroundParticlesRef.current = bg;
    pathHistoryRef.current = [];
    freeLengthsRef.current = [];
    lastCollisionPosRef.current = { x: 190, y: 135 };
    tracerRef.current = { x: 190, y: 135, vx: 2.2 * (speed / 1.8), vy: 1.6 * (speed / 1.8), radius: 5 };
  }, [pressureAtm, temperatureK, diameterNm]);

  // Main animation & collision loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastStatsTime = performance.now();

    const render = (time: number) => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, width, height);

      // Chamber boundary
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, width - 20, height - 20);

      const tracer = tracerRef.current;
      const bg = backgroundParticlesRef.current;
      const collisionDist = tracer.radius + 3.5 * (diameterNm / 0.30);

      if (isRunning) {
        // Move tracer
        tracer.x += tracer.vx;
        tracer.y += tracer.vy;

        // Wall collisions
        let collidedWall = false;
        if (tracer.x <= 15 + tracer.radius) { tracer.x = 15 + tracer.radius; tracer.vx = Math.abs(tracer.vx); collidedWall = true; }
        if (tracer.x >= width - 15 - tracer.radius) { tracer.x = width - 15 - tracer.radius; tracer.vx = -Math.abs(tracer.vx); collidedWall = true; }
        if (tracer.y <= 15 + tracer.radius) { tracer.y = 15 + tracer.radius; tracer.vy = Math.abs(tracer.vy); collidedWall = true; }
        if (tracer.y >= height - 15 - tracer.radius) { tracer.y = height - 15 - tracer.radius; tracer.vy = -Math.abs(tracer.vy); collidedWall = true; }

        if (collidedWall) {
          const prev = lastCollisionPosRef.current;
          const len = Math.hypot(tracer.x - prev.x, tracer.y - prev.y);
          if (len > 5) {
            freeLengthsRef.current.push(len);
            pathHistoryRef.current.push({ x1: prev.x, y1: prev.y, x2: tracer.x, y2: tracer.y });
            if (pathHistoryRef.current.length > 25) pathHistoryRef.current.shift();
            lastCollisionPosRef.current = { x: tracer.x, y: tracer.y };
          }
        }

        // Move background particles & check collisions with tracer
        bg.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x <= 12 + p.radius) { p.x = 12 + p.radius; p.vx = Math.abs(p.vx); }
          if (p.x >= width - 12 - p.radius) { p.x = width - 12 - p.radius; p.vx = -Math.abs(p.vx); }
          if (p.y <= 12 + p.radius) { p.y = 12 + p.radius; p.vy = Math.abs(p.vy); }
          if (p.y >= height - 12 - p.radius) { p.y = height - 12 - p.radius; p.vy = -Math.abs(p.vy); }

          // Collision with tracer
          const dx = p.x - tracer.x;
          const dy = p.y - tracer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < collisionDist && dist > 0.01) {
            // Elastic exchange
            const nx = dx / dist;
            const ny = dy / dist;
            const dvx = tracer.vx - p.vx;
            const dvy = tracer.vy - p.vy;
            const dot = dvx * nx + dvy * ny;

            if (dot > 0) {
              tracer.vx -= dot * nx;
              tracer.vy -= dot * ny;
              p.vx += dot * nx;
              p.vy += dot * ny;

              const prev = lastCollisionPosRef.current;
              const len = Math.hypot(tracer.x - prev.x, tracer.y - prev.y);
              if (len > 3) {
                freeLengthsRef.current.push(len);
                pathHistoryRef.current.push({ x1: prev.x, y1: prev.y, x2: tracer.x, y2: tracer.y });
                if (pathHistoryRef.current.length > 25) pathHistoryRef.current.shift();
                lastCollisionPosRef.current = { x: tracer.x, y: tracer.y };
              }
            }
          }
        });
      }

      // Draw path trail of tracer
      ctx.lineWidth = 1.5;
      pathHistoryRef.current.forEach((seg, idx) => {
        const alpha = (idx + 1) / pathHistoryRef.current.length;
        ctx.strokeStyle = `rgba(245, 158, 11, ${alpha * 0.7})`;
        ctx.beginPath();
        ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
        ctx.stroke();
      });

      // Current segment
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.9)';
      ctx.beginPath();
      ctx.moveTo(lastCollisionPosRef.current.x, lastCollisionPosRef.current.y);
      ctx.lineTo(tracer.x, tracer.y);
      ctx.stroke();

      // Draw background particles (Cyan dots)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.6)';
      bg.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw highlighted tracer particle (Glowing Amber)
      ctx.beginPath();
      ctx.arc(tracer.x, tracer.y, tracer.radius, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.shadowColor = '#F59E0B';
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Update stats every 300ms
      if (time - lastStatsTime > 300) {
        if (freeLengthsRef.current.length > 0) {
          const recent = freeLengthsRef.current.slice(-25);
          const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
          setSimLambdaPixels(avg);
        }
        lastStatsTime = time;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isRunning, diameterNm]);

  const handleReset = () => {
    setPressureAtm(1.0);
    setTemperatureK(300);
    setDiameterNm(0.30);
    pathHistoryRef.current = [];
    freeLengthsRef.current = [];
    lastCollisionPosRef.current = { x: 190, y: 135 };
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Mean Free Path & Molecular Collision Lab
            </h4>
            <p className="text-[11.5px] text-white/50">
              Track real-time trajectory segments between collisions with relative motion factor <InlineMath math="\sqrt{2}" />
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 text-xs font-mono font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isRunning ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Simulation Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative rounded-xl overflow-hidden border border-amber-500/30 shadow-inner bg-[#060814] w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={380}
              height={270}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-amber-300">
              Tracer Trail (Gold) • P = {pressureAtm.toFixed(1)} atm
            </div>
            <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-300">
              λ_theory = {lambdaNm.toFixed(1)} nm
            </div>
          </div>
        </div>

        {/* Sliders & Collision Telemetry */}
        <div className="lg:col-span-5 space-y-3 font-sans text-xs">
          {/* Pressure Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Pressure (P):</span>
              <span className="text-cyan-400 font-bold">{pressureAtm.toFixed(1)} atm ({(pressureAtm * 101.3).toFixed(1)} kPa)</span>
            </div>
            <input
              type="range"
              min={0.2}
              max={4.0}
              step={0.1}
              value={pressureAtm}
              onChange={(e) => setPressureAtm(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>0.2 atm (Sparse)</span>
              <span>1.0 atm (STP)</span>
              <span>4.0 atm (Dense)</span>
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Temperature (T):</span>
              <span className="text-amber-400 font-bold">{temperatureK} K</span>
            </div>
            <input
              type="range"
              min={150}
              max={600}
              step={25}
              value={temperatureK}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Molecular Diameter Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Molecular Diameter (d):</span>
              <span className="text-emerald-400 font-bold">{diameterNm.toFixed(2)} nm</span>
            </div>
            <input
              type="range"
              min={0.15}
              max={0.50}
              step={0.05}
              value={diameterNm}
              onChange={(e) => setDiameterNm(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Telemetry Metric Badges */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Mean Free Path (λ)</span>
              <span className="text-sm font-bold font-mono text-cyan-300">
                {lambdaNm.toFixed(1)} nm
              </span>
              <p className="text-[10px] text-white/50">{(lambdaNm / (diameterNm)).toFixed(0)}× molecular size</p>
            </div>
            <div className="p-2 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Collision Freq (ν)</span>
              <span className="text-sm font-bold font-mono text-amber-400">
                {(collisionFreqHz / 1e9).toFixed(2)} GHz
              </span>
              <p className="text-[10px] text-white/50">{(meanCollisionTimeSec * 1e10).toFixed(2)} × 10⁻¹⁰ s</p>
            </div>
          </div>

          {/* Theoretical Formula Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <strong className="text-amber-300 font-bold block mb-0.5">The Relative Motion Correction:</strong>
            Notice the <InlineMath math="\sqrt{2}" /> in <InlineMath math="\lambda = \frac{1}{\sqrt{2} \pi d^2 n}" />! Because target molecules are also moving randomly in all directions, the average relative speed is <InlineMath math="\langle v_{\text{rel}} \rangle = \sqrt{2} \langle v \rangle" />, increasing collision probability by 41.4%!
          </div>
        </div>
      </div>
    </div>
  );
}
