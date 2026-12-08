import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Activity } from 'lucide-react';

export function SpringLabWidget() {
  const [k, setK] = useState<number>(50.0); // N/m (10 to 150)
  const [mass, setMass] = useState<number>(1.0); // kg (0.2 to 4.0)
  const [amplitude, setAmplitude] = useState<number>(0.25); // m (0.05 to 0.40)
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [time, setTime] = useState<number>(0);

  // Angular frequency omega = sqrt(k/m)
  const omega = Math.sqrt(k / mass);
  const period = (2 * Math.PI) / omega;
  const frequency = 1 / period;

  // Animation frame loop
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (isPlaying) {
        setTime((t) => t + dt);
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  // Current Kinematics & Energetics
  const currentX = isPlaying ? amplitude * Math.cos(omega * time) : amplitude;
  const currentV = isPlaying ? -amplitude * omega * Math.sin(omega * time) : 0;
  const currentFs = -k * currentX; // N
  const currentUs = 0.5 * k * currentX * currentX; // J
  const currentK = 0.5 * mass * currentV * currentV; // J
  const totalE = 0.5 * k * amplitude * amplitude; // J
  const maxV = amplitude * omega;

  const handleReset = () => {
    setIsPlaying(false);
    setTime(0);
  };

  // SVG dimensions: 400 x 180
  // Equilibrium at x = 160
  // Left wall at x = 30
  // Displacement scale: 1 meter = 140 px
  const blockSvgX = 160 + currentX * 140;

  // Generate spring coil path from wall (30, 80) to block (blockSvgX - 20, 80)
  const springWidth = Math.max(30, blockSvgX - 50);
  const numCoils = 12;
  const coilSpacing = springWidth / numCoils;
  const coilPts: string[] = ['M 30 80'];
  for (let i = 0; i < numCoils; i++) {
    const x1 = 30 + (i + 0.25) * coilSpacing;
    const y1 = i % 2 === 0 ? 60 : 100;
    const x2 = 30 + (i + 0.75) * coilSpacing;
    const y2 = i % 2 === 0 ? 100 : 60;
    coilPts.push(`Q ${x1.toFixed(1)} ${y1} ${x2.toFixed(1)} ${y2}`);
  }
  coilPts.push(`L ${(blockSvgX - 20).toFixed(1)} 80`);
  const coilPath = coilPts.join(' ');

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400">
            Interactive Harmonic Oscillator
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-heading">
            Spring Elastic Energy & Restoring Force Lab
          </h3>
          <p className="text-xs text-white/60 font-heading">
            Hooke's law restoring force F_s = -kx and parabolic potential energy U_s = ½kx².
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-bold font-heading flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause Oscillation' : 'Start Oscillation'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Visual Spring Canvas */}
      <div className="relative w-full h-48 rounded-xl bg-[#030612] border border-white/10 overflow-hidden p-2 flex flex-col justify-between">
        <svg viewBox="0 0 400 160" className="w-full h-full">
          {/* Wall at left */}
          <rect x="15" y="20" width="15" height="120" fill="#1e293b" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="30" y1="20" x2="30" y2="140" stroke="#fbbf24" strokeWidth="2" />

          {/* Floor surface */}
          <line x1="30" y1="120" x2="385" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <line x1="160" y1="120" x2="160" y2="135" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="160" y="148" fill="#38bdf8" fontSize="9" fontFamily="monospace" textAnchor="middle">x = 0 (Equilibrium)</text>

          {/* Spring Coils */}
          <path d={coilPath} fill="none" stroke="#fbbf24" strokeWidth="2.5" />

          {/* Block on Floor */}
          <g transform={`translate(${blockSvgX - 20}, 75)`}>
            <rect x="0" y="0" width="40" height="45" rx="4" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="20" y="27" fill="#ffffff" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
              {mass} kg
            </text>
          </g>

          {/* Force Vector Arrow on Block */}
          {Math.abs(currentFs) > 1 && (
            <line
              x1={blockSvgX}
              y1="60"
              x2={blockSvgX + Math.max(-50, Math.min(50, currentFs * 1.5))}
              y2="60"
              stroke="#f43f5e"
              strokeWidth="2.5"
              markerEnd="url(#springForceArrow)"
            />
          )}

          <defs>
            <marker id="springForceArrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
            </marker>
          </defs>
        </svg>

        {/* Live Energy Split Readout Bar */}
        <div className="space-y-1 bg-black/60 p-2 rounded-lg border border-white/5 font-mono text-[10px]">
          <div className="flex justify-between">
            <span className="text-cyan-300">U_s (Spring Energy): {currentUs.toFixed(2)} J</span>
            <span className="text-emerald-300">K (Kinetic Energy): {currentK.toFixed(2)} J</span>
            <span className="text-amber-300">Total E = ½kA²: {totalE.toFixed(2)} J</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
            <div
              className="h-full bg-cyan-400 transition-all duration-75"
              style={{ width: `${(currentUs / totalE) * 100}%` }}
              title="Spring Potential Energy"
            />
            <div
              className="h-full bg-emerald-400 transition-all duration-75"
              style={{ width: `${(currentK / totalE) * 100}%` }}
              title="Kinetic Energy"
            />
          </div>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Spring Constant k */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Spring Constant (k):</span>
            <span className="text-amber-300 font-bold">{k.toFixed(0)} N/m</span>
          </div>
          <input
            type="range"
            min="10"
            max="150"
            step="5"
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* Mass */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Mass (m):</span>
            <span className="text-cyan-300 font-bold">{mass.toFixed(1)} kg</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="4.0"
            step="0.5"
            value={mass}
            onChange={(e) => setMass(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        {/* Amplitude */}
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/60">Amplitude (A):</span>
            <span className="text-purple-300 font-bold">{(amplitude * 100).toFixed(0)} cm</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="0.35"
            step="0.05"
            value={amplitude}
            onChange={(e) => setAmplitude(parseFloat(e.target.value))}
            className="w-full accent-purple-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Numerical Metrics Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center text-xs">
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/50 block">Instant Position x</span>
          <span className="text-cyan-300 font-bold">{(currentX * 100).toFixed(1)} cm</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/50 block">Restoring Force F_s</span>
          <span className="text-rose-300 font-bold">{currentFs.toFixed(1)} N</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/50 block">Max Speed v_max</span>
          <span className="text-emerald-300 font-bold">{maxV.toFixed(2)} m/s</span>
        </div>
        <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/50 block">Time Period T</span>
          <span className="text-amber-300 font-bold">{period.toFixed(2)} s</span>
        </div>
      </div>
    </div>
  );
}
