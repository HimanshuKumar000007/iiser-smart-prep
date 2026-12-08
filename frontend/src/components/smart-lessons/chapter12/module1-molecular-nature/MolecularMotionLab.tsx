import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flame, Snowflake, Layers, Compass, Sparkles } from 'lucide-react';
import { InlineMath } from '../MathView';

type MatterState = 'solid' | 'liquid' | 'gas';

export function MolecularMotionLab() {
  const [state, setState] = useState<MatterState>('gas');
  const [temperatureK, setTemperatureK] = useState<number>(300);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);

  // Particles state ref for continuous animation
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX: number;
    baseY: number;
    radius: number;
    color: string;
  }>>([]);

  const numParticles = state === 'solid' ? 64 : state === 'liquid' ? 56 : 38;

  // Initialize particles based on selected state of matter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;
    const newParticles = [];

    if (state === 'solid') {
      // Regular crystalline grid with small equilibrium offsets
      const cols = 8;
      const rows = 8;
      const spacingX = (width - 60) / (cols - 1);
      const spacingY = (height - 60) / (rows - 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = 30 + c * spacingX;
          const by = 30 + r * spacingY;
          newParticles.push({
            x: bx,
            y: by,
            vx: 0,
            vy: 0,
            baseX: bx,
            baseY: by,
            radius: 5,
            color: '#60A5FA' // cool solid blue
          });
        }
      }
    } else if (state === 'liquid') {
      // Densely packed in the bottom 65% of the container
      for (let i = 0; i < numParticles; i++) {
        const x = 20 + Math.random() * (width - 40);
        const y = height * 0.35 + Math.random() * (height * 0.60);
        const speed = Math.sqrt(temperatureK / 300) * 1.5;
        const angle = Math.random() * 2 * Math.PI;
        newParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseX: x,
          baseY: y,
          radius: 5,
          color: '#34D399' // liquid emerald
        });
      }
    } else {
      // Gas: distributed throughout whole chamber, high velocity
      for (let i = 0; i < numParticles; i++) {
        const x = 20 + Math.random() * (width - 40);
        const y = 20 + Math.random() * (height - 40);
        const speed = Math.sqrt(temperatureK / 300) * 3.5;
        const angle = Math.random() * 2 * Math.PI;
        newParticles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          baseX: x,
          baseY: y,
          radius: 4.5,
          color: '#FBBF24' // gas amber
        });
      }
    }
    particlesRef.current = newParticles;
  }, [state]);

  // Main physics loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastTime = performance.now();

    const render = (time: number) => {
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      const width = canvas.width;
      const height = canvas.height;

      // Dark background
      ctx.fillStyle = '#060814';
      ctx.fillRect(0, 0, width, height);

      // Grid/Chamber walls
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(10, 10, width - 20, height - 20);

      const particles = particlesRef.current;
      const thermalFactor = Math.sqrt(temperatureK / 300);

      if (state === 'solid') {
        // Vibrations around fixed lattice sites (amplitude ∝ √T)
        const maxAmp = 1.2 + 5.0 * (temperatureK / 800);
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.15)';
        ctx.lineWidth = 1;

        particles.forEach((p, idx) => {
          if (isRunning) {
            const phase = time * 0.008 * thermalFactor + idx * 0.7;
            p.x = p.baseX + Math.sin(phase) * maxAmp;
            p.y = p.baseY + Math.cos(phase * 1.3) * maxAmp;
          }

          // Draw interatomic spring bonds to nearest neighbors
          particles.forEach((other, oIdx) => {
            if (oIdx > idx) {
              const dx = other.x - p.x;
              const dy = other.y - p.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 45) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(other.x, other.y);
                ctx.stroke();
              }
            }
          });

          // Draw solid atom
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      } else if (state === 'liquid') {
        // Bound within liquid pool with free flow and collisions
        const poolTop = height * 0.35;
        particles.forEach((p, idx) => {
          if (isRunning) {
            p.x += p.vx * thermalFactor;
            p.y += p.vy * thermalFactor;

            // Soft gravity downward
            p.vy += 0.05;

            // Boundaries
            if (p.x < 15 + p.radius) { p.x = 15 + p.radius; p.vx *= -1; }
            if (p.x > width - 15 - p.radius) { p.x = width - 15 - p.radius; p.vx *= -1; }
            if (p.y > height - 15 - p.radius) { p.y = height - 15 - p.radius; p.vy *= -0.8; }
            if (p.y < poolTop) { p.y = poolTop; p.vy *= -0.5; }

            // Inter-particle repulsion (liquid incompressibility)
            for (let j = idx + 1; j < particles.length; j++) {
              const other = particles[j];
              const dx = other.x - p.x;
              const dy = other.y - p.y;
              const dist = Math.hypot(dx, dy);
              const minDist = p.radius + other.radius + 2;
              if (dist < minDist && dist > 0.01) {
                const overlap = (minDist - dist) * 0.5;
                const nx = dx / dist;
                const ny = dy / dist;
                p.x -= nx * overlap;
                p.y -= ny * overlap;
                other.x += nx * overlap;
                other.y += ny * overlap;
                const dvx = p.vx - other.vx;
                const dvy = p.vy - other.vy;
                const dot = dvx * nx + dvy * ny;
                if (dot > 0) {
                  p.vx -= dot * nx;
                  p.vy -= dot * ny;
                  other.vx += dot * nx;
                  other.vy += dot * ny;
                }
              }
            }
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      } else {
        // Gas: Full volume chaotic high-speed flight
        particles.forEach((p, idx) => {
          if (isRunning) {
            p.x += p.vx * thermalFactor;
            p.y += p.vy * thermalFactor;

            // Wall collisions (elastic)
            if (p.x <= 15 + p.radius) { p.x = 15 + p.radius; p.vx = Math.abs(p.vx); }
            if (p.x >= width - 15 - p.radius) { p.x = width - 15 - p.radius; p.vx = -Math.abs(p.vx); }
            if (p.y <= 15 + p.radius) { p.y = 15 + p.radius; p.vy = Math.abs(p.vy); }
            if (p.y >= height - 15 - p.radius) { p.y = height - 15 - p.radius; p.vy = -Math.abs(p.vy); }

            // Elastic collisions between gas molecules
            for (let j = idx + 1; j < particles.length; j++) {
              const other = particles[j];
              const dx = other.x - p.x;
              const dy = other.y - p.y;
              const dist = Math.hypot(dx, dy);
              const minDist = p.radius + other.radius;
              if (dist < minDist && dist > 0.01) {
                const nx = dx / dist;
                const ny = dy / dist;
                const dvx = p.vx - other.vx;
                const dvy = p.vy - other.vy;
                const dot = dvx * nx + dvy * ny;
                if (dot > 0) {
                  p.vx -= dot * nx;
                  p.vy -= dot * ny;
                  other.vx += dot * nx;
                  other.vy += dot * ny;
                }
              }
            }
          }

          // Motion tail
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 2.5 * thermalFactor, p.y - p.vy * 2.5 * thermalFactor);
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Particle body
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [state, temperatureK, isRunning]);

  // Physical Metrics Calculation
  const meanSeparationNm = state === 'solid' ? '0.28 nm' : state === 'liquid' ? '0.34 nm' : `${(3.34 * Math.cbrt(temperatureK / 273.15)).toFixed(2)} nm`;
  const peRatio = state === 'solid' ? '85%' : state === 'liquid' ? '50%' : '2%';
  const keRatio = state === 'solid' ? '15%' : state === 'liquid' ? '50%' : '98%';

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
              Molecular Motion & States of Matter Simulator
            </h4>
            <p className="text-[11.5px] text-white/50">
              Observe microscopic thermal agitation across Solid, Liquid, and Gas phases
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
            onClick={() => {
              setTemperatureK(300);
              setState('gas');
            }}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer"
            title="Reset to 300 K Gas"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Canvas and Control Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="relative rounded-xl overflow-hidden border border-amber-500/30 shadow-inner bg-[#060814] w-full max-w-[420px] aspect-square flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={380}
              height={380}
              className="w-full h-full object-contain"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-amber-300">
              State: <span className="uppercase font-bold text-white">{state}</span> • T = {temperatureK} K
            </div>
            <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-300">
              d_sep ≈ {meanSeparationNm}
            </div>
          </div>
        </div>

        {/* Controls & Physical Metrics */}
        <div className="lg:col-span-5 space-y-4 font-sans text-xs">
          {/* Phase Selector Buttons */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-white/60 uppercase tracking-wider block">
              Phase of Matter
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setState('solid')}
                className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                  state === 'solid'
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" />
                <span>Solid</span>
              </button>
              <button
                onClick={() => setState('liquid')}
                className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                  state === 'liquid'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Liquid</span>
              </button>
              <button
                onClick={() => setState('gas')}
                className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border cursor-pointer ${
                  state === 'gas'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-white/60 border-white/10'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Gas</span>
              </button>
            </div>
          </div>

          {/* Temperature Slider */}
          <div className="space-y-1.5 p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">Temperature (T):</span>
              <span className="text-amber-400 font-bold">{temperatureK} K ({(temperatureK - 273.15).toFixed(1)} °C)</span>
            </div>
            <input
              type="range"
              min={50}
              max={800}
              step={10}
              value={temperatureK}
              onChange={(e) => setTemperatureK(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>50 K (Cryogenic)</span>
              <span>300 K (STP)</span>
              <span>800 K (Furnace)</span>
            </div>
          </div>

          {/* Microscopic Metric Badges */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Mean Spacing (d)</span>
              <span className="text-sm font-bold font-mono text-cyan-300">{meanSeparationNm}</span>
              <p className="text-[10.5px] text-white/50">
                {state === 'gas' ? '~10× molecular diameter' : '~1× atomic radius'}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-[10px] font-mono uppercase text-white/40 block">Translational Freedom</span>
              <span className="text-sm font-bold font-mono text-emerald-400">
                {state === 'solid' ? '0 (Vibrational only)' : state === 'liquid' ? 'Quasi-free (short range)' : '3 (Unconstrained)'}
              </span>
              <p className="text-[10.5px] text-white/50">
                {state === 'gas' ? 'Straight paths between impacts' : 'Bound in potential well'}
              </p>
            </div>
          </div>

          {/* Energy Partition Bar */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-purple-300">Intermolecular PE: {peRatio}</span>
              <span className="text-amber-300">Kinetic Energy: {keRatio}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
              <div className="bg-purple-500 transition-all duration-300" style={{ width: peRatio }} />
              <div className="bg-amber-500 transition-all duration-300" style={{ width: keRatio }} />
            </div>
          </div>

          {/* Key Insight Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11.5px] text-amber-200/90 leading-relaxed">
            <strong className="text-amber-300 font-bold block mb-0.5">IISER Kinetic Takeaway:</strong>
            {state === 'solid' && 'In solids, potential energy dominates (PE >> KE). Atoms oscillate symmetrically about fixed equilibrium sites.'}
            {state === 'liquid' && 'In liquids, kinetic and potential energies are comparable (KE ≈ PE). Molecules slide past each other without long-range order.'}
            {state === 'gas' && 'In ideal gases, kinetic energy overwhelmingly dwarfs intermolecular forces (KE >> PE). Molecules fly independently through vacuum.'}
          </div>
        </div>
      </div>
    </div>
  );
}
