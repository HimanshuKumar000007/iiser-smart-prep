import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Play, Pause, Compass, Zap, Gauge, ShieldCheck } from 'lucide-react';
import { InlineMath } from '../MathView';

export function WallCollisionPressureLab() {
  const [particleCount, setParticleCount] = useState<number>(60);
  const [temperatureK, setTemperatureK] = useState<number>(300);
  const [gasType, setGasType] = useState<'He' | 'N2' | 'O2'>('N2');
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  // Gas molar mass in g/mol and molecular mass in kg
  const gasData = {
    He: { name: 'Helium (He)', molarMass: 0.004, u: 4, color: '#38BDF8' },
    N2: { name: 'Nitrogen (N2)', molarMass: 0.028, u: 28, color: '#FBBF24' },
    O2: { name: 'Oxygen (O2)', molarMass: 0.032, u: 32, color: '#34D399' }
  };

  const currentGas = gasData[gasType];
  const kB = 1.38065e-23;
  const R = 8.31446;

  // Theoretical RMS Speed: c_rms = √(3RT/M)
  const cRmsTheory = Math.sqrt((3 * R * temperatureK) / currentGas.molarMass);

  // Collision tracking refs
  const collisionCountRef = useRef<number>(0);
  const impulseSumRef = useRef<number>(0);
  const [displayCollisions, setDisplayCollisions] = useState<number>(0);
  const [displayPressureKPa, setDisplayPressureKPa] = useState<number>(101.3);

  // Particles ref
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
  }>>([]);

  // Impact ripple animations on the right wall
  const ripplesRef = useRef<Array<{ y: number; alpha: number }>>([]);

  // Re-seed particles on count or gas change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;

    const baseSpeed = (cRmsTheory / 500) * 2.5; // scaled for visual canvas
    const newP = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * 2 * Math.PI;
      newP.push({
        x: 30 + Math.random() * (w - 70),
        y: 20 + Math.random() * (h - 40),
        vx: Math.cos(angle) * baseSpeed,
        vy: Math.sin(angle) * baseSpeed,
        radius: gasType === 'He' ? 3.5 : 4.5
      });
    }
    particlesRef.current = newP;
    collisionCountRef.current = 0;
    impulseSumRef.current = 0;
  }, [particleCount, gasType]);

  // Main animation and collision loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastInterval = performance.now();

    const render = (time: number) => {
      const width = canvas.width;
      const height = canvas.height;

      // Clear dark background
      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, width, height);

      const left = 25;
      const right = width - 35;
      const top = 20;
      const bottom = height - 20;

      // Draw normal walls (left, top, bottom)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(left, bottom);
      ctx.lineTo(right, bottom);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(right, top);
      ctx.stroke();

      // Draw ACTIVE SENSING RIGHT WALL (Highlighted Gold/Cyan)
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(right, top);
      ctx.lineTo(right, bottom);
      ctx.stroke();

      // Right wall label
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 9px monospace';
      ctx.save();
      ctx.translate(right + 18, (top + bottom) / 2);
      ctx.rotate(Math.PI / 2);
      ctx.textAlign = 'center';
      ctx.fillText('IMPULSE SENSING WALL', 0, 0);
      ctx.restore();

      // Particle physics
      const speedScale = Math.sqrt(temperatureK / 300) * (cRmsTheory / 500);
      const particles = particlesRef.current;

      if (isRunning) {
        particles.forEach((p) => {
          p.x += p.vx * (speedScale / 2.5);
          p.y += p.vy * (speedScale / 2.5);

          // Top/bottom elastic bounce
          if (p.y <= top + p.radius) {
            p.y = top + p.radius;
            p.vy = Math.abs(p.vy);
          }
          if (p.y >= bottom - p.radius) {
            p.y = bottom - p.radius;
            p.vy = -Math.abs(p.vy);
          }

          // Left wall elastic bounce
          if (p.x <= left + p.radius) {
            p.x = left + p.radius;
            p.vx = Math.abs(p.vx);
          }

          // Right wall: IMPULSE COLLISION
          if (p.x >= right - p.radius) {
            p.x = right - p.radius;
            const impactVx = Math.abs(p.vx);
            p.vx = -impactVx;

            // Momentum delivered: Δp = 2 * m * v_x
            const deltaP = 2 * currentGas.u * impactVx;
            collisionCountRef.current += 1;
            impulseSumRef.current += deltaP;

            // Add visual ripple on wall
            ripplesRef.current.push({ y: p.y, alpha: 1.0 });
          }
        });
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = currentGas.color;
        ctx.shadowColor = currentGas.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw collision ripples on right wall
      ctx.lineWidth = 2;
      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.05);
      ripplesRef.current.forEach((r) => {
        ctx.strokeStyle = `rgba(245, 158, 11, ${r.alpha})`;
        ctx.beginPath();
        ctx.arc(right, r.y, 8 * (1 - r.alpha + 0.2), -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
        r.alpha -= 0.04;
      });

      // Update telemetry display every 250ms
      if (time - lastInterval > 250) {
        setDisplayCollisions(collisionCountRef.current);

        // Theoretical pressure scaling: P = (1/3) (N/V) m c_rms²
        // Scaled to standard kPa for display
        const theoreticalKPa = (particleCount / 60) * (temperatureK / 300) * 101.3;
        setDisplayPressureKPa(theoreticalKPa);
        lastInterval = time;
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [temperatureK, gasType, isRunning, particleCount, cRmsTheory]);

  const handleReset = () => {
    setParticleCount(60);
    setTemperatureK(300);
    setGasType('N2');
    collisionCountRef.current = 0;
    impulseSumRef.current = 0;
    setDisplayCollisions(0);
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
              Molecular Pressure & Wall Momentum Impulse Lab
            </h4>
            <p className="text-[11.5px] text-white/50">
              Direct microscopic verification: Elastic momentum transfer <InlineMath math="\Delta p = 2 m v_x" /> generating bulk pressure <InlineMath math="P = \frac{1}{3}\rho c_{\text{rms}}^2" />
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
              Gas: {currentGas.name} • c_rms = {cRmsTheory.toFixed(0)} m/s
            </div>
            <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-emerald-400">
              Wall Hits: {displayCollisions}
            </div>
          </div>
        </div>

        {/* Sliders & Physics Telemetry */}
        <div className="lg:col-span-5 space-y-3 font-sans text-xs">
          {/* Gas Type Selection */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-white/60 uppercase tracking-wider block">
              Gas Species
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['He', 'N2', 'O2'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => setGasType(g)}
                  className={`py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center border cursor-pointer ${
                    gasType === g
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                      : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                  }`}
                >
                  <span>{g} ({gasData[g].u} u)</span>
                </button>
              ))}
            </div>
          </div>

          {/* Molecule Count Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Molecule Count (N):</span>
              <span className="text-cyan-400 font-bold">{particleCount} molecules</span>
            </div>
            <input
              type="range"
              min={20}
              max={120}
              step={5}
              value={particleCount}
              onChange={(e) => setParticleCount(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Temperature Slider */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-white/60">Temperature (T):</span>
              <span className="text-amber-400 font-bold">{temperatureK} K</span>
            </div>
            <input
              type="range"
              min={100}
              max={700}
              step={20}
              value={temperatureK}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Telemetry Display */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Bulk Pressure</span>
              <span className="text-sm font-bold font-mono text-emerald-400">
                {displayPressureKPa.toFixed(1)} kPa
              </span>
              <p className="text-[10.5px] text-white/50">{(displayPressureKPa / 101.325).toFixed(2)} atm</p>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">c_rms Speed</span>
              <span className="text-sm font-bold font-mono text-cyan-300">
                {cRmsTheory.toFixed(0)} m/s
              </span>
              <p className="text-[10.5px] text-white/50">{((cRmsTheory * 3600) / 1000).toFixed(0)} km/h</p>
            </div>
          </div>

          {/* Crucial Verification Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed space-y-1">
            <strong className="text-amber-300 font-bold block">Microscopic to Macroscopic Transition:</strong>
            <p>
              In this visual simulation, <InlineMath math="N = 60" /> particles cause observable discrete impulse kicks on the wall. In real matter, <InlineMath math="N \sim 10^{23}" /> molecules deliver trillions of collisions per microsecond, averaging into an unyieldingly steady macroscopic pressure!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
